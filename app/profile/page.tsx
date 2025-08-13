"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, MapPin, Calendar, Star, Settings, LogOut, Sparkles, Hotel, Clock } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const [favorites] = useState([
    {
      id: 1,
      name: "Hôtel Colbert",
      location: "Analakely",
      rating: 4.8,
      price: "120,000 Ar",
      image: "/luxury-hotel-antananarivo.png",
    },
    {
      id: 2,
      name: "Carlton Madagascar",
      location: "Ankorondrano",
      rating: 4.9,
      price: "180,000 Ar",
      image: "/modern-hotel-suite-madagascar.png",
    },
  ])

  const [bookings] = useState([
    {
      id: 1,
      hotel: "Hôtel Colbert",
      dates: "15-17 Mars 2024",
      status: "Confirmé",
      total: "240,000 Ar",
    },
    {
      id: 2,
      hotel: "Carlton Madagascar",
      dates: "22-25 Avril 2024",
      status: "En attente",
      total: "540,000 Ar",
    },
  ])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-400" />
              <span className="font-sans text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Hôtels Antananarivo
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Paramètres
              </Button>
              <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <Card className="modern-card glass-effect border-purple-500/20">
            <CardContent className="p-8">
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20 border-2 border-purple-400">
                  <AvatarImage src="/professional-avatar.png" />
                  <AvatarFallback className="bg-purple-500/20 text-purple-400 text-xl font-bold">JD</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">John Doe</h1>
                  <p className="text-muted-foreground mb-4">Membre depuis Mars 2024</p>
                  <div className="flex items-center gap-4">
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                      <Star className="h-3 w-3 mr-1" />
                      Voyageur Vérifié
                    </Badge>
                    <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                      <Heart className="h-3 w-3 mr-1" />
                      {favorites.length} Favoris
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="favorites" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-card/50 border border-purple-500/20">
            <TabsTrigger
              value="favorites"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400"
            >
              <Heart className="h-4 w-4 mr-2" />
              Mes Favoris
            </TabsTrigger>
            <TabsTrigger
              value="bookings"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Mes Réservations
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400"
            >
              <Clock className="h-4 w-4 mr-2" />
              Historique
            </TabsTrigger>
          </TabsList>

          <TabsContent value="favorites" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((hotel) => (
                <Card key={hotel.id} className="modern-card glass-effect border-purple-500/20 overflow-hidden">
                  <div className="relative">
                    <img
                      src={hotel.image || "/placeholder.svg"}
                      alt={hotel.name}
                      className="w-full h-48 object-cover"
                    />
                    <Button
                      size="sm"
                      variant="ghost"
                      className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white"
                    >
                      <Heart className="h-4 w-4 fill-red-400 text-red-400" />
                    </Button>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{hotel.name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{hotel.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{hotel.rating}</span>
                      </div>
                      <span className="font-bold text-purple-400">{hotel.price}/nuit</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking.id} className="modern-card glass-effect border-purple-500/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-500/20 rounded-lg">
                        <Hotel className="h-6 w-6 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{booking.hotel}</h3>
                        <p className="text-muted-foreground">{booking.dates}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge
                        className={
                          booking.status === "Confirmé"
                            ? "bg-green-500/20 text-green-400 border-green-500/30"
                            : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                        }
                      >
                        {booking.status}
                      </Badge>
                      <p className="font-bold text-lg mt-2">{booking.total}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card className="modern-card glass-effect border-purple-500/20">
              <CardContent className="p-8 text-center">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Aucun historique pour le moment</h3>
                <p className="text-muted-foreground mb-4">Vos recherches et activités récentes apparaîtront ici</p>
                <Button asChild>
                  <Link href="/">Commencer à explorer</Link>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
