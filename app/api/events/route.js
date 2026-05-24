import { NextResponse } from "next/server"
import connectDB from "@/lib/db"
import Event from "@/models/Event"
import { auth } from "@/auth"

export async function GET(req) {
  try {
    await connectDB()
    const { searchParams } = new URL(req.url)

    const featured = searchParams.get("featured")
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    const status = searchParams.get("status")
    const limit = parseInt(searchParams.get("limit")) || 50
    const page = parseInt(searchParams.get("page")) || 1

    let query = {}

    if (featured === "true") {
      query.featured = true
    }

    if (category && category !== "all") {
      query.category = category
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
      ]
    }

    if (status) {
      query.status = status
    }

    const skip = (page - 1) * limit
    const events = await Event.find(query)
      .sort({ date: 1 })
      .skip(skip)
      .limit(limit)
      .populate("organizer", "name email")

    const total = await Event.countDocuments(query)

    return NextResponse.json({
      events,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
        limit,
      },
    })
  } catch (error) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    )
  }
}

export async function POST(req) {
  try {
    const session = await auth()
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    await connectDB()
    const body = await req.json()

    const event = await Event.create({
      ...body,
      organizer: session.user.id,
    })

    return NextResponse.json({ event }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    )
  }
}