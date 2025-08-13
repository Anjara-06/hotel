import { Button } from "@/components/ui/button"
import { Calendar, Users, MapPin } from "lucide-react"

export function BookingSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          <div className="flex items-center gap-3 text-gray-700">
            <Calendar className="w-5 h-5" />
            <span className="font-medium">Dates</span>
          </div>

          <div className="w-px h-8 bg-gray-300 hidden md:block" />

          <div className="flex items-center gap-3 text-gray-700">
            <MapPin className="w-5 h-5" />
            <span className="font-medium">Rooms</span>
          </div>

          <div className="w-px h-8 bg-gray-300 hidden md:block" />

          <div className="flex items-center gap-3 text-gray-700">
            <Users className="w-5 h-5" />
            <span className="font-medium">Adults / Children</span>
          </div>

          <Button className="bg-black text-white hover:bg-gray-800 px-8 py-3 rounded-full">LET'S GO</Button>
        </div>
      </div>
    </section>
  )
}
