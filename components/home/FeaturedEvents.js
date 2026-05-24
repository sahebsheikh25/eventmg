"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

export default function FeaturedEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await fetch("/api/events?featured=true&limit=6")
      const data = await res.json()
      setEvents(data.events || [])
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-16 lg:py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <Badge variant="outline" className="mb-4">Featured</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-zinc-900 dark:text-zinc-100">
              Upcoming Events
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Don&apos;t miss out on these amazing experiences
            </p>
          </div>
          <Button variant="ghost" className="hidden sm:flex items-center gap-2" asChild>
            <Link href="/events">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-48 w-full" />
                  <CardContent className="p-5 space-y-3">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-2/3" />
                  </CardContent>
                </Card>
              ))
            : events.map((event) => (
                <div key={event._id} className="transition-all duration-200 ease-out">
                  <Link href={`/events/${event._id}`}>
                    <Card className="overflow-hidden hover-lift group cursor-pointer border border-transparent shadow-md transition-shadow duration-200 hover:shadow-lg">
                      <div className="relative h-48 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                        <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center">
                          <Calendar className="w-12 h-12 text-white/50" />
                        </div>
                        <div className="absolute bottom-4 left-4 z-20">
                          <Badge className="bg-white/90 text-zinc-900">
                            {event.category}
                          </Badge>
                        </div>
                        <div className="absolute top-4 right-4 z-20">
                          <Badge variant="secondary" className="bg-white/90">
                            ${event.price}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                          {event.title}
                        </h3>
                        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                          {event.description}
                        </p>
                        <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(event.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {event.location}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="flex items-center gap-1 text-xs text-zinc-500">
                            <Users className="w-3.5 h-3.5" />
                            {event.bookedSeats}/{event.seats} booked
                          </span>
                          <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                            {event.seats - event.bookedSeats} spots left
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/events">View All Events</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}