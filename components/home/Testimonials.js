"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Computer Science Student",
    content: "EventHub made it incredibly easy to find and book tech conferences. The interface is beautiful and the booking process is seamless!",
    rating: 5,
    initials: "SJ",
  },
  {
    name: "Michael Chen",
    role: "Event Organizer",
    content: "As an admin, managing events has never been easier. The analytics dashboard gives me insights I never had before.",
    rating: 5,
    initials: "MC",
  },
  {
    name: "Emily Rodriguez",
    role: "Music Enthusiast",
    content: "I&apos;ve discovered so many amazing concerts through this platform. The recommendation system is spot on!",
    rating: 5,
    initials: "ER",
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            What People Say
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Hear from our community of event enthusiasts and organizers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover-lift border-0 shadow-lg">
                <CardContent className="p-6 lg:p-8">
                  <Quote className="w-8 h-8 text-indigo-200 dark:text-indigo-800 mb-4" />
                  <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500">
                      <AvatarFallback className="text-white text-sm font-medium">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-zinc-500">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}