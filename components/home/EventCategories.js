"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { 
  Cpu, Music, Trophy, Palette, Briefcase, GraduationCap, Utensils, MoreHorizontal 
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const categoryData = [
  { icon: Cpu, name: "Technology", count: "120+", color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-50 dark:bg-blue-950/30" },
  { icon: Music, name: "Music", count: "85+", color: "from-purple-500 to-pink-500", bgColor: "bg-purple-50 dark:bg-purple-950/30" },
  { icon: Trophy, name: "Sports", count: "60+", color: "from-orange-500 to-red-500", bgColor: "bg-orange-50 dark:bg-orange-950/30" },
  { icon: Palette, name: "Arts", count: "45+", color: "from-pink-500 to-rose-500", bgColor: "bg-pink-50 dark:bg-pink-950/30" },
  { icon: Briefcase, name: "Business", count: "70+", color: "from-emerald-500 to-green-500", bgColor: "bg-emerald-50 dark:bg-emerald-950/30" },
  { icon: GraduationCap, name: "Education", count: "55+", color: "from-indigo-500 to-violet-500", bgColor: "bg-indigo-50 dark:bg-indigo-950/30" },
  { icon: Utensils, name: "Food", count: "30+", color: "from-yellow-500 to-orange-500", bgColor: "bg-yellow-50 dark:bg-yellow-950/30" },
  { icon: MoreHorizontal, name: "Other", count: "35+", color: "from-zinc-500 to-zinc-700", bgColor: "bg-zinc-50 dark:bg-zinc-950/30" },
]

export default function EventCategories() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            Browse by Category
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Find events that match your interests from our diverse range of categories
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {categoryData.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/events?category=${category.name.toLowerCase()}`}>
                <Card className={`${category.bgColor} border-0 hover-lift cursor-pointer group`}>
                  <CardContent className="p-6 text-center">
                    <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{category.name}</h3>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{category.count} events</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}