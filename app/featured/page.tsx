"use client"

import { useState, useEffect } from "react"
import { AppBar } from "@/components/app-bar"
import { PharmacySelector } from "@/components/pharmacy-selector"
import { AIChat } from "@/components/ai-chat"
import { OfferToastManager } from "@/components/offer-toast-manager"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ShoppingCart, Heart, Flame, TrendingUp, Award, Clock, MessageCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Productos destacados con diferentes categorías
const featuredProducts = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    brand: "Genfar",
    price: 8500,
    originalPrice: 12000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.8,
    reviews: 245,
    category: "Analgésicos",
    badge: "Más Vendido",
    badgeColor: "bg-red-500",
    discount: 29,
    inStock: true,
    fastDelivery: true,
  },
  {
    id: 2,
    name: "Vitamina C 1000mg",
    brand: "Nature's Bounty",
    price: 25000,
    originalPrice: 32000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.9,
    reviews: 189,
    category: "Vitaminas",
    badge: "Recomendado",
    badgeColor: "bg-green-500",
    discount: 22,
    inStock: true,
    fastDelivery: true,
  },
  {
    id: 3,
    name: "Ibuprofeno 400mg",
    brand: "MK",
    price: 15000,
    originalPrice: 18000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.7,
    reviews: 156,
    category: "Antiinflamatorios",
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    discount: 17,
    inStock: true,
    fastDelivery: false,
  },
  {
    id: 4,
    name: "Protector Solar FPS 60",
    brand: "La Roche Posay",
    price: 45000,
    originalPrice: 55000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.9,
    reviews: 298,
    category: "Cuidado Personal",
    badge: "Premium",
    badgeColor: "bg-purple-500",
    discount: 18,
    inStock: true,
    fastDelivery: true,
  },
  {
    id: 5,
    name: "Omeprazol 20mg",
    brand: "Tecnoquímicas",
    price: 12000,
    originalPrice: 16000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.6,
    reviews: 134,
    category: "Digestivos",
    badge: "Más Vendido",
    badgeColor: "bg-red-500",
    discount: 25,
    inStock: true,
    fastDelivery: true,
  },
  {
    id: 6,
    name: "Multivitamínico Centrum",
    brand: "Centrum",
    price: 35000,
    originalPrice: 42000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.8,
    reviews: 267,
    category: "Vitaminas",
    badge: "Recomendado",
    badgeColor: "bg-green-500",
    discount: 17,
    inStock: true,
    fastDelivery: true,
  },
  {
    id: 7,
    name: "Crema Hidratante Nivea",
    brand: "Nivea",
    price: 18000,
    originalPrice: 22000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.5,
    reviews: 189,
    category: "Cuidado Personal",
    badge: "Oferta",
    badgeColor: "bg-orange-500",
    discount: 18,
    inStock: true,
    fastDelivery: false,
  },
  {
    id: 8,
    name: "Acetaminofén Infantil",
    brand: "MK",
    price: 14000,
    originalPrice: 17000,
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.9,
    reviews: 345,
    category: "Infantil",
    badge: "Más Vendido",
    badgeColor: "bg-red-500",
    discount: 18,
    inStock: true,
    fastDelivery: true,
  },
]

const categories = [
  { name: "Todos", icon: "🏆", count: featuredProducts.length },
  { name: "Más Vendidos", icon: "🔥", count: 3 },
  { name: "Ofertas", icon: "💰", count: 2 },
  { name: "Recomendados", icon: "⭐", count: 2 },
  { name: "Premium", icon: "👑", count: 1 },
]

