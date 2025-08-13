"use client"
import { useLanguage } from "@/contexts/language-context"

export function RoomsSection() {
  const { t } = useLanguage()

  const rooms = [
    {
      id: 1,
      name: "Deluxe Family Rooms",
      price: "150",
      currency: "€",
      period: "/ Night",
      image: "/antananarivo-hotel-family-room.png",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Double Suite Rooms",
      price: "200",
      currency: "€",
      period: "/ Night",
      image: "/madagascar-hotel-suite.png",
      rating: 4.9,
    },
    {
      id: 3,
      name: "Superior Bed Rooms",
      price: "120",
      currency: "€",
      period: "/ Night",
      image: "/antananarivo-hotel-bedroom.png",
      rating: 4.7,
    },
  ]

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-serif font-light text-black mb-6 tracking-wide">ROOMS & SUITES</h2>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {rooms.map((room, index) => (
            <div key={room.id} className="group cursor-pointer">
              {/* Room Image */}
              <div className="relative h-80 mb-6 overflow-hidden rounded-2xl">
                <img
                  src={room.image || "/placeholder.svg"}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>

              {/* Room Details */}
              <div className="text-center">
                <h3 className="text-xl font-serif font-light text-black mb-4 tracking-wide">{room.name}</h3>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-2xl font-light text-cyan-800 tracking-wide">
                    {room.currency}
                    {room.price}
                  </span>
                  <span className="text-sm text-gray-600 ml-2">{room.period}</span>
                </div>

                <button className="text-cyan-800 text-sm font-light tracking-[0.2em] uppercase border-b border-cyan-800/30 hover:border-cyan-800 transition-colors duration-300">
                  BOOK NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
