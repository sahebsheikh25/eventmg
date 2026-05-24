"use client"

import { motion } from "framer-motion"
import { Target, Heart, Users, Zap, Award, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const values = [
  { icon: Target, title: "Our Mission", desc: "To connect people through meaningful events and create unforgettable experiences that inspire and educate." },
  { icon: Heart, title: "Our Passion", desc: "We are passionate about bringing communities together and fostering connections that last a lifetime." },
  { icon: Users, title: "Our Community", desc: "A vibrant community of students, professionals, and organizers who share a love for great events." },
  { icon: Zap, title: "Innovation", desc: "Leveraging cutting-edge technology to make event discovery and booking seamless and enjoyable." },
  { icon: Award, title: "Excellence", desc: "Committed to providing the highest quality experience for both attendees and event organizers." },
  { icon: Globe, title: "Accessibility", desc: "Making great events accessible to everyone, everywhere, regardless of background or location." },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
            About <span className="gradient-text">EventHub</span>
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            We are on a mission to revolutionize how people discover, book, and experience events. 
            Our platform connects passionate individuals with incredible opportunities to learn, grow, and have fun.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg hover-lift">
                <CardContent className="p-6 lg:p-8 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {value.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-center text-white"
        >
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Join thousands of students and organizers who trust EventHub for their event needs.
          </p>
        </motion.div>
      </div>
    </div>
  )
}