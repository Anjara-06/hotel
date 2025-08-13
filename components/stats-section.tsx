"use client"

import { Award, Users, Star, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function StatsSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-dark">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="relative">
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
              <img
                src="/antananarivo-hotel-lobby.png"
                alt="Luxury Hotel Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -right-8 luxury-card rounded-2xl p-6 max-w-xs">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-8 mb-4">
                  <div>
                    <div className="text-3xl font-bold text-gold">250+</div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">Rooms</div>
                  </div>
                  <div className="w-px h-12 bg-gray-700"></div>
                  <div>
                    <div className="text-3xl font-bold text-gold flex items-center">
                      4.9
                      <Star className="w-5 h-5 text-gold fill-current ml-1" />
                    </div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Award className="w-6 h-6 text-gold" />
                <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase">
                  Luxury Best Hotel in City
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-black mb-6 leading-tight">
                ANTANANARIVO, MADAGASCAR
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Nestled in the heart of Madagascar's vibrant capital, Royella offers an oasis of luxury and tranquility.
                Our award-winning hotel combines contemporary elegance with authentic Malagasy culture, providing guests
                with an unforgettable experience that celebrates the rich heritage of the island.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">World-Class Service</h4>
                  <p className="text-sm text-gray-400">24/7 concierge and personalized attention</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Prime Location</h4>
                  <p className="text-sm text-gray-400">Heart of Antananarivo's business district</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Button className="btn-gold px-8 py-3 text-sm font-bold tracking-wider">DISCOVER MORE</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
