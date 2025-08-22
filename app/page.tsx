"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Search, Star, Clock, Truck, Store, Shield, CreditCard, Lock, Bot } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { TypewriterText } from "@/components/typewriter-text"
import { OffersCarousel } from "@/components/offers-carousel"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AppBar } from "@/components/app-bar"
import { PharmacySelector } from "@/components/pharmacy-selector"
import { AIChat } from "@/components/ai-chat"
import { CookieBanner } from "@/components/cookie-banner"
import { OfferToastManager } from "@/components/offer-toast-manager"

// Función para formatear números de manera consistente entre servidor y cliente
const formatPrice = (price: number): string => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export default function HomePage() {
  const [isListening, setIsListening] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [cartItems, setCartItems] = useState(0)
  const [isPharmacySelectorOpen, setIsPharmacySelectorOpen] = useState(false)
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null)
  const [isAIChatOpen, setIsAIChatOpen] = useState(false)
  const [isAIChatMinimized, setIsAIChatMinimized] = useState(false)

  const productSuggestions = [
    "Ibuprofeno 600mg",
    "Paracetamol 500mg",
    "Protector solar factor 50",
    "Vitamina C",
    "Alcohol en gel",
    "Termómetro digital",
    "Dolor de cabeza",
    "Dolor de garganta",
    "Gripe y resfriado",
    "Digestión",
    "Alergia",
  ]

  const featuredProducts = [
    {
      id: 1,
      name: "Ibuprofeno 600mg",
      brand: "Ibupirac",
      price: 2850,
      originalPrice: 3200,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop",
      rating: 4.5,
      inStock: true,
      requiresPrescription: true,
      isOffer: true,
      isNew: false,
      isBestSeller: true,
    },
    {
      id: 2,
      name: "Protector Solar FPS 50",
      brand: "La Roche-Posay",
      price: 8900,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop",
      rating: 4.8,
      inStock: true,
      requiresPrescription: false,
      isOffer: false,
      isNew: true,
      isBestSeller: false,
    },
    {
      id: 3,
      name: "Vitamina C 1000mg",
      brand: "Bagó",
      price: 3200,
      image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=200&h=200&fit=crop",
      rating: 4.3,
      inStock: true,
      requiresPrescription: false,
      isOffer: false,
      isNew: false,
      isBestSeller: true,
    },
  ]

  const bestSellers = [
    {
      id: 4,
      name: "Paracetamol 500mg",
      brand: "Bayer",
      price: 1850,
      image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=200&h=200&fit=crop",
      rating: 4.6,
    },
    {
      id: 5,
      name: "Alcohol en Gel 70%",
      brand: "Farmacity",
      price: 890,
      image: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=200&h=200&fit=crop",
      rating: 4.2,
    },
    {
      id: 6,
      name: "Omeprazol 20mg",
      brand: "Bayer",
      price: 4500,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop",
      rating: 4.7,
    },
  ]

  useEffect(() => {
    // Check if pharmacy was previously selected
    const savedPharmacy = localStorage.getItem("farmabot_pharmacy")
    if (savedPharmacy) {
      setSelectedPharmacy(JSON.parse(savedPharmacy))
    } else {
      // Show pharmacy selector on first visit
      setTimeout(() => setIsPharmacySelectorOpen(true), 2000)
    }
  }, [])

  const handleVoiceSearch = () => {
    setIsListening(!isListening)
    if (!isListening) {
      setTimeout(() => {
        setSearchQuery("Ibuprofeno 600 miligramos")
        setIsListening(false)
      }, 3000)
    }
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (value.length > 2) {
      const filtered = productSuggestions.filter((product) => product.toLowerCase().includes(value.toLowerCase()))
      setSuggestions(filtered.slice(0, 5))
    } else {
      setSuggestions([])
    }
  }

  const handleSearch = (query: string) => {
    if (query.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(query)}`
    }
  }

  const addToCart = (productId: number) => {
    setCartItems((prev) => prev + 1)
  }

  const handlePharmacySelect = (pharmacy: any) => {
    setSelectedPharmacy(pharmacy)
    localStorage.setItem("farmabot_pharmacy", JSON.stringify(pharmacy))
  }

  const startAIShopping = () => {
    setIsAIChatOpen(true)
    setIsAIChatMinimized(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Trust Bar */}
      <div className="bg-green-800 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-8 text-xs">
            <div className="flex items-center space-x-1">
              <Shield className="w-3 h-3" />
              <span>Compra Segura</span>
            </div>
            <div className="flex items-center space-x-1">
              <Shield className="w-3 h-3" />
              <span>Autorizado ANMAT</span>
            </div>
            <div className="flex items-center space-x-1">
              <Lock className="w-3 h-3" />
              <span>Datos Protegidos</span>
            </div>
            <div className="flex items-center space-x-1">
              <CreditCard className="w-3 h-3" />
              <span>Múltiples Pagos</span>
            </div>
          </div>
        </div>
      </div>

      {/* AppBar */}
      <AppBar
        cartItems={cartItems}
        onOpenAI={() => setIsAIChatOpen(true)}
        onOpenPharmacySelector={() => setIsPharmacySelectorOpen(true)}
        selectedPharmacy={selectedPharmacy}
      />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="text-center lg:text-left">
              <TypewriterText
                text="¡Hola! ¿En qué te puedo ayudar hoy?"
                className="text-4xl md:text-6xl font-bold text-green-800 mb-4"
              />
              <ScrollReveal delay={800}>
                <p className="text-xl text-green-700 font-semibold mb-2">
                  Tu farmacia de confianza, ahora en casa
                </p>
              </ScrollReveal>
              <ScrollReveal delay={1000}>
                <p className="text-lg text-green-600 mb-8">
                  Busca medicamentos por voz o texto. Tu farmacia inteligente está aquí para ayudarte.
                </p>
              </ScrollReveal>

              {/* Search Interface */}
              <ScrollReveal delay={1500}>
                <div className="max-w-2xl mx-auto lg:mx-0 relative mb-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex-1 relative">
                      <Input
                        type="text"
                        placeholder="Busca por producto, marca o síntoma..."
                        value={searchQuery}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSearch(searchQuery)}
                        className="pl-12 pr-4 py-6 text-lg border-2 border-green-200 focus:border-green-400 rounded-2xl bg-white/80 backdrop-blur-sm"
                      />
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                    </div>

                    <Button
                      onClick={handleVoiceSearch}
                      size="lg"
                      className={`px-6 py-6 rounded-2xl transition-all duration-300 ${
                        isListening
                          ? "bg-red-500 hover:bg-red-600 animate-pulse"
                          : "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                      }`}
                    >
                      {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                    </Button>
                  </div>

                  {/* Voice Listening Indicator */}
                  {isListening && (
                    <div className="mb-4 p-4 bg-green-100 rounded-xl border border-green-200 animate-pulse">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                        <span className="text-green-700 ml-2">Escuchando...</span>
                      </div>
                    </div>
                  )}

                  {/* Search Suggestions */}
                  {suggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-lg border border-green-100 mt-2 z-10">
                      {suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setSearchQuery(suggestion)
                            setSuggestions([])
                            handleSearch(suggestion)
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-green-50 first:rounded-t-xl last:rounded-b-xl transition-colors"
                        >
                          <div className="flex items-center">
                            <Search className="w-4 h-4 text-green-500 mr-3" />
                            <span className="text-green-800">{suggestion}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* AI Shopping Button */}
                <Link href="/chat">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    <Bot className="w-6 h-6 mr-2" />
                    Comprar con IA
                  </Button>
                </Link>
              </ScrollReveal>
            </div>
          </ScrollReveal>

          {/* Hero Image */}
          <ScrollReveal delay={500}>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600&h=400&fit=crop"
                alt="Familia feliz usando FarmaBot"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent rounded-2xl"></div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Offers Carousel */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-8">
          <OffersCarousel />
        </section>
      </ScrollReveal>

      {/* Quick Categories */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-8">
          <h3 className="text-2xl font-bold text-green-800 mb-8 text-center">Categorías</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: "Medicamentos", icon: "💊", color: "bg-blue-100 text-blue-800", category: "Analgésicos" },
              {
                name: "Cuidado Personal",
                icon: "👤",
                color: "bg-pink-100 text-pink-800",
                category: "Cuidado Personal",
              },
              { name: "Mamá y Bebé", icon: "👶", color: "bg-yellow-100 text-yellow-800", category: "Mamá y Bebé" },
              {
                name: "Productos Naturales",
                icon: "🌿",
                color: "bg-green-100 text-green-800",
                category: "Vitaminas",
              },
              {
                name: "Primeros Auxilios",
                icon: "🩹",
                color: "bg-red-100 text-red-800",
                category: "Primeros Auxilios",
              },
            ].map((category, index) => (
              <Link key={category.name} href={`/products?category=${encodeURIComponent(category.category)}`}>
                <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-green-100 bg-white/80 backdrop-blur-sm cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div
                      className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 text-2xl`}
                    >
                      {category.icon}
                    </div>
                    <h4 className="font-semibold text-green-800">{category.name}</h4>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Featured Products */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-12">
          <h3 className="text-2xl font-bold text-green-800 mb-8 text-center">Productos Destacados</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 200}>
                <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-green-100 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="pb-4">
                    <div className="relative">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={200}
                        height={200}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <div className="absolute top-2 right-2 flex flex-col gap-1">
                        {product.isOffer && <Badge className="bg-red-500 text-white text-xs">¡OFERTA!</Badge>}
                        {product.isNew && <Badge className="bg-blue-500 text-white text-xs">NUEVO</Badge>}
                        {product.isBestSeller && (
                          <Badge className="bg-yellow-500 text-white text-xs">MÁS VENDIDO</Badge>
                        )}
                        {product.requiresPrescription && (
                          <Badge className="bg-orange-500 text-white text-xs">Receta</Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="text-green-800 mb-2">{product.name}</CardTitle>
                    <CardDescription className="text-green-600 mb-3">{product.brand}</CardDescription>

                    <div className="flex items-center mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="text-sm text-green-600 ml-2">({product.rating})</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex flex-col">
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ${formatPrice(product.originalPrice)}
                          </span>
                        )}
                        <span className="text-2xl font-bold text-green-700">${formatPrice(product.price)}</span>
                      </div>
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        En Stock
                      </Badge>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        onClick={() => addToCart(product.id)}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
                      >
                        Agregar
                      </Button>
                      <Link href={`/products/${product.id}`}>
                        <Button
                          variant="outline"
                          className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                        >
                          Ver
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Best Sellers */}
      <ScrollReveal>
        <section className="bg-white/60 backdrop-blur-sm py-12">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-green-800 mb-8 text-center">Los Más Vendidos</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {bestSellers.map((product, index) => (
                <ScrollReveal key={product.id} delay={index * 150}>
                  <Card className="text-center border-green-100 hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm">
                    <CardContent className="pt-6">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={120}
                        height={120}
                        className="w-24 h-24 object-cover rounded-lg mx-auto mb-4"
                      />
                      <h4 className="text-lg font-semibold text-green-800 mb-2">{product.name}</h4>
                      <p className="text-green-600 mb-2">{product.brand}</p>
                      <div className="flex items-center justify-center mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="text-sm text-green-600 ml-2">({product.rating})</span>
                      </div>
                      <p className="text-xl font-bold text-green-700 mb-4">${formatPrice(product.price)}</p>
                      <Button
                        onClick={() => addToCart(product.id)}
                        size="sm"
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                      >
                        Agregar al Carrito
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Services Section */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-12">
          <h3 className="text-2xl font-bold text-green-800 mb-8 text-center">Nuestros Servicios</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Truck,
                title: "Entrega Rápida",
                description: "Recibe tus medicamentos en 1-3 horas o retira en la farmacia más cercana",
              },
              {
                icon: Store,
                title: "Red de Farmacias",
                description: "Más de 500 farmacias adheridas en todo el país",
              },
              {
                icon: Clock,
                title: "24/7 Disponible",
                description: "Servicio disponible las 24 horas, todos los días del año",
              },
            ].map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 200}>
                <Card className="text-center border-green-100 hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-green-800 mb-2">{service.title}</h4>
                    <p className="text-green-600">{service.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center relative">
                  <span className="text-white font-bold">F</span>
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-400 rounded-full"></div>
                </div>
                <span className="text-lg font-bold">FarmaBot</span>
              </div>
              <p className="text-green-200 text-sm">Tu farmacia inteligente con IA</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-sm text-green-200">
                <li>Medicamentos con receta</li>
                <li>Productos de venta libre</li>
                <li>Cuidado personal</li>
                <li>Consulta farmacéutica</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2 text-sm text-green-200">
                <li>Centro de ayuda</li>
                <li>Chat en vivo</li>
                <li>Términos y condiciones</li>
                <li>Política de privacidad</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm text-green-200">
                <li>0800-FARMABOT</li>
                <li>info@farmabot.com</li>
                <li>Lun-Dom 24hs</li>
              </ul>
            </div>
          </div>

          {/* Trust Seals */}
          <div className="border-t border-green-700 mt-8 pt-8">
            <div className="flex flex-wrap items-center justify-center space-x-8 mb-4">
              <div className="flex items-center space-x-2 text-sm">
                <Shield className="w-4 h-4" />
                <span>Compra Segura SSL</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Shield className="w-4 h-4" />
                <span>Farmacia Autorizada ANMAT</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Lock className="w-4 h-4" />
                <span>Datos Protegidos</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <CreditCard className="w-4 h-4" />
                <span>Visa • Mastercard • Mercado Pago</span>
              </div>
            </div>
            <div className="text-center text-sm text-green-200">
              <p>&copy; 2024 FarmaBot. Todos los derechos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals and Components */}
      <PharmacySelector
        isOpen={isPharmacySelectorOpen}
        onClose={() => setIsPharmacySelectorOpen(false)}
        onSelect={handlePharmacySelect}
        selectedPharmacy={selectedPharmacy}
      />

      <AIChat
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        isMinimized={isAIChatMinimized}
        onToggleMinimize={() => setIsAIChatMinimized(!isAIChatMinimized)}
      />

      <CookieBanner />

      {/* Offer Toast Manager */}
      <OfferToastManager />
    </div>
  )
}
