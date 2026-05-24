import dynamic from "next/dynamic"
import HeroSection from "@/components/home/HeroSection"

const StatsSection = dynamic(() => import("@/components/home/StatsSection"), {
  loading: () => <div className="h-24" />,
})
const FeaturedEvents = dynamic(() => import("@/components/home/FeaturedEvents"), {
  loading: () => <div className="h-24" />,
})
const EventCategories = dynamic(() => import("@/components/home/EventCategories"), {
  loading: () => <div className="h-24" />,
})
const Testimonials = dynamic(() => import("@/components/home/Testimonials"), {
  loading: () => <div className="h-24" />,
})
const FAQSection = dynamic(() => import("@/components/home/FAQSection"), {
  loading: () => <div className="h-24" />,
})
const Newsletter = dynamic(() => import("@/components/home/Newsletter"), {
  loading: () => <div className="h-24" />,
})

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <StatsSection />
      <FeaturedEvents />
      <EventCategories />
      <Testimonials />
      <FAQSection />
      <Newsletter />
    </div>
  )
}