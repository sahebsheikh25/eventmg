import { NextResponse } from "next/server"
import connectDB from "@/lib/db"
import Event from "@/models/Event"
import Booking from "@/models/Booking"
import User from "@/models/User"
import { auth } from "@/auth"

export async function GET() {
  try {
    const session = await auth()
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const totalEvents = await Event.countDocuments()
    const totalBookings = await Booking.countDocuments()
    const totalStudents = await User.countDocuments({ role: "student" })
    const totalRevenue = await Booking.aggregate([
      { $match: { paymentStatus: "completed" } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ])

    const upcomingEvents = await Event.countDocuments({
      date: { $gte: new Date() },
      status: "upcoming",
    })

    const recentBookings = await Booking.find()
      .populate("eventId", "title")
      .populate("userId", "name")
      .sort({ createdAt: -1 })
      .limit(5)

    const eventsByCategory = await Event.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ])

    const monthlyBookings = await Booking.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
          revenue: { $sum: "$totalAmount" },
        },
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
      { $limit: 6 },
    ])

    return NextResponse.json({
      stats: {
        totalEvents,
        totalBookings,
        totalStudents,
        totalRevenue: totalRevenue[0]?.total || 0,
        upcomingEvents,
      },
      recentBookings,
      eventsByCategory,
      monthlyBookings,
    })
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 })
  }
}