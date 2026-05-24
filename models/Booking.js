import mongoose from "mongoose"

const BookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },
  ticketCount: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  paymentStatus: {
    type: String,
    enum: ["pending", "completed", "failed", "refunded"],
    default: "pending",
  },
  bookingDate: {
    type: Date,
    default: Date.now,
  },
  ticketCode: {
    type: String,
    unique: true,
    required: true,
  },
  status: {
    type: String,
    enum: ["active", "cancelled", "used"],
    default: "active",
  },
  cancelledAt: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

BookingSchema.pre("save", function (next) {
  if (!this.ticketCode) {
    this.ticketCode = "TKT" + Date.now() + Math.random().toString(36).substring(2, 8).toUpperCase()
  }
  next()
})

export default mongoose.models.Booking || mongoose.model("Booking", BookingSchema)