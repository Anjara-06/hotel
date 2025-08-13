"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Wifi, Car, Coffee, Phone, Mail } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const mockHotels = [
  {
    id: 1,
    name: "Hôtel Colbert",
    type: "hotel",
    quartier: "Analakely",
    price: 180000,
    rating: 4.2,
    reviews: 156,
    image: "/luxury-hotel-lobby-antananarivo.png",
    amenities: ["wifi", "parking", "restaurant"],
    distance: "0.5 km du centre",
    description: "Hôtel historique au cœur d'Antananarivo",
  },
  {
    id: 2,
    name: "Villa Sibylle",
    type: "guesthouse",
    quartier: "Ankorondrano",
    price: 120000,
    rating: 4.5,
    reviews: 89,
    image: "/madagascar-villa.png",
    amenities: ["wifi", "breakfast", "garden"],
    distance: "2.1 km du centre",
    description: "Charmante villa avec jardin tropical",
  },
  {
    id: 3,
    name: "Résidence Lapasoa",
    type: "aparthotel",
    quartier: "Ivandry",
    price: 95000,
    rating: 4.0,
    reviews: 67,
    image: "/modern-apartment-hotel-antananarivo.png",
    amenities: ["wifi", "parking", "kitchen"],
    distance: "3.2 km du centre",
    description: "Appartements modernes avec kitchenette",
  },
]

export function SearchResults() {
  const { t } = useLanguage()

  const getTypeLabel = (type: string) => {
    return t(`filters.${type}`)
  }

  const sortOptions = [
    { value: "relevance", label: t("search.relevance") },
    { value: "priceAsc", label: t("search.priceAsc") },
    { value: "priceDesc", label: t("search.priceDesc") },
    { value: "rating", label: t("search.rating") },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-serif font-semibold">
          {mockHotels.length} {t("search.resultsFound")}
        </h2>
        <select className="border border-stone-300 rounded-lg px-3 py-2 text-sm">
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {mockHotels.map((hotel) => (
        <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <img
                  src={hotel.image || "/placeholder.svg"}
                  alt={hotel.name}
                  className="w-full h-48 md:h-full object-cover"
                />
                <Badge className="absolute top-2 left-2 bg-amber-600">{getTypeLabel(hotel.type)}</Badge>
              </div>

              <div className="md:col-span-2 p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-stone-900">{hotel.name}</h3>
                    <div className="flex items-center text-sm text-stone-600 mt-1">
                      <MapPin className="h-4 w-4 mr-1" />
                      {hotel.quartier} • {hotel.distance}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-amber-600">{hotel.price.toLocaleString()} Ar</div>
                    <div className="text-sm text-stone-600">par nuit</div>
                  </div>
                </div>

                <p className="text-stone-600 text-sm mb-3">{hotel.description}</p>

                <div className="flex items-center mb-3">
                  <div className="flex items-center mr-4">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-semibold">{hotel.rating}</span>
                    <span className="ml-1 text-sm text-stone-600">({hotel.reviews} avis)</span>
                  </div>
                  <div className="flex space-x-2">
                    {hotel.amenities.includes("wifi") && <Wifi className="h-4 w-4 text-stone-400" />}
                    {hotel.amenities.includes("parking") && <Car className="h-4 w-4 text-stone-400" />}
                    {hotel.amenities.includes("breakfast") && <Coffee className="h-4 w-4 text-stone-400" />}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-1" />
                      Appeler
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-1" />
                      Email
                    </Button>
                  </div>
                  <Button className="bg-amber-600 hover:bg-amber-700">Voir les détails</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
