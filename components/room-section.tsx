import { Button } from "@/components/ui/button"

export function RoomSection() {
  return (
    <section className="py-20 bg-[#3a2f2a] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <div>
              <p className="text-sm text-gray-400 tracking-wider mb-2">EMILY HOTEL 2022</p>
              <p className="text-sm text-gray-400 tracking-wider mb-8">ROOMS</p>

              <p className="text-gray-300 leading-relaxed mb-8">
                The rooms of the planned resort have are designed with an artistic approach to create a harmonious
                space. Each room is a work of art, with a focus on comfort and luxury. The rooms are designed to provide
                a unique experience for each guest, with a focus on comfort and luxury.
              </p>
            </div>

            <div className="pt-8">
              <p className="text-xs text-gray-400 tracking-wider">2022</p>
              <p className="text-sm text-gray-300 mt-1">
                A HOTEL BY EMILY HOTEL
                <br />& LUXURY ACCOMMODATION
              </p>
            </div>
          </div>

          {/* Right side - Room showcase */}
          <div className="relative">
            <div className="space-y-8">
              <h2 className="font-serif text-5xl md:text-6xl font-light leading-tight">
                KING-SIZE BED
                <br />
                LAKE-VIEW
                <br />
                ROOM
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/luxury-hotel-bathroom.png"
                  alt="Luxury Bathroom"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <img
                  src="/lakeview-modern-bedroom.png"
                  alt="King Size Bed"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-2 text-sm text-gray-300">
                  <p>• 1 KING SIZE BED</p>
                  <p>• BALCONY</p>
                  <p>• LAKE VIEW</p>
                  <p>• FLAT SCREEN TV</p>
                  <p>• MINIBAR</p>
                  <p>• AIR CONDITIONER</p>
                  <p>• FREE WIFI</p>
                  <p>• FREESTANDING TUB IN THE ROOM</p>
                </div>

                <div className="flex flex-col items-end gap-4">
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-black rounded-full px-8 py-3 bg-transparent"
                  >
                    BOOK NOW
                  </Button>

                  <div className="w-16 h-16 border border-white/30 rounded-full flex items-center justify-center">
                    <span className="text-xs tracking-wider">NEXT</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border border-white/20 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
