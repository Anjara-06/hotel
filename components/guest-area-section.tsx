import { Button } from "@/components/ui/button"

export function GuestAreaSection() {
  return (
    <section className="py-20 bg-[#f5f3f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="/modern-hotel-geometric-staircase.png"
                  alt="Hotel Architecture"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <img
                  src="/luxury-hotel-room.png"
                  alt="Hotel Room"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="pt-8">
                <img
                  src="/hotel-lounge-modern.png"
                  alt="Guest Lounge"
                  className="w-full h-80 object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Decorative circle */}
            <div className="absolute -top-8 -left-8 w-32 h-32 border border-gray-300 rounded-full opacity-50" />
          </div>

          {/* Right side - Content */}
          <div className="space-y-8">
            <div>
              <p className="text-sm text-gray-500 tracking-wider mb-2">EMILY HOTEL 2022</p>
              <h2 className="font-serif text-5xl md:text-6xl font-light text-black mb-6">
                HOTEL
                <br />
                GUEST AREA
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed">
                The powerful tree penetrates the stories. Its organic silhouette creates a contrast with the orthogonal
                geometry of the interior design.
              </p>

              <Button
                variant="outline"
                className="border-black text-black hover:bg-black hover:text-white rounded-full px-8 py-3 bg-transparent"
              >
                LEARN MORE
              </Button>
            </div>

            <div className="pt-8">
              <p className="text-xs text-gray-400 tracking-wider">2022</p>
              <p className="text-sm text-gray-600 mt-1">
                A HOTEL BY EMILY HOTEL
                <br />& LUXURY ACCOMMODATION
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
