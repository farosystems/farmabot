"use client"

import { useState, useEffect } from "react"
import { AppBar } from "@/components/app-bar"
import { PharmacySelector } from "@/components/pharmacy-selector"
import { AIChat } from "@/components/ai-chat"
import { OfferToastManager } from "@/components/offer-toast-manager"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ShoppingCart, Heart, User, Sparkles, Target, Clock, TrendingUp, Bot } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"

// Productos recomendados personalizados
const recommendedProducts = [
  {
    id: 9,
    name: "Complejo B + Magnesio",
    brand: "Pharmaton",
    price: 28000,
    originalPrice: 35000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.7,
    reviews: 156,
    category: "Vitaminas",
    reason: "Basado en tu historial de vitaminas",
    match: 95,
    inStock: true,
    fastDelivery: true,
    benefits: ["Energía", "Concentración", "Estrés"]
  },
  {
    id: 10,
    name: "Probióticos Digestivos",
    brand: "Culturelle",
    price: 42000,
    originalPrice: 48000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.8,
    reviews: 203,
    category: "Digestivos",
    reason: "Perfecto para tu salud digestiva",
    match: 92,
    inStock: true,
    fastDelivery: true,
    benefits: ["Digestión", "Inmunidad", "Bienestar"]
  },
  {
    id: 11,
    name: "Omega 3 Premium",
    brand: "Nordic Naturals",
    price: 55000,
    originalPrice: 65000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.9,
    reviews: 287,
    category: "Suplementos",
    reason: "Ideal para tu estilo de vida activo",
    match: 88,
    inStock: true,
    fastDelivery: false,
    benefits: ["Corazón", "Cerebro", "Articulaciones"]
  },
  {
    id: 12,
    name: "Colágeno Hidrolizado",
    brand: "Vital Proteins",
    price: 38000,
    originalPrice: 45000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.6,
    reviews: 189,
    category: "Belleza",
    reason: "Para tu rutina de cuidado personal",
    match: 85,
    inStock: true,
    fastDelivery: true,
    benefits: ["Piel", "Cabello", "Uñas"]
  },
  {
    id: 13,
    name: "Melatonina 3mg",
    brand: "Nature Made",
    price: 22000,
    originalPrice: 28000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.5,
    reviews: 145,
    category: "Sueño",
    reason: "Para mejorar tu descanso nocturno",
    match: 90,
    inStock: true,
    fastDelivery: true,
    benefits: ["Sueño", "Relajación", "Descanso"]
  },
  {
    id: 14,
    name: "Magnesio + Zinc",
    brand: "Solgar",
    price: 32000,
    originalPrice: 38000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.7,
    reviews: 167,
    category: "Minerales",
    reason: "Complementa tu rutina de ejercicio",
    match: 87,
    inStock: true,
    fastDelivery: false,
    benefits: ["Músculos", "Recuperación", "Energía"]
  },
  {
    id: 15,
    name: "Antioxidante Complex",
    brand: "Life Extension",
    price: 48000,
    originalPrice: 56000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.8,
    reviews: 234,
    category: "Antioxidantes",
    reason: "Protección celular personalizada",
    match: 93,
    inStock: true,
    fastDelivery: true,
    benefits: ["Antienvejecimiento", "Inmunidad", "Vitalidad"]
  },
  {
    id: 16,
    name: "Calcio + Vitamina D3",
    brand: "Citracal",
    price: 26000,
    originalPrice: 32000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.6,
    reviews: 178,
    category: "Huesos",
    reason: "Fortalece tus huesos naturalmente",
    match: 84,
    inStock: true,
    fastDelivery: true,
    benefits: ["Huesos", "Dientes", "Absorción"]
  }
]

const recommendationCategories = [
  { name: "Para Ti", icon: "🎯", description: "Basado en tu perfil" },
  { name: "Más Populares", icon: "🔥", description: "Lo que otros compran" },
  { name: "Nuevos", icon: "✨", description: "Recién llegados" },
  { name: "Ofertas", icon: "💰", description: "Precios especiales" }
]

