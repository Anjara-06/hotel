"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Lock, User, Building, Phone, Eye, EyeOff } from "lucide-react"

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [accountType, setAccountType] = useState<"public" | "hotelier">("public")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    hotelName: "",
    nif: "",
    acceptTerms: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Registration attempt:", { ...formData, accountType })
  }

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center font-serif">Créer un compte</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="flex space-x-2">
            <Button
              type="button"
              variant={accountType === "public" ? "default" : "outline"}
              onClick={() => setAccountType("public")}
              className={accountType === "public" ? "bg-amber-600 hover:bg-amber-700" : "bg-transparent"}
            >
              <User className="h-4 w-4 mr-2" />
              Utilisateur
            </Button>
            <Button
              type="button"
              variant={accountType === "hotelier" ? "default" : "outline"}
              onClick={() => setAccountType("hotelier")}
              className={accountType === "hotelier" ? "bg-amber-600 hover:bg-amber-700" : "bg-transparent"}
            >
              <Building className="h-4 w-4 mr-2" />
              Hôtelier
            </Button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
              <Input
                placeholder="Prénom"
                value={formData.firstName}
                onChange={(e) => updateFormData("firstName", e.target.value)}
                className="pl-10"
                required
              />
            </div>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
              <Input
                placeholder="Nom"
                value={formData.lastName}
                onChange={(e) => updateFormData("lastName", e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
            <Input
              type="email"
              placeholder="Adresse email"
              value={formData.email}
              onChange={(e) => updateFormData("email", e.target.value)}
              className="pl-10"
              required
            />
          </div>

          <div className="relative">
            <Phone className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
            <Input
              type="tel"
              placeholder="Téléphone (+261...)"
              value={formData.phone}
              onChange={(e) => updateFormData("phone", e.target.value)}
              className="pl-10"
              required
            />
          </div>

          {accountType === "hotelier" && (
            <>
              <div className="relative">
                <Building className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                <Input
                  placeholder="Nom de l'établissement"
                  value={formData.hotelName}
                  onChange={(e) => updateFormData("hotelName", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              <div className="relative">
                <Input
                  placeholder="NIF/STAT (numéro d'identification fiscale)"
                  value={formData.nif}
                  onChange={(e) => updateFormData("nif", e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              value={formData.password}
              onChange={(e) => updateFormData("password", e.target.value)}
              className="pl-10 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-stone-400 hover:text-stone-600"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={formData.acceptTerms}
              onCheckedChange={(checked) => updateFormData("acceptTerms", checked as boolean)}
            />
            <label htmlFor="terms" className="text-sm text-stone-600">
              J'accepte les{" "}
              <a href="#" className="text-amber-600 hover:text-amber-500">
                conditions d'utilisation
              </a>{" "}
              et la{" "}
              <a href="#" className="text-amber-600 hover:text-amber-500">
                politique de confidentialité
              </a>
            </label>
          </div>

          <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700" disabled={!formData.acceptTerms}>
            Créer mon compte
          </Button>

          {accountType === "hotelier" && (
            <div className="text-xs text-stone-600 bg-amber-50 p-3 rounded">
              <strong>Note :</strong> Les comptes hôteliers nécessitent une vérification KYC. Vous recevrez un email
              avec les documents à fournir après inscription.
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
