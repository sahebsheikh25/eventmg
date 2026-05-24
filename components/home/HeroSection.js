"use client"

import Link from "next/link"
import { ArrowRight, Calendar, Users, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[#040714]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.22),transparent_20%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.18),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-0 rounded-full border border-white/5 opacity-60" />
      <div className="absolute top-10 left-1/4 w-72 h-72 bg-fuchsia-500/18 rounded-full blur-3xl" />
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-cyan-400/12 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-white/10 text-white/80 backdrop-blur-xl">
            <Sparkles className="w-4 h-4 text-[#a855f7]" />
            <span className="text-sm font-semibold text-white">
              Discover Amazing Events
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-balance leading-tight">
            <span className="block text-white">Create unforgettable</span>
            <span className="block mt-3 text-transparent bg-clip-text bg-gradient-to-r from-[#7c3aed] via-[#a855f7] to-[#ec4899]">
              event experiences for every audience.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-white/70 leading-relaxed">
            Discover, book, and manage amazing events all in one place. From tech conferences to music festivals, find your next adventure with a premium experience.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <div className="transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.98]">
              <Button
                size="xl"
                variant="gradient"
                className="shadow-[0_20px_80px_rgba(124,58,237,0.28)] rounded-full px-10 py-4 text-lg font-semibold"
                asChild
              >
                <Link href="/events" className="flex items-center gap-2">
                  Explore Events
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            <div className="transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.98]">
              <Button
                size="xl"
                variant="outline"
                className="rounded-full border border-white/15 bg-white/5 text-white/90 px-10 py-4 text-lg font-semibold shadow-[0_0_40px_rgba(255,255,255,0.08)] hover:bg-white/15"
                asChild
              >
                <Link href="/register">Get Started Free</Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10">
            {[
              { icon: Calendar, value: "500+", label: "Events" },
              { icon: Users, value: "10K+", label: "Attendees" },
              { icon: Sparkles, value: "50+", label: "Organizers" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 shadow-[0_30px_80px_rgba(124,58,237,0.12)] backdrop-blur-xl">
                <stat.icon className="w-5 h-5 text-[#a855f7]" />
                <div className="text-left">
                  <div className="text-lg font-semibold text-white">{stat.value}</div>
                  <div className="text-xs text-white/60">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
      </div>
    </section>
  )
}