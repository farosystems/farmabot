"use client"

import { useState, useEffect, use } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, Clock, MessageCircle, Plus, Minus, CheckCircle, Thermometer } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

import { AppBar } from "@/components/app-bar"
import { PharmacySelector } from "@/components/pharmacy-selector"
import { AIChat } from "@/components/ai-chat"

// Función para formatear números de manera consistente entre servidor y cliente
const formatPrice = (price: number): string => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

interface ProductPageProps {
  params: Promise<{
    id: string
  }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [cartItems, setCartItems] = useState(0)

  const [isPharmacySelectorOpen, setIsPharmacySelectorOpen] = useState(false)
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null)
  const [isAIChatOpen, setIsAIChatOpen] = useState(false)

  useEffect(() => {
    const savedPharmacy = localStorage.getItem("farmabot_pharmacy")
    if (savedPharmacy) {
      setSelectedPharmacy(JSON.parse(savedPharmacy))
    }
  }, [])

  const handlePharmacySelect = (pharmacy: any) => {
    setSelectedPharmacy(pharmacy)
    localStorage.setItem("farmabot_pharmacy", JSON.stringify(pharmacy))
  }

  // Función para obtener el producto basado en el ID
  const getProductById = (productId: string) => {
    const products = {
      "1": {
        id: 1,
        name: "Ibuprofeno 600mg",
        brand: "Ibupirac",
        price: 2850,
        originalPrice: 3200,
        images: [
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
          "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop",
          "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop",
        ],
        rating: 4.5,
        reviews: 128,
        inStock: true,
        stock: 5,
        requiresPrescription: true,
        category: "Analgésicos",
        format: "Comprimidos",
        description: "Antiinflamatorio no esteroideo para el alivio del dolor y la fiebre",
        benefits: [
          {
            icon: "CheckCircle",
            text: "Alivia rápidamente el dolor de cabeza"
          },
          {
            icon: "Shield",
            text: "Reduce la inflamación efectivamente"
          },
          {
            icon: "Thermometer",
            text: "Controla la fiebre en adultos"
          },
          {
            icon: "Clock",
            text: "Acción prolongada hasta 8 horas"
          },
        ],
        technicalInfo: {
          activeIngredient: "Ibuprofeno 600mg",
          presentation: "Comprimidos recubiertos",
          laboratory: "Laboratorio Ibupirac S.A.",
          registration: "ANMAT Disp. 1234/2023",
          indications: "Dolor leve a moderado, fiebre, inflamación",
          dosage: "1 comprimido cada 8 horas con alimentos",
          contraindications: "Hipersensibilidad al ibuprofeno, úlcera péptica activa",
        },
        isOffer: true,
        isNew: false,
        isBestSeller: true,
        freeShipping: true,
      },
      "2": {
        id: 2,
        name: "Paracetamol 500mg",
        brand: "Bayer",
        price: 1850,
        originalPrice: 2200,
        images: [
          "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop",
          "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop",
        ],
        rating: 4.6,
        reviews: 95,
        inStock: true,
        stock: 12,
        requiresPrescription: false,
        category: "Analgésicos",
        format: "Comprimidos",
        description: "Analgésico y antipirético para el alivio del dolor y la fiebre",
        benefits: [
          {
            icon: "CheckCircle",
            text: "Alivia el dolor de cabeza y muscular"
          },
          {
            icon: "Shield",
            text: "Reduce la fiebre efectivamente"
          },
          {
            icon: "Thermometer",
            text: "Seguro para el estómago"
          },
          {
            icon: "Clock",
            text: "Acción rápida en 30 minutos"
          },
        ],
        technicalInfo: {
          activeIngredient: "Paracetamol 500mg",
          presentation: "Comprimidos",
          laboratory: "Bayer S.A.",
          registration: "ANMAT Disp. 5678/2023",
          indications: "Dolor leve a moderado, fiebre",
          dosage: "1-2 comprimidos cada 4-6 horas",
          contraindications: "Hipersensibilidad al paracetamol, enfermedad hepática grave",
        },
        isOffer: false,
        isNew: false,
        isBestSeller: true,
        freeShipping: true,
      },
      "3": {
        id: 3,
        name: "Omeprazol 20mg",
        brand: "Bayer",
        price: 4500,
        originalPrice: 5200,
        images: [
          "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop",
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
        ],
        rating: 4.4,
        reviews: 78,
        inStock: true,
        stock: 8,
        requiresPrescription: true,
        category: "Protectores gástricos",
        format: "Cápsulas",
        description: "Protector gástrico para el tratamiento de úlceras y reflujo",
        benefits: [
          {
            icon: "CheckCircle",
            text: "Reduce la acidez estomacal"
          },
          {
            icon: "Shield",
            text: "Protege la mucosa gástrica"
          },
          {
            icon: "Thermometer",
            text: "Alivia el reflujo gastroesofágico"
          },
          {
            icon: "Clock",
            text: "Efecto prolongado de 24 horas"
          },
        ],
        technicalInfo: {
          activeIngredient: "Omeprazol 20mg",
          presentation: "Cápsulas gastrorresistentes",
          laboratory: "Bayer S.A.",
          registration: "ANMAT Disp. 9012/2023",
          indications: "Úlcera péptica, reflujo gastroesofágico, gastritis",
          dosage: "1 cápsula por día antes del desayuno",
          contraindications: "Hipersensibilidad al omeprazol, embarazo primer trimestre",
        },
        isOffer: true,
        isNew: false,
        isBestSeller: false,
        freeShipping: true,
      }
    }

    return products[productId as keyof typeof products] || products["1"]
  }

  // Obtener el producto basado en el ID
  const product = getProductById(id)

  const relatedProducts = [
    {
      id: 7,
      name: "Paracetamol 500mg",
      brand: "Bayer",
      price: 1850,
      image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=200&h=200&fit=crop",
      rating: 4.6,
    },
    {
      id: 4,
      name: "Omeprazol 20mg",
      brand: "Bayer",
      price: 4500,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop",
      rating: 4.6,
    },
    {
      id: 10,
      name: "Loratadina 10mg",
      brand: "Bago",
      price: 2100,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop",
      rating: 4.5,
    },
  ]

  const addToCart = () => {
    setCartItems((prev) => prev + quantity)
  }

  const askAI = () => {
    setIsAIChatOpen(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      {/* AppBar */}
      <AppBar
        cartItems={cartItems}
        onOpenAI={() => setIsAIChatOpen(true)}
        onOpenPharmacySelector={() => setIsPharmacySelectorOpen(true)}
        selectedPharmacy={selectedPharmacy}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative">
              <Image
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                width={500}
                height={500}
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                {product.isOffer && <Badge className="bg-red-500 text-white animate-pulse">¡OFERTA!</Badge>}
                {product.isNew && <Badge className="bg-blue-500 text-white">NUEVO</Badge>}
                {product.isBestSeller && <Badge className="bg-yellow-500 text-white">MÁS VENDIDO</Badge>}
              </div>
              <div className="absolute top-4 left-4">
                {product.freeShipping && (
                  <Badge className="bg-green-500 text-white flex items-center">
                    <Truck className="w-3 h-3 mr-1" />
                    Envío Gratis
                  </Badge>
                )}
              </div>
            </div>

            {/* Image Thumbnails */}
            <div className="flex space-x-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? "border-green-500" : "border-green-200"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="outline" className="text-green-600 border-green-200 mb-2">
                {product.category}
              </Badge>
              <h1 className="text-3xl font-bold text-green-800 mb-2">{product.name}</h1>
              <p className="text-xl text-green-600 mb-4">{product.brand}</p>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-green-600 ml-2">
                    ({product.rating}) · {product.reviews} reseñas
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4 mb-6">
                <div>
                  {product.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      ${formatPrice(product.originalPrice)}
                    </span>
                  )}
                  <div className="text-4xl font-bold text-green-700">${formatPrice(product.price)}</div>
                  {product.originalPrice && (
                    <Badge className="bg-red-500 text-white ml-2">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </Badge>
                  )}
                </div>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                <Badge variant={product.inStock ? "default" : "secondary"} className="bg-green-100 text-green-800 mb-2">
                  {product.inStock ? "En Stock" : "Sin Stock"}
                </Badge>
                {product.inStock && product.stock <= 10 && (
                  <p className="text-orange-600 font-medium">¡Quedan solo {product.stock} unidades!</p>
                )}
              </div>

              {/* Prescription Required */}
              {product.requiresPrescription && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 text-orange-600 mr-2" />
                    <span className="text-orange-800 font-medium">Este medicamento requiere receta médica</span>
                  </div>
                </div>
              )}

              {/* Shipping Info */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="space-y-2">
                  <div className="flex items-center text-green-700">
                    <Truck className="w-4 h-4 mr-2" />
                    <span className="text-sm">Recíbelo mañana comprando en las próximas 3 horas</span>
                  </div>
                  <div className="flex items-center text-green-700">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="text-sm">Retiro en farmacia disponible en 30 minutos</span>
                  </div>
                  {product.freeShipping && (
                    <div className="flex items-center text-green-700">
                      <Shield className="w-4 h-4 mr-2" />
                      <span className="text-sm">Envío gratis superando los $15.000</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-green-800 font-medium">Cantidad:</span>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 p-0 border-green-200"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-12 text-center font-semibold text-green-800">{quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="w-8 h-8 p-0 border-green-200"
                      disabled={quantity >= product.stock}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button
                    onClick={addToCart}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all duration-200 py-6 text-lg"
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Agregar al Carrito
                  </Button>

                  <Button
                    onClick={askAI}
                    variant="outline"
                    className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent py-6"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Preguntar a IA
                  </Button>
                </div>

                <div className="flex space-x-3">
                  <Button variant="ghost" size="sm" className="text-green-700 hover:bg-green-50">
                    <Heart className="w-4 h-4 mr-2" />
                    Favoritos
                  </Button>
                  <Button variant="ghost" size="sm" className="text-green-700 hover:bg-green-50">
                    <Share2 className="w-4 h-4 mr-2" />
                    Compartir
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Card className="border-green-100 bg-white/80 backdrop-blur-sm mb-12">
          <CardContent className="p-6">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-green-50">
                <TabsTrigger
                  value="description"
                  className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
                >
                  Descripción
                </TabsTrigger>
                <TabsTrigger
                  value="technical"
                  className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
                >
                  Información Técnica
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
                >
                  Reseñas ({product.reviews})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <div className="space-y-4">
                  <p className="text-green-700 text-lg">{product.description}</p>

                  <h4 className="text-green-800 font-semibold text-lg">Beneficios:</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {product.benefits.map((benefit, index) => {
                      const IconComponent = {
                        CheckCircle: CheckCircle,
                        Shield: Shield,
                        Thermometer: Thermometer,
                        Clock: Clock,
                      }[benefit.icon] || CheckCircle;
                      
                      return (
                        <div key={index} className="flex items-center text-green-700">
                          <IconComponent className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                          <span>{benefit.text}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                    <h4 className="text-blue-800 font-semibold mb-2">Modo de Uso:</h4>
                    <p className="text-blue-700">{product.technicalInfo.dosage}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="technical" className="mt-6">
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-green-800 font-semibold mb-3">Información del Producto</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-green-600">Principio Activo:</span>
                          <span className="text-green-800 font-medium">{product.technicalInfo.activeIngredient}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-green-600">Presentación:</span>
                          <span className="text-green-800 font-medium">{product.technicalInfo.presentation}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-green-600">Laboratorio:</span>
                          <span className="text-green-800 font-medium">{product.technicalInfo.laboratory}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-green-600">Registro ANMAT:</span>
                          <span className="text-green-800 font-medium">{product.technicalInfo.registration}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-green-800 font-semibold mb-3">Indicaciones Médicas</h4>
                      <div className="space-y-3">
                        <div>
                          <span className="text-green-600 font-medium">Indicaciones:</span>
                          <p className="text-green-700 mt-1">{product.technicalInfo.indications}</p>
                        </div>
                        <div>
                          <span className="text-green-600 font-medium">Contraindicaciones:</span>
                          <p className="text-green-700 mt-1">{product.technicalInfo.contraindications}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
                    <h4 className="text-red-800 font-semibold mb-2">⚠️ Advertencia:</h4>
                    <p className="text-red-700">
                      Consulte a su médico antes de usar este medicamento. Mantenga fuera del alcance de los niños.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {/* Reviews Summary */}
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-800">{product.rating}</div>
                      <div className="flex items-center justify-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-sm text-green-600">{product.reviews} reseñas</div>
                    </div>
                  </div>

                  <Separator />

                  {/* Sample Reviews */}
                  <div className="space-y-4">
                    {[
                      {
                        name: "María González",
                        rating: 5,
                        date: "Hace 2 días",
                        comment: "Excelente producto, muy efectivo para el dolor de cabeza. Lo recomiendo totalmente.",
                      },
                      {
                        name: "Carlos Rodríguez",
                        rating: 4,
                        date: "Hace 1 semana",
                        comment: "Buen medicamento, hace efecto rápido. El precio está bien.",
                      },
                      {
                        name: "Ana Martínez",
                        rating: 5,
                        date: "Hace 2 semanas",
                        comment: "Siempre compro esta marca, es muy confiable y efectiva.",
                      },
                    ].map((review, index) => (
                      <div key={index} className="border border-green-100 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                              <span className="text-green-700 font-semibold text-sm">
                                {review.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </span>
                            </div>
                            <span className="font-medium text-green-800">{review.name}</span>
                          </div>
                          <span className="text-sm text-green-600">{review.date}</span>
                        </div>
                        <div className="flex items-center mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-green-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Related Products */}
        <div>
          <h3 className="text-2xl font-bold text-green-800 mb-6">Productos Relacionados</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Card
                key={relatedProduct.id}
                className="border-green-100 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-4">
                  <Image
                    src={relatedProduct.image || "/placeholder.svg"}
                    alt={relatedProduct.name}
                    width={150}
                    height={150}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h4 className="font-semibold text-green-800 mb-1">{relatedProduct.name}</h4>
                  <p className="text-green-600 text-sm mb-2">{relatedProduct.brand}</p>
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(relatedProduct.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-green-600 ml-1">({relatedProduct.rating})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-green-700">${formatPrice(relatedProduct.price)}</span>
                    <Link href={`/products/${relatedProduct.id}`}>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                      >
                        Ver
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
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

      <AIChat isOpen={isAIChatOpen} onClose={() => setIsAIChatOpen(false)} initialProduct={{...product, image: product.images[0]}} />
    </div>
  )
}
