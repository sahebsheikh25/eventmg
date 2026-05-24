"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import {
  Calendar, MapPin, Users, Clock, ArrowLeft, Ticket, Share2, Heart,
  CheckCircle, AlertCircle, Minus, Plus
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import toast from "react-hot-toast"

function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate) - new Date()
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }
    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ]

  return (
    <div className="flex items-center gap-3">
      {units.map((unit, i) => (
        <div key={i} className="text-center">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <span className="text-xl sm:text-2xl font-bold text-white">
              {String(unit.value).padStart(2, "0")}
            </span>
          </div>
          <span className="text-xs text-white/70 mt-1 block">{unit.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function EventDetailPage() {
  const { id } = useParams()
  const { data: session } = useSession()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [ticketCount, setTicketCount] = useState(1)
  const [bookingLoading, setBookingLoading] = useState(false)

  useEffect(() => {
    if (id) fetchEvent()
  }, [id])

  const fetchEvent = async () => {
    try {
      const res = await fetch(`/api/events/${id}`)
      const data = await res.json()
      setEvent(data.event)
    } catch (error) {
      console.error(error)
      toast.error("Failed to load event")
    } finally {
      setLoading(false)
    }
  }

  const handleBooking = async () => {
    if (!session) {
      toast.error("Please sign in to book tickets")
      return
    }
    if (session.user.role !== "student") {
      toast.error("Only students can book tickets")
      return
    }

    setBookingLoading(true)
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId: id, ticketCount }),
      })

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.message || "Booking failed")
        return
      }

      toast.success("Tickets booked successfully!")
      setEvent((prev) => ({
        ...prev,
        bookedSeats: prev.bookedSeats + ticketCount,
      }))
      setTicketCount(1)
    } catch (error) {
      toast.error("Something went wrong")
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="h-96 w-full rounded-2xl mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 mx-auto text-zinc-300 mb-4" />
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Event not found</h2>
          <Button className="mt-4" asChild>
            <Link href="/events">Browse Events</Link>
          </Button>
        </div>
      </div>
    )
  }

  const availableSeats = event.seats - event.bookedSeats
  const isSoldOut = availableSeats <= 0
  const isUpcoming = new Date(event.date) > new Date()

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero Banner */}
      <div className="relative h-[50vh] lg:h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIgZmlsbD0id2hpdGUiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-end max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 lg:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button variant="ghost" className="text-white/80 hover:text-white mb-4 -ml-4" asChild>
              <Link href="/events">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Events
              </Link>
            </Button>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge className="bg-white/20 text-white backdrop-blur-sm border-0 capitalize">
                {event.category}
              </Badge>
              {event.featured && (
                <Badge className="bg-yellow-500/80 text-white border-0">Featured</Badge>
              )}
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 max-w-3xl">
              {event.title}
            </h1>
            {isUpcoming && (
              <div className="mb-4">
                <p className="text-white/70 text-sm mb-2">Event starts in:</p>
                <CountdownTimer targetDate={event.date} />
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                About This Event
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>

            <Separator />

            {/* Event Details */}
            <div>
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Event Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="border-0 shadow-sm bg-zinc-50 dark:bg-zinc-900">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Date</p>
                      <p className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm bg-zinc-50 dark:bg-zinc-900">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Time</p>
                      <p className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                        {new Date(event.date).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm bg-zinc-50 dark:bg-zinc-900">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Location</p>
                      <p className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                        {event.location}
                      </p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-sm bg-zinc-50 dark:bg-zinc-900">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Users className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Capacity</p>
                      <p className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                        {event.bookedSeats} / {event.seats} booked
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {event.tags && event.tags.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="capitalize">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              <Card className="border-0 shadow-xl shadow-indigo-500/10 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
                  <p className="text-white/80 text-sm">Ticket Price</p>
                  <p className="text-3xl font-bold text-white">${event.price}</p>
                  <p className="text-white/60 text-xs mt-1">per person</p>
                </div>
                <CardContent className="p-6 space-y-5">
                  {isSoldOut ? (
                    <div className="text-center py-4">
                      <AlertCircle className="w-12 h-12 mx-auto text-red-400 mb-2" />
                      <p className="font-semibold text-red-600">Sold Out</p>
                      <p className="text-sm text-zinc-500">All tickets have been booked</p>
                    </div>
                  ) : !isUpcoming ? (
                    <div className="text-center py-4">
                      <CheckCircle className="w-12 h-12 mx-auto text-zinc-400 mb-2" />
                      <p className="font-semibold text-zinc-600">Event Ended</p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <Label className="text-sm font-medium mb-2 block">Number of Tickets</Label>
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                            disabled={ticketCount <= 1}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-12 text-center font-semibold text-lg">{ticketCount}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setTicketCount(Math.min(availableSeats, ticketCount + 1))}
                            disabled={ticketCount >= availableSeats}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-zinc-500">Price per ticket</span>
                          <span className="font-medium">${event.price}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-zinc-500">Quantity</span>
                          <span className="font-medium">x{ticketCount}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="font-semibold">Total</span>
                          <span className="font-bold text-lg text-indigo-600 dark:text-indigo-400">
                            ${event.price * ticketCount}
                          </span>
                        </div>
                      </div>

                      <Button
                        className="w-full gradient h-12 text-base"
                        onClick={handleBooking}
                        disabled={bookingLoading}
                      >
                        <Ticket className="w-5 h-5 mr-2" />
                        {bookingLoading ? "Booking..." : "Book Tickets"}
                      </Button>

                      <p className="text-xs text-center text-zinc-500">
                        {availableSeats} tickets remaining
                      </p>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Organizer */}
              <Card className="mt-4 border-0 shadow-sm">
                <CardContent className="p-4">
                  <p className="text-xs text-zinc-500 mb-2">Organized by</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                      {event.organizer?.name?.charAt(0).toUpperCase() || "E"}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{event.organizer?.name || "EventHub Team"}</p>
                      <p className="text-xs text-zinc-500">{event.organizer?.email || ""}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}