"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  Users, Download, Search, Mail, Calendar, GraduationCap
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuth } from "@/hooks/useAuth"
import toast from "react-hot-toast"

export default function AdminStudentsPage() {
  useAuth("admin")
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const res = await fetch("/api/admin/stats")
      const data = await res.json()
      // We need to fetch students separately - using stats endpoint for now
      // In production, create a dedicated /api/admin/students endpoint
      setStudents([])
    } catch (error) {
      toast.error("Failed to load students")
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async () => {
    try {
      const res = await fetch("/api/admin/export?type=students")
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `students-${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      toast.success("Students exported successfully")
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
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Students</h1>
            <p className="text-zinc-500 mt-1">View all registered students</p>
          </div>
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </Button>
        </motion.div>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <Input
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : students.length === 0 ? (
              <div className="text-center py-12">
                <GraduationCap className="w-12 h-12 mx-auto text-zinc-300 mb-4" />
                <p className="text-zinc-500">Student data available via export</p>
                <Button variant="outline" className="mt-4" onClick={handleExport}>
                  <Download className="w-4 h-4 mr-2" /> Export Student List
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {students.map((student) => (
                  <div
                    key={student._id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50"
                  >
                    <Avatar className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500">
                      <AvatarFallback className="text-white text-sm">
                        {student.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{student.name}</p>
                      <p className="text-xs text-zinc-500">{student.email}</p>
                    </div>
                    <div className="text-xs text-zinc-500">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}