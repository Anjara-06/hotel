"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Lock, Eye, EyeOff, Sparkles } from "lucide-react"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (email === "admin@demo.mg") {
      router.push("/admin")
    } else if (email === "hotel@demo.mg") {
      router.push("/dashboard")
    } else {
      router.push("/profile")
    }

    setIsLoading(false)
  }

  const handleDemoLogin = async (demoEmail: string) => {
    setEmail(demoEmail)
    setPassword("demo123")
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 800))

    if (demoEmail === "admin@demo.mg") {
      router.push("/admin")
    } else if (demoEmail === "hotel@demo.mg") {
      router.push("/dashboard")
    } else {
      router.push("/profile")
    }

    setIsLoading(false)
  }

  return (
    <Card className="modern-card glass-effect border-purple-500/20">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="h-6 w-6 text-purple-400" />
          <CardTitle className="font-sans text-2xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Connexion
          </CardTitle>
        </div>
        <p className="text-muted-foreground">Accédez à votre espace personnel</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-purple-400 transition-colors" />
            <Input
              type="email"
              placeholder="Adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 bg-background/50 border-purple-500/20 focus:border-purple-400 transition-all"
              required
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-purple-400 transition-colors" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 pr-10 bg-background/50 border-purple-500/20 focus:border-purple-400 transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-muted-foreground hover:text-purple-400 transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 transition-all duration-300"
            disabled={isLoading}
          >
            {isLoading ? "Connexion..." : "Se connecter"}
          </Button>

          <div className="text-center">
            <a href="#" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
              Mot de passe oublié ?
            </a>
          </div>
        </form>

        <div className="mt-8 border-t border-purple-500/20 pt-6">
          <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-400" />
            Comptes de démonstration
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => handleDemoLogin("user@demo.mg")}
              className="w-full flex items-center justify-between p-3 bg-card/50 rounded-lg border border-purple-500/20 hover:border-purple-400/40 transition-all group"
              disabled={isLoading}
            >
              <div className="text-left">
                <div className="font-medium text-sm">Utilisateur public</div>
                <div className="text-muted-foreground text-xs">user@demo.mg</div>
              </div>
              <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                Public
              </Badge>
            </button>

            <button
              onClick={() => handleDemoLogin("hotel@demo.mg")}
              className="w-full flex items-center justify-between p-3 bg-card/50 rounded-lg border border-purple-500/20 hover:border-purple-400/40 transition-all group"
              disabled={isLoading}
            >
              <div className="text-left">
                <div className="font-medium text-sm">Hôtelier</div>
                <div className="text-muted-foreground text-xs">hotel@demo.mg</div>
              </div>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Hôtelier</Badge>
            </button>

            <button
              onClick={() => handleDemoLogin("admin@demo.mg")}
              className="w-full flex items-center justify-between p-3 bg-card/50 rounded-lg border border-purple-500/20 hover:border-purple-400/40 transition-all group"
              disabled={isLoading}
            >
              <div className="text-left">
                <div className="font-medium text-sm">Administrateur</div>
                <div className="text-muted-foreground text-xs">admin@demo.mg</div>
              </div>
              <Badge variant="destructive" className="bg-red-500/20 text-red-400 border-red-500/30">
                Admin
              </Badge>
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
