"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "@/components/icons"
import { siteConfig } from "@/lib/config"
import logoUrl from "@/public/Logo.svg"
import Image from "next/image"
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-xl border-b border-primary/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <Link href="/" className="flex items-center space-x-3 group">
            {/* <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <span className="text-primary font-bold text-2xl font-serif">S</span>
            </div> */}
            <div>
              <Image src={logoUrl} color="white" alt="Logo" height={148}></Image> 
            </div>
            {/* <div className="hidden sm:block">
              <span
                className={`font-serif text-2xl font-bold transition-colors duration-300 ${
                  isScrolled ? "text-primary" : "text-white"
                }`}
              >
                {siteConfig.name}
              </span>
            </div> */}
          </Link>

          <nav className="hidden lg:flex items-center space-x-10">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative font-medium text-lg transition-all duration-300 hover:scale-105 group ${
                  isScrolled ? "text-primary hover:text-secondary" : "text-white hover:text-secondary"
                }`}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button
              variant="secondary"
              size="lg"
              className="bg-secondary text-primary hover:bg-secondary/90 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-secondary hover:border-secondary/80"
            >
              Get Consultation
            </Button>
          </div>

          <button
            className={`lg:hidden p-2 rounded-lg transition-all duration-300 hover:bg-white/10 ${
              isScrolled ? "text-primary" : "text-white"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-white/20 bg-white/95 backdrop-blur-md rounded-b-2xl shadow-xl">
            <nav className="flex flex-col space-y-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-primary hover:text-secondary transition-colors duration-300 font-semibold text-lg px-4 py-2 rounded-lg hover:bg-primary/5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-4 pt-4">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-secondary text-primary hover:bg-secondary/90 font-semibold w-full rounded-full shadow-lg"
                >
                  Get Consultation
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
