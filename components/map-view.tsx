import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Navigation } from "lucide-react"

export function MapView() {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="text-lg font-serif flex items-center">
          <MapPin className="h-5 w-5 mr-2" />
          Carte
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-stone-100 rounded-lg h-96 flex items-center justify-center relative overflow-hidden">
          {/* Placeholder for interactive map */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-amber-100"></div>
          <div className="relative z-10 text-center">
            <Navigation className="h-12 w-12 text-amber-600 mx-auto mb-2" />
            <p className="text-stone-600 text-sm">Carte interactive des hôtels</p>
            <p className="text-xs text-stone-500 mt-1">Antananarivo, Madagascar</p>
          </div>

          {/* Mock hotel markers */}
          <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-amber-600 rounded-full border-2 border-white shadow-lg"></div>
          <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-amber-600 rounded-full border-2 border-white shadow-lg"></div>
          <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-amber-600 rounded-full border-2 border-white shadow-lg"></div>
        </div>

        <div className="mt-4 text-xs text-stone-600">
          <p>• Points orange : Hôtels disponibles</p>
          <p>• Cliquez pour voir les détails</p>
        </div>
      </CardContent>
    </Card>
  )
}
