"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  Ticket, Calendar, MapPin, Users, Download, AlertCircle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuth } from "@/hooks/useAuth"
import toast from "react-hot-toast"

export default function AdminBookingsPage() {
  useAuth("admin")
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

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

  const handleExport = async () => {
    try {
      const res = await fetch("/api/admin/export?type=bookings")
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `bookings-${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      toast.success("Bookings exported successfully")
    } catch (error) {
      toast.error("Export failed")
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">All Bookings</h1>
            <p className="text-zinc-500 mt-1">View and manage all event bookings</p>
          </div>
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </Button>
        </motion.div>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-12">
                <Ticket className="w-12 h-12 mx-auto text-zinc-300 mb-4" />
                <p className="text-zinc-500">No bookings yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800">
                      <th className="text-left py-3 px-4 text-sm font-medium text-zinc-500">Student</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-zinc-500">Event</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-zinc-500">Tickets</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-zinc-500">Amount</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-zinc-500">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-zinc-500">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr
                        key={booking._id}
                        className="border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
                      >
                        <td className="py-3 px-4">
                          <div className="font-medium text-sm">{booking.userId?.name || "N/A"}</div>
                          <div className="text-xs text-zinc-500">{booking.userId?.email || ""}</div>
                        </td>
                        <td className="py-3 px-4 text-sm">{booking.eventId?.title || "N/A"}</td>
                        <td className="py-3 px-4 text-sm">{booking.ticketCount}</td>
                        <td className="py-3 px-4 text-sm font-medium">${booking.totalAmount}</td>
                        <td className="py-3 px-4">
                          <Badge variant={booking.status === "active" ? "success" : "secondary"} className="text-xs">
                            {booking.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-sm text-zinc-500">
                          {new Date(booking.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}