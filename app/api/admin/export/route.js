import { NextResponse } from "next/server"
import connectDB from "@/lib/db"
import Booking from "@/models/Booking"
import User from "@/models/User"
import { auth } from "@/auth"

function generateCSV(headers, rows) {
  const csvHeaders = headers.join(",")
  const csvRows = rows.map((row) =>
    row
      .map((cell) => {
        const cellStr = String(cell || "")
        if (cellStr.includes(",") || cellStr.includes('"') || cellStr.includes("\n")) {
          return `"${cellStr.replace(/"/g, '""')}"`
        }
        return cellStr
      })
      .join(",")
  )
  return [csvHeaders, ...csvRows].join("\n")
}

export async function GET(req) {
  try {
    const session = await auth()
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    await connectDB()
    const { searchParams } = new URL(req.url)
    const type = searchParams.get("type") || "bookings"

    if (type === "bookings") {
      const bookings = await Booking.find()
        .populate("eventId", "title date location")
        .populate("userId", "name email")
        .sort({ createdAt: -1 })

      const headers = [
        "Booking ID",
        "Ticket Code",
        "Student Name",
        "Student Email",
        "Event Title",
        "Event Date",
        "Event Location",
        "Ticket Count",
        "Total Amount",
        "Payment Status",
        "Booking Status",
        "Booking Date",
      ]

      const rows = bookings.map((b) => [
        b._id.toString(),
        b.ticketCode,
        b.userId?.name || "N/A",
        b.userId?.email || "N/A",
        b.eventId?.title || "N/A",
        b.eventId?.date ? new Date(b.eventId.date).toLocaleDateString() : "N/A",
        b.eventId?.location || "N/A",
        b.ticketCount,
        b.totalAmount,
        b.paymentStatus,
        b.status,
        new Date(b.createdAt).toLocaleDateString(),
      ])

      const csv = generateCSV(headers, rows)

      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="bookings-${new Date().toISOString().split("T")[0]}.csv"`,
        },
      })
    }

    if (type === "students") {
      const students = await User.find({ role: "student" }).sort({ createdAt: -1 })

      const headers = ["Student ID", "Name", "Email", "Role", "Registered Date"]

      const rows = students.map((s) => [
        s._id.toString(),
        s.name,
        s.email,
        s.role,
        new Date(s.createdAt).toLocaleDateString(),
      ])

      const csv = generateCSV(headers, rows)

      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="students-${new Date().toISOString().split("T")[0]}.csv"`,
        },
      })
    }

    return NextResponse.json({ message: "Invalid export type" }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 })
  }
}