"use client"

import { Search, MapPin, Calendar, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/contexts/language-context"

export function SearchHero() {
  const { t } = useLanguage()

  return (
    <section className="relative pt-20 pb-16 bg-gradient-to-br from-amber-50 to-stone-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">{t("search.title")}</h1>
          <p className="text-lg text-stone-600 mb-8 max-w-2xl mx-auto">{t("search.subtitle")}</p>

          <div className="bg-white rounded-2xl shadow-lg p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input placeholder={t("search.placeholder")} className="pl-10 h-12" />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input type="date" className="pl-10 h-12" />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input type="date" className="pl-10 h-12" />
              </div>
              <div className="relative">
                <Users className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input placeholder={t("search.guests")} className="pl-10 h-12" />
              </div>
            </div>
            <Button className="w-full h-12 bg-amber-600 hover:bg-amber-700 text-white font-semibold">
              {t("search.searchButton")}
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-8 text-sm text-stone-600">
            <span className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              Analakely
            </span>
            <span className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              Ankorondrano
            </span>
            <span className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              Ivandry
            </span>
            <span className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              Tsaralalana
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
