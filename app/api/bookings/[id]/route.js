import { NextResponse } from "next/server"
import connectDB from "@/lib/db"
import Booking from "@/models/Booking"
import Event from "@/models/Event"
import { auth } from "@/auth"

export async function DELETE(req, { params }) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    await connectDB()
    const booking = await Booking.findById(params.id)

    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 })
    }

    if (session.user.role === "student" && booking.userId.toString() !== session.user.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const event = await Event.findById(booking.eventId)
    if (event) {
      event.bookedSeats -= booking.ticketCount
      await event.save()
    }

    booking.status = "cancelled"
    booking.cancelledAt = new Date()
    await booking.save()

    return NextResponse.json({ message: "Booking cancelled successfully" })
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 })
  }
}