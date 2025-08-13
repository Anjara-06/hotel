"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Wifi, Car, Coffee, Utensils, Dumbbell, Waves } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function SearchFilters() {
  const { t } = useLanguage()

  const districts = ["Analakely", "Ankorondrano", "Ivandry", "Tsaralalana", "Antaninarenina", "Isoraka"]

  const accommodationTypes = [
    { key: "hotel", label: t("filters.hotel") },
    { key: "guesthouse", label: t("filters.guesthouse") },
    { key: "aparthotel", label: t("filters.aparthotel") },
    { key: "lodge", label: t("filters.lodge") },
  ]

  const amenities = [
    { id: "wifi", label: t("filters.wifi"), icon: Wifi },
    { id: "parking", label: t("filters.parking"), icon: Car },
    { id: "breakfast", label: t("filters.breakfast"), icon: Coffee },
    { id: "restaurant", label: t("filters.restaurant"), icon: Utensils },
    { id: "gym", label: t("filters.gym"), icon: Dumbbell },
    { id: "pool", label: t("filters.pool"), icon: Waves },
  ]

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="text-lg font-serif">{t("filters.title")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-3">{t("filters.priceRange")}</h3>
          <Slider defaultValue={[50000]} max={500000} step={10000} className="mb-2" />
          <div className="flex justify-between text-sm text-stone-600">
            <span>50 000 Ar</span>
            <span>500 000+ Ar</span>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">{t("filters.districts")}</h3>
          <div className="space-y-2">
            {districts.map((district) => (
              <div key={district} className="flex items-center space-x-2">
                <Checkbox id={district} />
                <label htmlFor={district} className="text-sm">
                  {district}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">{t("filters.accommodationType")}</h3>
          <div className="space-y-2">
            {accommodationTypes.map((type) => (
              <div key={type.key} className="flex items-center space-x-2">
                <Checkbox id={type.key} />
                <label htmlFor={type.key} className="text-sm">
                  {type.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">{t("filters.amenities")}</h3>
          <div className="space-y-2">
            {amenities.map(({ id, label, icon: Icon }) => (
              <div key={id} className="flex items-center space-x-2">
                <Checkbox id={id} />
                <Icon className="h-4 w-4 text-stone-500" />
                <label htmlFor={id} className="text-sm">
                  {label}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Button variant="outline" className="w-full bg-transparent">
          {t("filters.resetFilters")}
        </Button>
      </CardContent>
    </Card>
  )
}
