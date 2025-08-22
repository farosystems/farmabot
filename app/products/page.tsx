"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Search, Filter, Star, ChevronLeft, ChevronRight, Truck } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { AppBar } from "@/components/app-bar"
import { PharmacySelector } from "@/components/pharmacy-selector"
import { AIChat } from "@/components/ai-chat"

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("relevance")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedFormats, setSelectedFormats] = useState<string[]>([])
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState("all")
  const [showOffers, setShowOffers] = useState(false)
  const [freeShipping, setFreeShipping] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [cartItems, setCartItems] = useState(0)
  const [isPharmacySelectorOpen, setIsPharmacySelectorOpen] = useState(false)
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null)
  const [isAIChatOpen, setIsAIChatOpen] = useState(false)

  // Get URL parameters for filtering
  const searchParams = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "")
  const categoryParam = searchParams.get("category")
  const searchParam = searchParams.get("search")

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategories([categoryParam])
    }
    if (searchParam) {
      setSearchQuery(searchParam)
    }
  }, [categoryParam, searchParam])

  const productsPerPage = 12

  const allProducts = [
    {
      id: 1,
      name: "Ibuprofeno 600mg",
      brand: "Ibupirac",
      price: 2850,
      originalPrice: 3200,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop",
      rating: 4.5,
      reviews: 128,
      inStock: true,
      stock: 5,
      requiresPrescription: true,
      category: "Analgésicos",
      format: "Comprimidos",
      need: "Dolor",
      description: "Antiinflamatorio no esteroideo para dolor y fiebre",
      isOffer: true,
      isNew: false,
      isBestSeller: true,
      freeShipping: true,
    },
    {
      id: 2,
      name: "Protector Solar FPS 50",
      brand: "La Roche-Posay",
      price: 8900,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop",
      rating: 4.8,
      reviews: 89,
      inStock: true,
      stock: 12,
      requiresPrescription: false,
      category: "Cuidado Personal",
      format: "Crema",
      need: "Protección Solar",
      description: "Protección solar avanzada para piel sensible",
      isOffer: false,
      isNew: true,
      isBestSeller: false,
      freeShipping: false,
    },
    {
      id: 3,
      name: "Vitamina C 1000mg",
      brand: "Bagó",
      price: 3200,
      image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=200&h=200&fit=crop",
      rating: 4.3,
      reviews: 67,
      inStock: true,
      stock: 8,
      requiresPrescription: false,
      category: "Vitaminas",
      format: "Comprimidos",
      need: "Inmunidad",
      description: "Suplemento vitamínico para reforzar defensas",
      isOffer: false,
      isNew: false,
      isBestSeller: true,
      freeShipping: true,
    },
    {
      id: 4,
      name: "Omeprazol 20mg",
      brand: "Bayer",
      price: 4500,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop",
      rating: 4.6,
      reviews: 156,
      inStock: true,
      stock: 15,
      requiresPrescription: true,
      category: "Digestivos",
      format: "Cápsulas",
      need: "Acidez",
      description: "Inhibidor de la bomba de protones",
      isOffer: false,
      isNew: false,
      isBestSeller: false,
      freeShipping: true,
    },
    {
      id: 5,
      name: "Alcohol en Gel 70%",
      brand: "Farmacity",
      price: 890,
      originalPrice: 1200,
      image: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=200&h=200&fit=crop",
      rating: 4.2,
      reviews: 234,
      inStock: true,
      stock: 25,
      requiresPrescription: false,
      category: "Higiene",
      format: "Gel",
      need: "Desinfección",
      description: "Desinfectante de manos antibacterial",
      isOffer: true,
      isNew: false,
      isBestSeller: false,
      freeShipping: false,
    },
    {
      id: 6,
      name: "Termómetro Digital",
      brand: "Omron",
      price: 5600,
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=200&h=200&fit=crop",
      rating: 4.7,
      reviews: 92,
      inStock: false,
      stock: 0,
      requiresPrescription: false,
      category: "Equipos Médicos",
      format: "Digital",
      need: "Medición",
      description: "Termómetro digital de precisión",
      isOffer: false,
      isNew: true,
      isBestSeller: false,
      freeShipping: true,
    },
    // Más productos...
    {
      id: 7,
      name: "Paracetamol 500mg",
      brand: "Bayer",
      price: 1850,
      image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=200&h=200&fit=crop",
      rating: 4.6,
      reviews: 203,
      inStock: true,
      stock: 20,
      requiresPrescription: false,
      category: "Analgésicos",
      format: "Comprimidos",
      need: "Dolor",
      description: "Analgésico y antipirético",
      isOffer: false,
      isNew: false,
      isBestSeller: true,
      freeShipping: false,
    },
    {
      id: 8,
      name: "Crema Hidratante",
      brand: "Eucerin",
      price: 6500,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&h=200&fit=crop",
      rating: 4.4,
      reviews: 145,
      inStock: true,
      stock: 10,
      requiresPrescription: false,
      category: "Cuidado Personal",
      format: "Crema",
      need: "Hidratación",
      description: "Hidratación profunda por 24 horas",
      isOffer: false,
      isNew: false,
      isBestSeller: false,
      freeShipping: true,
    },
    {
      id: 9,
      name: "Shampoo Anticaída",
      brand: "Vichy",
      price: 7200,
      originalPrice: 8500,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop",
      rating: 4.1,
      reviews: 78,
      inStock: true,
      stock: 6,
      requiresPrescription: false,
      category: "Cuidado Personal",
      format: "Líquido",
      need: "Anticaída",
      description: "Fortalece el cabello y previene la caída",
      isOffer: true,
      isNew: false,
      isBestSeller: false,
      freeShipping: true,
    },
    {
      id: 10,
      name: "Loratadina 10mg",
      brand: "Bago",
      price: 2100,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop",
      rating: 4.5,
      reviews: 167,
      inStock: true,
      stock: 18,
      requiresPrescription: false,
      category: "Antialérgicos",
      format: "Comprimidos",
      need: "Alergia",
      description: "Antihistamínico para alergias",
      isOffer: false,
      isNew: false,
      isBestSeller: true,
      freeShipping: false,
    },
    {
      id: 11,
      name: "Pañales Bebé Talla M",
      brand: "Pampers",
      price: 4800,
      image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=200&h=200&fit=crop",
      rating: 4.7,
      reviews: 312,
      inStock: true,
      stock: 30,
      requiresPrescription: false,
      category: "Mamá y Bebé",
      format: "Pañales",
      need: "Cuidado Bebé",
      description: "Pañales ultra absorbentes",
      isOffer: false,
      isNew: false,
      isBestSeller: true,
      freeShipping: true,
    },
    {
      id: 12,
      name: "Vendas Elásticas",
      brand: "3M",
      price: 1200,
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=200&h=200&fit=crop",
      rating: 4.3,
      reviews: 89,
      inStock: true,
      stock: 22,
      requiresPrescription: false,
      category: "Primeros Auxilios",
      format: "Vendas",
      need: "Lesiones",
      description: "Vendas elásticas para lesiones",
      isOffer: false,
      isNew: false,
      isBestSeller: false,
      freeShipping: false,
    },
  ]

  const categories = [
    "Analgésicos",
    "Vitaminas",
    "Cuidado Personal",
    "Digestivos",
    "Higiene",
    "Equipos Médicos",
    "Antialérgicos",
    "Mamá y Bebé",
    "Primeros Auxilios",
  ]
  const brands = [
    "Ibupirac",
    "La Roche-Posay",
    "Bagó",
    "Bayer",
    "Farmacity",
    "Omron",
    "Eucerin",
    "Vichy",
    "Pampers",
    "3M",
  ]
  const formats = ["Comprimidos", "Crema", "Cápsulas", "Gel", "Digital", "Líquido", "Pañales", "Vendas"]
  const needs = [
    "Dolor",
    "Protección Solar",
    "Inmunidad",
    "Acidez",
    "Desinfección",
    "Medición",
    "Hidratación",
    "Anticaída",
    "Alergia",
    "Cuidado Bebé",
    "Lesiones",
  ]

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.need.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand)
    const matchesFormat = selectedFormats.length === 0 || selectedFormats.includes(product.format)
    const matchesNeed = selectedNeeds.length === 0 || selectedNeeds.includes(product.need)

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "low" && product.price < 3000) ||
      (priceRange === "medium" && product.price >= 3000 && product.price < 6000) ||
      (priceRange === "high" && product.price >= 6000)

    const matchesOffers = !showOffers || product.isOffer
    const matchesFreeShipping = !freeShipping || product.freeShipping

    return (
      matchesSearch &&
      matchesCategory &&
      matchesBrand &&
      matchesFormat &&
      matchesNeed &&
      matchesPrice &&
      matchesOffers &&
      matchesFreeShipping
    )
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage)
  const startIndex = (currentPage - 1) * productsPerPage
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + productsPerPage)

  const handleFilterChange = (filterType: string, value: string, checked: boolean) => {
    switch (filterType) {
      case "category":
        setSelectedCategories((prev) => (checked ? [...prev, value] : prev.filter((c) => c !== value)))
        break
      case "brand":
        setSelectedBrands((prev) => (checked ? [...prev, value] : prev.filter((b) => b !== value)))
        break
      case "format":
        setSelectedFormats((prev) => (checked ? [...prev, value] : prev.filter((f) => f !== value)))
        break
      case "need":
        setSelectedNeeds((prev) => (checked ? [...prev, value] : prev.filter((n) => n !== value)))
        break
    }
    setCurrentPage(1)
  }

  const addToCart = (productId: number) => {
    setCartItems((prev) => prev + 1)
  }

  const handlePharmacySelect = (pharmacy: any) => {
    setSelectedPharmacy(pharmacy)
    localStorage.setItem("farmabot_pharmacy", JSON.stringify(pharmacy))
  }

  useEffect(() => {
    const savedPharmacy = localStorage.getItem("farmabot_pharmacy")
    if (savedPharmacy) {
      setSelectedPharmacy(JSON.parse(savedPharmacy))
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* AppBar */}
      <AppBar
        cartItems={cartItems}
        onOpenAI={() => setIsAIChatOpen(true)}
        onOpenPharmacySelector={() => setIsPharmacySelectorOpen(true)}
        selectedPharmacy={selectedPharmacy}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-green-100 bg-white/80 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="text-green-800 flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filtros Inteligentes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Categories */}
                <div>
                  <h4 className="font-semibold text-green-800 mb-3 flex items-center">💊 Categorías</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={(checked) => handleFilterChange("category", category, checked as boolean)}
                        />
                        <Label htmlFor={category} className="text-sm text-green-700 cursor-pointer">
                          {category}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Brands */}
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">🏷️ Marcas</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {brands.map((brand) => (
                      <div key={brand} className="flex items-center space-x-2">
                        <Checkbox
                          id={brand}
                          checked={selectedBrands.includes(brand)}
                          onCheckedChange={(checked) => handleFilterChange("brand", brand, checked as boolean)}
                        />
                        <Label htmlFor={brand} className="text-sm text-green-700 cursor-pointer">
                          {brand}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Price Range */}
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">💰 Rango de Precio</h4>
                  <Select value={priceRange} onValueChange={setPriceRange}>
                    <SelectTrigger className="border-green-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los precios</SelectItem>
                      <SelectItem value="low">Hasta $3.000</SelectItem>
                      <SelectItem value="medium">$3.000 - $6.000</SelectItem>
                      <SelectItem value="high">Más de $6.000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                {/* Format */}
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">�� Formato</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {formats.map((format) => (
                      <div key={format} className="flex items-center space-x-2">
                        <Checkbox
                          id={format}
                          checked={selectedFormats.includes(format)}
                          onCheckedChange={(checked) => handleFilterChange("format", format, checked as boolean)}
                        />
                        <Label htmlFor={format} className="text-sm text-green-700 cursor-pointer">
                          {format}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Needs */}
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">🎯 Necesidad</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {needs.map((need) => (
                      <div key={need} className="flex items-center space-x-2">
                        <Checkbox
                          id={need}
                          checked={selectedNeeds.includes(need)}
                          onCheckedChange={(checked) => handleFilterChange("need", need, checked as boolean)}
                        />
                        <Label htmlFor={need} className="text-sm text-green-700 cursor-pointer">
                          {need}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Special Filters */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="offers" checked={showOffers} onCheckedChange={setShowOffers} />
                    <Label htmlFor="offers" className="text-sm text-green-700 cursor-pointer">
                      🏷️ Solo ofertas
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="freeShipping" checked={freeShipping} onCheckedChange={setFreeShipping} />
                    <Label htmlFor="freeShipping" className="text-sm text-green-700 cursor-pointer flex items-center">
                      <Truck className="w-4 h-4 mr-1" />
                      Envío gratis
                    </Label>
                  </div>
                </div>

                {/* Clear Filters */}
                <Button
                  variant="outline"
                  className="w-full border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                  onClick={() => {
                    setSelectedCategories([])
                    setSelectedBrands([])
                    setSelectedFormats([])
                    setSelectedNeeds([])
                    setPriceRange("all")
                    setShowOffers(false)
                    setFreeShipping(false)
                    setSearchQuery("")
                    setCurrentPage(1)
                  }}
                >
                  Limpiar Filtros
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Search and Sort */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Input
                  type="text"
                  placeholder="Buscar productos, marcas o síntomas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-green-200 focus:border-green-400 bg-white/80 backdrop-blur-sm"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-48 border-green-200 bg-white/80 backdrop-blur-sm">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevancia</SelectItem>
                  <SelectItem value="price-low">Precio: Menor a Mayor</SelectItem>
                  <SelectItem value="price-high">Precio: Mayor a Menor</SelectItem>
                  <SelectItem value="rating">Mejor Valorados</SelectItem>
                  <SelectItem value="name">Nombre A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-green-700">
                Mostrando {paginatedProducts.length} de {sortedProducts.length} productos (Página {currentPage} de{" "}
                {totalPages})
              </p>
            </div>

            {/* Products Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {paginatedProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-green-100 bg-white/80 backdrop-blur-sm"
                >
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
                        {product.isOffer && (
                          <Badge className="bg-red-500 text-white text-xs animate-pulse">¡OFERTA!</Badge>
                        )}
                        {product.isNew && <Badge className="bg-blue-500 text-white text-xs">NUEVO</Badge>}
                        {product.isBestSeller && (
                          <Badge className="bg-yellow-500 text-white text-xs">MÁS VENDIDO</Badge>
                        )}
                        {product.requiresPrescription && (
                          <Badge className="bg-orange-500 text-white text-xs">Receta</Badge>
                        )}
                      </div>
                      {product.freeShipping && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-green-500 text-white text-xs flex items-center">
                            <Truck className="w-3 h-3 mr-1" />
                            Envío Gratis
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-2">
                      <Badge variant="outline" className="text-xs text-green-600 border-green-200">
                        {product.category}
                      </Badge>
                    </div>

                    <CardTitle className="text-green-800 mb-1 text-lg">{product.name}</CardTitle>
                    <CardDescription className="text-green-600 mb-2">{product.brand}</CardDescription>
                    <p className="text-sm text-green-700 mb-3">{product.description}</p>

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
                        <span className="text-sm text-green-600 ml-2">
                          ({product.rating}) · {product.reviews} reseñas
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex flex-col">
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ${product.originalPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="text-2xl font-bold text-green-700">${product.price.toLocaleString()}</span>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant={product.inStock ? "default" : "secondary"}
                          className="bg-green-100 text-green-800 mb-1"
                        >
                          {product.inStock ? "En Stock" : "Sin Stock"}
                        </Badge>
                        {product.inStock && product.stock <= 10 && (
                          <p className="text-xs text-orange-600">¡Quedan {product.stock} unidades!</p>
                        )}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        onClick={() => addToCart(product.id)}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
                        disabled={!product.inStock}
                      >
                        {product.inStock ? "Agregar" : "Sin Stock"}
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

                    {product.freeShipping && (
                      <p className="text-xs text-green-600 mt-2 text-center">📦 Envío gratis superando los $15.000</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Anterior
                </Button>

                <div className="flex space-x-1">
                  {[...Array(totalPages)].map((_, index) => {
                    const page = index + 1
                    if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
                      return (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className={
                            currentPage === page
                              ? "bg-green-500 text-white"
                              : "border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                          }
                        >
                          {page}
                        </Button>
                      )
                    } else if (page === currentPage - 2 || page === currentPage + 2) {
                      return (
                        <span key={page} className="px-2 text-green-600">
                          ...
                        </span>
                      )
                    }
                    return null
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}

            {/* No Results */}
            {sortedProducts.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold text-green-800 mb-2">No se encontraron productos</h3>
                <p className="text-green-600 mb-4">Intenta ajustar tus filtros o buscar con otros términos</p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategories([])
                    setSelectedBrands([])
                    setSelectedFormats([])
                    setSelectedNeeds([])
                    setPriceRange("all")
                    setShowOffers(false)
                    setFreeShipping(false)
                    setCurrentPage(1)
                  }}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                >
                  Limpiar Búsqueda
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Modals */}
      <PharmacySelector
        isOpen={isPharmacySelectorOpen}
        onClose={() => setIsPharmacySelectorOpen(false)}
        onSelect={handlePharmacySelect}
        selectedPharmacy={selectedPharmacy}
      />

      <AIChat isOpen={isAIChatOpen} onClose={() => setIsAIChatOpen(false)} />
    </div>
  )
}
