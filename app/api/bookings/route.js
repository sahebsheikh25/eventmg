import { NextResponse } from "next/server"
import connectDB from "@/lib/db"
import Booking from "@/models/Booking"
import Event from "@/models/Event"
import { auth } from "@/auth"

export async function GET(req) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    await connectDB()
    const { searchParams } = new URL(req.url)

    let query = {}

    if (session.user.role === "student") {
      query.userId = session.user.id
    }

    if (searchParams.get("status")) {
      query.status = searchParams.get("status")
    }

    const bookings = await Booking.find(query)
      .populate("eventId", "title date location image price")
      .populate("userId", "name email")
      .sort({ createdAt: -1 })

    return NextResponse.json({ bookings })
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 })
  }
}

export async function POST(req) {
  try {
    const session = await auth()
    if (!session || session.user.role !== "student") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    await connectDB()
    const { eventId, ticketCount } = await req.json()

    const event = await Event.findById(eventId)
    if (!event) {
      return NextResponse.json({ message: "Event not found" }, { status: 404 })
    }

    if (event.availableSeats < ticketCount) {
      return NextResponse.json({ message: "Not enough seats available" }, { status: 400 })
    }

    const totalAmount = event.price * ticketCount

    const booking = await Booking.create({
      userId: session.user.id,
      eventId,
      ticketCount,
      totalAmount,
      paymentStatus: "completed",
    })

    event.bookedSeats += ticketCount
    await event.save()

    const populatedBooking = await Booking.findById(booking._id)
      .populate("eventId", "title date location image")

    return NextResponse.json({ booking: populatedBooking }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 })
  }
}