export default function RecommendationsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Para Ti")
  const [cartItems, setCartItems] = useState(0)
  const [isPharmacySelectorOpen, setIsPharmacySelectorOpen] = useState(false)
  const [isAIChatOpen, setIsAIChatOpen] = useState(false)
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null)
  const [favorites, setFavorites] = useState<number[]>([])
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const savedCart = localStorage.getItem("farmabot_cart")
    if (savedCart) {
      const cart = JSON.parse(savedCart)
      setCartItems(cart.reduce((total: number, item: any) => total + item.quantity, 0))
    }

    const savedPharmacy = localStorage.getItem("farmabot_selected_pharmacy")
    if (savedPharmacy) {
      setSelectedPharmacy(JSON.parse(savedPharmacy))
    }

    const savedFavorites = localStorage.getItem("farmabot_favorites")
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }

    const savedUser = localStorage.getItem("farmabot_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const addToCart = (product: any) => {
    const savedCart = localStorage.getItem("farmabot_cart")
    const cart = savedCart ? JSON.parse(savedCart) : []
    
    const existingItem = cart.find((item: any) => item.id === product.id)
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({ ...product, quantity: 1 })
    }
    
    localStorage.setItem("farmabot_cart", JSON.stringify(cart))
    setCartItems(cart.reduce((total: number, item: any) => total + item.quantity, 0))
  }

  const toggleFavorite = (productId: number) => {
    const newFavorites = favorites.includes(productId)
      ? favorites.filter(id => id !== productId)
      : [...favorites, productId]
    
    setFavorites(newFavorites)
    localStorage.setItem("farmabot_favorites", JSON.stringify(newFavorites))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <AppBar
        cartItems={cartItems}
        onOpenAI={() => setIsAIChatOpen(true)}
        onOpenPharmacySelector={() => setIsPharmacySelectorOpen(true)}
        selectedPharmacy={selectedPharmacy}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Personalized Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Target className="w-8 h-8 text-purple-500 mr-2" />
            <h1 className="text-4xl font-bold text-purple-800">
              {user ? `Recomendado para ${user.name}` : "Recomendaciones Personalizadas"}
            </h1>
          </div>
          <p className="text-lg text-purple-600 max-w-2xl mx-auto">
            Productos seleccionados especialmente para ti basados en tu historial, preferencias y necesidades de salud.
          </p>
        </div>

        {/* User Profile Summary */}
        {user && (
          <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl p-6 mb-8 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Tu Perfil de Salud</h2>
                  <p className="text-purple-100">Basado en tus compras y preferencias</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">96%</div>
                <div className="text-sm text-purple-100">Precisión IA</div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-white/10 rounded-lg p-3 text-center">
                <div className="text-lg font-bold">15</div>
                <div className="text-xs text-purple-100">Compras</div>
              </div>
              <div className="bg-white/10 rounded-lg p-3 text-center">
                <div className="text-lg font-bold">Vitaminas</div>
                <div className="text-xs text-purple-100">Categoría Favorita</div>
              </div>
              <div className="bg-white/10 rounded-lg p-3 text-center">
                <div className="text-lg font-bold">4.8★</div>
                <div className="text-xs text-purple-100">Satisfacción</div>
              </div>
              <div className="bg-white/10 rounded-lg p-3 text-center">
                <div className="text-lg font-bold">$125K</div>
                <div className="text-xs text-purple-100">Ahorrado</div>
              </div>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommendationCategories.map((category) => (
              <Button
                key={category.name}
                variant={selectedCategory === category.name ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.name)}
                className={`h-auto p-4 flex flex-col items-center space-y-2 ${
                  selectedCategory === category.name
                    ? "bg-purple-500 hover:bg-purple-600 text-white"
                    : "border-purple-200 text-purple-700 hover:bg-purple-50"
                }`}
              >
                <span className="text-2xl">{category.icon}</span>
                <div className="text-center">
                  <div className="font-semibold">{category.name}</div>
                  <div className="text-xs opacity-70">{category.description}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-xl p-6 mb-8 border border-purple-100 shadow-sm">
          <div className="flex items-center mb-4">
            <Sparkles className="w-6 h-6 text-purple-500 mr-2" />
            <h3 className="text-lg font-semibold text-purple-800">Insights de IA</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-sm font-medium text-purple-800 mb-1">Tendencia Personal</div>
              <div className="text-xs text-purple-600">Prefieres suplementos naturales y vitaminas de alta calidad</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-sm font-medium text-blue-800 mb-1">Mejor Momento</div>
              <div className="text-xs text-blue-600">Compras más frecuentemente los martes por la tarde</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-sm font-medium text-green-800 mb-1">Ahorro Potencial</div>
              <div className="text-xs text-green-600">Puedes ahorrar 15% comprando en combo</div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recommendedProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border-purple-100 hover:border-purple-200 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-0">
                <div className="relative">
                  <Link href={`/products/${product.id}`}>
                    <div className="aspect-square relative overflow-hidden rounded-t-lg bg-gradient-to-br from-purple-50 to-blue-50">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center">
                        <Target className="w-3 h-3 mr-1" />
                        {product.match}%
                      </div>
                      {product.fastDelivery && (
                        <div className="absolute bottom-2 left-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          Rápido
                        </div>
                      )}
                    </div>
                  </Link>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white text-red-500 hover:text-red-600 rounded-full w-8 h-8 p-0"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favorites.includes(product.id) ? "fill-current" : ""
                      }`}
                    />
                  </Button>
                </div>

                <div className="p-4">
                  <div className="mb-2">
                    <Badge variant="outline" className="text-xs text-purple-600 border-purple-200">
                      {product.category}
                    </Badge>
                  </div>

                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold text-purple-800 mb-1 group-hover:text-purple-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="text-sm text-purple-600 mb-2">{product.brand}</p>

                  {/* Recommendation Reason */}
                  <div className="bg-purple-50 rounded-lg p-2 mb-3">
                    <div className="text-xs text-purple-700 font-medium flex items-center">
                      <Sparkles className="w-3 h-3 mr-1" />
                      {product.reason}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.benefits.map((benefit, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                        {benefit}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(product.rating)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-purple-600 ml-1">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-purple-800">
                          ${product.price.toLocaleString()}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-gray-500 line-through">
                            ${product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => addToCart(product)}
                    className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white"
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {product.inStock ? "Agregar al Carrito" : "Agotado"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Recommendation Engine */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl p-8 text-white">
            <div className="flex items-center justify-center mb-4">
              <Bot className="w-12 h-12 mr-4" />
              <div>
                <h2 className="text-2xl font-bold">¿Necesitas recomendaciones más específicas?</h2>
                <p className="text-purple-100">
                  Nuestro asistente IA puede ayudarte a encontrar exactamente lo que necesitas
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
              <Button
                variant="secondary"
                onClick={() => setIsAIChatOpen(true)}
                className="bg-white text-purple-700 hover:bg-purple-50"
              >
                <Bot className="w-4 h-4 mr-2" />
                Consultar IA Personalizada
              </Button>
              <Link href="/products">
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Explorar Catálogo Completo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <PharmacySelector
        isOpen={isPharmacySelectorOpen}
        onClose={() => setIsPharmacySelectorOpen(false)}
        onSelect={setSelectedPharmacy}
      />

      <AIChat
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        selectedPharmacy={selectedPharmacy}
      />

      <OfferToastManager />
    </div>
  )
}
