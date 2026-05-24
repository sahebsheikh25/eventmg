"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Ticket, Calendar, MapPin, Download, X, AlertCircle, CheckCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useAuth } from "@/hooks/useAuth"
import toast from "react-hot-toast"

export default function StudentBookingsPage() {
  useAuth("student")
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancelId, setCancelId] = useState(null)
  const [cancelLoading, setCancelLoading] = useState(false)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings")
      const data = await res.json()
      setBookings(data.bookings || [])
    } catch (error) {
      toast.error("Failed to load bookings")
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async () => {
    if (!cancelId) return
    setCancelLoading(true)
    try {
      const res = await fetch(`/api/bookings/${cancelId}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Cancel failed")
      toast.success("Booking cancelled successfully")
      setBookings(bookings.map(b => b._id === cancelId ? { ...b, status: "cancelled" } : b))
      setCancelId(null)
    } catch (error) {
      toast.error("Failed to cancel booking")
    } finally {
      setCancelLoading(false)
    }
  }

  const downloadTicket = (booking) => {
    const content = `
EVENT TICKET
============
Event: ${booking.eventId?.title || "N/A"}
Date: ${booking.eventId?.date ? new Date(booking.eventId.date).toLocaleString() : "N/A"}
Location: ${booking.eventId?.location || "N/A"}
Ticket Code: ${booking.ticketCode}
Tickets: ${booking.ticketCount}
Total: $${booking.totalAmount}
Status: ${booking.status}
Booking Date: ${new Date(booking.createdAt).toLocaleDateString()}
    `.trim()

    const blob = new Blob([content], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ticket-${booking.ticketCode}.txt`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
    toast.success("Ticket downloaded")
  }

  const now = new Date()

  return (
    <div className="min-h-screen pt-24 pb-16 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">My Bookings</h1>
          <p className="text-zinc-500 mt-1">View and manage your event bookings</p>
        </motion.div>

        <div className="space-y-4">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <Skeleton className="h-24 w-full" />
                </CardContent>
              </Card>
            ))
          ) : bookings.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-12 text-center">
                <Ticket className="w-12 h-12 mx-auto text-zinc-300 mb-4" />
                <p className="text-zinc-500 mb-4">No bookings yet</p>
                <Button className="gradient" asChild>
                  <Link href="/events">Browse Events</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            bookings.map((booking, index) => {
              const isUpcoming = booking.eventId?.date && new Date(booking.eventId.date) > now
              const isActive = booking.status === "active"

              return (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`border-0 shadow-sm hover:shadow-md transition-shadow ${!isActive ? "opacity-75" : ""}`}>
                    <CardContent className="p-5">
                      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 flex-wrap mb-2">
                            <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100">
                              {booking.eventId?.title || "Unknown Event"}
                            </h3>
                            <Badge variant={isActive ? "success" : "secondary"}>
                              {booking.status}
                            </Badge>
                            {isUpcoming && isActive && (
                              <Badge variant="info">Upcoming</Badge>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {booking.eventId?.date ? new Date(booking.eventId.date).toLocaleDateString() : "N/A"}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {booking.eventId?.location || "N/A"}
                            </span>
                            <span className="font-medium text-indigo-600 dark:text-indigo-400">
                              {booking.ticketCount} ticket{booking.ticketCount > 1 ? "s" : ""} · ${booking.totalAmount}
                            </span>
                          </div>
                          <div className="mt-2 text-xs text-zinc-400">
                            Ticket Code: <span className="font-mono font-medium">{booking.ticketCode}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {isActive && (
                            <Button variant="outline" size="sm" onClick={() => downloadTicket(booking)}>
                              <Download className="w-4 h-4 mr-1" /> Ticket
                            </Button>
                          )}
                          {isActive && isUpcoming && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => setCancelId(booking._id)}
                            >
                              <X className="w-4 h-4 mr-1" /> Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })
          )}
        </div>

        <Dialog open={!!cancelId} onOpenChange={() => setCancelId(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cancel Booking</DialogTitle>
              <DialogDescription>
                Are you sure you want to cancel this booking? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCancelId(null)}>Keep Booking</Button>
              <Button variant="destructive" onClick={handleCancel} disabled={cancelLoading}>
                {cancelLoading ? "Cancelling..." : "Cancel Booking"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}