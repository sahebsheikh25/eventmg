"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  LayoutDashboard, Calendar, Users, Ticket, DollarSign, TrendingUp,
  Plus, ArrowUpRight, ArrowDownRight, Download
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuth } from "@/hooks/useAuth"
import toast from "react-hot-toast"

const statCards = [
  { key: "totalEvents", label: "Total Events", icon: Calendar, color: "from-blue-500 to-cyan-500", trend: "up" },
  { key: "totalBookings", label: "Total Bookings", icon: Ticket, color: "from-purple-500 to-pink-500", trend: "up" },
  { key: "totalStudents", label: "Students", icon: Users, color: "from-green-500 to-emerald-500", trend: "up" },
  { key: "totalRevenue", label: "Revenue", icon: DollarSign, color: "from-orange-500 to-red-500", trend: "up", prefix: "$" },
]

export default function AdminDashboard() {
  useAuth("admin")
  const [stats, setStats] = useState(null)
  const [recentBookings, setRecentBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats")
      const data = await res.json()
      setStats(data.stats)
      setRecentBookings(data.recentBookings || [])
    } catch (error) {
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async (type) => {
    try {
      const res = await fetch(`/api/admin/export?type=${type}`)
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${type}-${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      toast.success(`${type} exported successfully`)
    } catch (error) {
      toast.error("Export failed")
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Admin Dashboard</h1>
            <p className="text-zinc-500 mt-1">Manage your events, bookings, and students</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => handleExport("bookings")}>
              <Download className="w-4 h-4 mr-2" /> Export Bookings
            </Button>
            <Button variant="outline" onClick={() => handleExport("students")}>
              <Download className="w-4 h-4 mr-2" /> Export Students
            </Button>
            <Button className="gradient" asChild>
              <Link href="/admin/events/create">
                <Plus className="w-4 h-4 mr-2" /> Create Event
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
          {statCards.map((card, index) => (
            <motion.div
              key={card.key}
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
                        <Skeleton className="h-8 w-24" />
                      ) : (
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                          {card.prefix || ""}{stats?.[card.key]?.toLocaleString() || 0}
                        </p>
                      )}
                    </div>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                      <card.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-4">
                    <ArrowUpRight className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-xs text-green-600 font-medium">+12%</span>
                    <span className="text-xs text-zinc-400 ml-1">vs last month</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Bookings</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin/bookings">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-14 w-full" />
                  ))}
                </div>
              ) : recentBookings.length === 0 ? (
                <div className="text-center py-8 text-zinc-500">No bookings yet</div>
              ) : (
                <div className="space-y-3">
                  {recentBookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="flex items-center justify-between p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                          {booking.userId?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div>
                          <p className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
                            {booking.userId?.name || "Unknown"}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {booking.eventId?.title || "Unknown Event"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm">${booking.totalAmount}</p>
                        <Badge variant={booking.status === "active" ? "success" : "secondary"} className="text-xs">
                          {booking.status}
                        </Badge>
                      </div>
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