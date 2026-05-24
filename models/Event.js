import mongoose from "mongoose"

const EventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide an event title"],
    maxlength: [100, "Title cannot be more than 100 characters"],
  },
  description: {
    type: String,
    required: [true, "Please provide a description"],
  },
  category: {
    type: String,
    required: [true, "Please provide a category"],
    enum: ["technology", "music", "sports", "arts", "business", "education", "food", "other"],
  },
  date: {
    type: Date,
    required: [true, "Please provide an event date"],
  },
  endDate: {
    type: Date,
    default: null,
  },
  location: {
    type: String,
    required: [true, "Please provide a location"],
  },
  price: {
    type: Number,
    required: [true, "Please provide a price"],
    min: [0, "Price cannot be negative"],
  },
  image: {
    type: String,
    default: null,
  },
  seats: {
    type: Number,
    required: [true, "Please provide number of seats"],
    min: [1, "Seats must be at least 1"],
  },
  bookedSeats: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ["upcoming", "ongoing", "completed", "cancelled"],
    default: "upcoming",
  },
  featured: {
    type: Boolean,
    default: false,
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  tags: [{
    type: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

EventSchema.virtual("availableSeats").get(function () {
  return this.seats - this.bookedSeats
})

EventSchema.set("toJSON", { virtuals: true })

export default mongoose.models.Event || mongoose.model("Event", EventSchema)