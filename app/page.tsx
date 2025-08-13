import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BookingBar } from "@/components/booking-bar"
import { RoomsSection } from "@/components/rooms-section"
import { StatsSection } from "@/components/stats-section"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-darker">
      <Header />
      <HeroSection />
      <BookingBar />
      <RoomsSection />
      <StatsSection />
    </main>
  )
}
