"use client"

import { motion } from "framer-motion"
import { Calendar, Users, Ticket, Star } from "lucide-react"

const stats = [
  { icon: Calendar, value: "500+", label: "Total Events", color: "from-blue-500 to-cyan-500" },
  { icon: Users, value: "12,000+", label: "Active Users", color: "from-purple-500 to-pink-500" },
  { icon: Ticket, value: "25,000+", label: "Tickets Sold", color: "from-orange-500 to-red-500" },
  { icon: Star, value: "4.9", label: "User Rating", color: "from-green-500 to-emerald-500" },
]

export default function StatsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="glass-card rounded-2xl p-6 text-center hover-lift">
                <div className={`w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">{stat.value}</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}