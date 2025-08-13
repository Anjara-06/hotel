"use client"

import { useState } from "react"
import { Calendar, Users, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function BookingBar() {
  const { t } = useLanguage()
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")
  const [rooms, setRooms] = useState("1")

  return (
    <section className="relative -mt-20 z-20">
      <div className="container mx-auto px-4">
        <div className="luxury-card rounded-2xl p-6 md:p-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 items-end">
            {/* Check-in */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gold uppercase tracking-wider">Check-in</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold" />
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gold uppercase tracking-wider">Check-out</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold" />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gold uppercase tracking-wider">Guests</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none transition-colors appearance-none"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Guests</option>
                </select>
              </div>
            </div>

            {/* Rooms */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gold uppercase tracking-wider">Rooms</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold" />
                <select
                  value={rooms}
                  onChange={(e) => setRooms(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none transition-colors appearance-none"
                >
                  <option value="1">1 Room</option>
                  <option value="2">2 Rooms</option>
                  <option value="3">3 Rooms</option>
                  <option value="4">4+ Rooms</option>
                </select>
              </div>
            </div>

            {/* Book Now Button */}
            <div>
              <Button className="w-full btn-gold py-3 px-8 text-sm font-bold tracking-wider">BOOK NOW</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
