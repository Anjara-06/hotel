import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import { LanguageProvider } from "@/contexts/language-context"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Discover Hotels in Antananarivo - Hoteliko", // Updated title to use Hoteliko brand name
  description:
    "Find your perfect stay in Antananarivo, Madagascar. Fast, simple, and transparent hotel booking with curated accommodations.",
  generator: "v0.dev",
  keywords: ["hotels", "Antananarivo", "Madagascar", "booking", "accommodation", "travel"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
      <body className="min-h-screen bg-white text-slate-700">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
