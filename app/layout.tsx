import type React from "react"
import type { Metadata } from "next"
import { Merriweather, Inter } from "next/font/google"
import "./globals.css"
import { StructuredData } from "@/components/structured-data"
import { generateSEO } from "@/lib/seo"

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = generateSEO({
  title: "Energy Consulting Services",
  description:
    "Empowering businesses with smarter energy solutions. Expert energy consulting, procurement, risk management, and renewable energy services.",
  keywords: [
    "energy consulting",
    "energy procurement",
    "renewable energy",
    "decarbonisation",
    "solar storage",
    "energy management",
    "sustainability consulting",
    "energy efficiency",
    "carbon reduction",
    "energy strategy",
  ],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${merriweather.variable} ${inter.variable}`}>
      <head>
        <StructuredData type="Organization" />
        <StructuredData type="WebSite" />
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.jpg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#00522C" />
        <meta name="msapplication-TileColor" content="#00522C" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
