"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ShoppingCart, User, MessageCircle, MapPin, Menu, X, Heart, Star, Home } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface AppBarProps {
  cartItems?: number
  onOpenAI?: () => void
  onOpenPharmacySelector?: () => void
  selectedPharmacy?: any
}

export function AppBar({ cartItems = 0, onOpenAI, onOpenPharmacySelector, selectedPharmacy }: AppBarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(cartItems)
  const router = useRouter()

  // Escuchar cambios en el carrito
  useEffect(() => {
    const handleCartUpdate = (event: any) => {
      if (event.detail?.cartCount !== undefined) {
        setCartCount(event.detail.cartCount)
      } else {
        // Fallback: contar items del localStorage
        const savedCart = localStorage.getItem("farmabot_cart")
        if (savedCart) {
          const cart = JSON.parse(savedCart)
          const totalItems = cart.reduce((total: number, item: any) => total + item.quantity, 0)
          setCartCount(totalItems)
        }
      }
    }

    window.addEventListener("cartUpdated", handleCartUpdate)

    // Inicializar contador del carrito al cargar
    const savedCart = localStorage.getItem("farmabot_cart")
    if (savedCart) {
      const cart = JSON.parse(savedCart)
      const totalItems = cart.reduce((total: number, item: any) => total + item.quantity, 0)
      setCartCount(totalItems)
    }

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate)
    }
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const navigationItems = [
    { href: "/", label: "Inicio", icon: Home },
    { href: "/products", label: "Productos", icon: Search },
    { href: "/featured", label: "Destacados", icon: Star },
    { href: "/recommendations", label: "Para Ti", icon: Heart },
  ]

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 -ml-8 mr-8">
              <img src="/logo.svg" alt="FarmaBot" className="w-12 h-12" />
              <span className="font-bold text-2xl text-green-800">FarmaBot</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearch} className="relative w-full">
                <Input
                  type="text"
                  placeholder="Buscar medicamentos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 w-full border-green-200 focus:border-green-400 text-base"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </form>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Pharmacy Selector */}
              <Button
                variant="ghost"
                size="sm"
                onClick={onOpenPharmacySelector}
                className="hidden md:flex items-center space-x-2 text-green-700 hover:text-green-800 py-2 px-4"
              >
                <MapPin className="w-5 h-5" />
                <span className="text-sm">{selectedPharmacy ? selectedPharmacy.name : "Farmacia"}</span>
              </Button>

              {/* AI Chat */}
              <Link href="/chat">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden md:flex items-center space-x-2 text-green-600 hover:text-green-700 hover:bg-green-50 py-2 px-4"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm">Consultar IA</span>
                </Button>
              </Link>

              {/* Cart */}
              <Link href="/cart">
                <Button variant="ghost" size="sm" className="relative py-2 px-4">
                  <ShoppingCart className="w-6 h-6 text-green-600" />
                  {cartCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center p-0">
                      {cartCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* Profile */}
              <Link href="/profile">
                <Button variant="ghost" size="sm">
                  <User className="w-5 h-5 text-gray-600" />
                </Button>
              </Link>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-3">
            <form onSubmit={handleSearch} className="relative">
              <Input
                type="text"
                placeholder="Buscar medicamentos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border-green-200 focus:border-green-400"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </form>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="container mx-auto px-4 py-4">
              <nav className="space-y-3">
                {navigationItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center space-x-3 text-gray-700 hover:text-green-600 py-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}

                <div className="border-t pt-3 space-y-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      onOpenPharmacySelector?.()
                      setIsMobileMenuOpen(false)
                    }}
                    className="flex items-center space-x-3 text-green-700 hover:text-green-800 w-full justify-start"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>{selectedPharmacy ? selectedPharmacy.name : "Seleccionar Farmacia"}</span>
                  </Button>

                  <Link
                    href="/chat"
                    className="flex items-center space-x-3 text-blue-600 hover:text-blue-700 py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Consultar IA</span>
                  </Link>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