export default function FeaturedPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [cartItems, setCartItems] = useState(0)
  const [isPharmacySelectorOpen, setIsPharmacySelectorOpen] = useState(false)
  const [isAIChatOpen, setIsAIChatOpen] = useState(false)
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null)
  const [favorites, setFavorites] = useState<number[]>([])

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
  }, [])

  const filteredProducts = featuredProducts.filter((product) => {
    if (selectedCategory === "Todos") return true
    if (selectedCategory === "Más Vendidos") return product.badge === "Más Vendido"
    if (selectedCategory === "Ofertas") return product.badge === "Oferta"
    if (selectedCategory === "Recomendados") return product.badge === "Recomendado"
    if (selectedCategory === "Premium") return product.badge === "Premium"
    return true
  })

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
      ? favorites.filter((id) => id !== productId)
      : [...favorites, productId]

    setFavorites(newFavorites)
    localStorage.setItem("farmabot_favorites", JSON.stringify(newFavorites))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <AppBar
        cartItems={cartItems}
        onOpenAI={() => setIsAIChatOpen(true)}
        onOpenPharmacySelector={() => setIsPharmacySelectorOpen(true)}
        selectedPharmacy={selectedPharmacy}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Award className="w-8 h-8 text-yellow-500 mr-2" />
            <h1 className="text-4xl font-bold text-green-800">Productos Destacados</h1>
          </div>
          <p className="text-lg text-green-600 max-w-2xl mx-auto">
            Los mejores productos seleccionados especialmente para ti. Calidad garantizada y precios increíbles.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-green-100">
            <TrendingUp className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-800">500+</div>
            <div className="text-sm text-green-600">Productos</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-green-100">
            <Star className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-800">4.8</div>
            <div className="text-sm text-green-600">Calificación</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-green-100">
            <Flame className="w-6 h-6 text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-800">25%</div>
            <div className="text-sm text-green-600">Descuento</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-green-100">
            <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-800">1-3h</div>
            <div className="text-sm text-green-600">Entrega</div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category.name}
                variant={selectedCategory === category.name ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.name)}
                className={`${
                  selectedCategory === category.name
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "border-green-200 text-green-700 hover:bg-green-50"
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
                <Badge variant="secondary" className="ml-2 bg-green-100 text-green-800">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-xl transition-all duration-300 border-green-100 hover:border-green-200 bg-white/80 backdrop-blur-sm"
            >
              <CardContent className="p-0">
                <div className="relative">
                  <Link href={`/products/${product.id}`}>
                    <div className="aspect-square relative overflow-hidden rounded-t-lg bg-gradient-to-br from-green-50 to-emerald-50">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.discount > 0 && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                          -{product.discount}%
                        </div>
                      )}
                      <Badge className={`absolute top-2 right-2 ${product.badgeColor} text-white text-xs`}>
                        {product.badge}
                      </Badge>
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
                    className="absolute top-2 right-12 bg-white/80 hover:bg-white text-red-500 hover:text-red-600 rounded-full w-8 h-8 p-0"
                  >
                    <Heart className={`w-4 h-4 ${favorites.includes(product.id) ? "fill-current" : ""}`} />
                  </Button>
                </div>

                <div className="p-4">
                  <div className="mb-2">
                    <Badge variant="outline" className="text-xs text-green-600 border-green-200">
                      {product.category}
                    </Badge>
                  </div>

                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold text-green-800 mb-1 group-hover:text-green-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="text-sm text-green-600 mb-2">{product.brand}</p>

                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-green-600 ml-1">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-green-800">${product.price.toLocaleString()}</span>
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
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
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

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">¿No encuentras lo que buscas?</h2>
            <p className="text-green-100 mb-6">
              Explora nuestra colección completa de productos o consulta con nuestro asistente IA
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button variant="secondary" className="bg-white text-green-700 hover:bg-green-50">
                  Ver Todos los Productos
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => setIsAIChatOpen(true)}
                className="border-white text-white hover:bg-white/10"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Consultar IA
              </Button>
            </div>
          </div>
        </div>
      </div>

      <PharmacySelector
        isOpen={isPharmacySelectorOpen}
        onClose={() => setIsPharmacySelectorOpen(false)}
        onSelect={setSelectedPharmacy}
      />

      <AIChat isOpen={isAIChatOpen} onClose={() => setIsAIChatOpen(false)} selectedPharmacy={selectedPharmacy} />

      <OfferToastManager />
    </div>
  )
}
