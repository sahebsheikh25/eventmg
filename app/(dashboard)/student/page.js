"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  LayoutDashboard, Calendar, Ticket, Clock, ArrowRight, AlertCircle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuth } from "@/hooks/useAuth"
import toast from "react-hot-toast"

export default function StudentDashboard() {
  useAuth("student")
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ total: 0, upcoming: 0, past: 0 })

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings")
      const data = await res.json()
      const bookings = data.bookings || []
      setBookings(bookings)

      const now = new Date()
      const upcoming = bookings.filter(b => new Date(b.eventId?.date) > now && b.status === "active")
      const past = bookings.filter(b => new Date(b.eventId?.date) <= now || b.status === "cancelled")

      setStats({
        total: bookings.length,
        upcoming: upcoming.length,
        past: past.length,
      })
    } catch (error) {
      toast.error("Failed to load bookings")
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    { label: "Total Bookings", value: stats.total, icon: Ticket, color: "from-blue-500 to-cyan-500" },
    { label: "Upcoming", value: stats.upcoming, icon: Calendar, color: "from-green-500 to-emerald-500" },
    { label: "Past Events", value: stats.past, icon: Clock, color: "from-purple-500 to-pink-500" },
  ]

  return (
    <div className="min-h-screen pt-24 pb-16 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">My Dashboard</h1>
          <p className="text-zinc-500 mt-1">Manage your bookings and discover new events</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-8">
          {statCards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-lg hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-zinc-500 mb-1">{card.label}</p>
                      {loading ? (
                        <Skeleton className="h-8 w-16" />
                      ) : (
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                          {card.value}
                        </p>
                      )}
                    </div>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                      <card.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Bookings</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/student/bookings">View All <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-12">
                  <AlertCircle className="w-12 h-12 mx-auto text-zinc-300 mb-4" />
                  <p className="text-zinc-500 mb-4">No bookings yet</p>
                  <Button className="gradient" asChild>
                    <Link href="/events">Browse Events</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {bookings.slice(0, 5).map((booking) => (
                    <div
                      key={booking._id}
                      className="flex items-center justify-between p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                          {booking.eventId?.title?.charAt(0).toUpperCase() || "E"}
                        </div>
                        <div>
                          <p className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                            {booking.eventId?.title || "Unknown Event"}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {booking.eventId?.date ? new Date(booking.eventId.date).toLocaleDateString() : ""}
                            {" · "}{booking.ticketCount} ticket{booking.ticketCount > 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                      <Badge variant={booking.status === "active" ? "success" : "secondary"}>
                        {booking.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}