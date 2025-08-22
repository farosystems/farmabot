"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function OffersCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const offers = [
    {
      id: 1,
      title: "2x1 en Protectores Solares",
      description: "Lleva 2 protectores solares y paga solo 1",
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=200&fit=crop",
      discount: "50% OFF",
      color: "from-orange-500 to-red-600",
    },
    {
      id: 2,
      title: "30% OFF en Vitaminas",
      description: "Refuerza tus defensas con nuestras vitaminas",
      image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400&h=200&fit=crop",
      discount: "30% OFF",
      color: "from-green-500 to-emerald-600",
    },
    {
      id: 3,
      title: "Envío Gratis en Medicamentos",
      description: "En compras superiores a $15.000",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=200&fit=crop",
      discount: "GRATIS",
      color: "from-blue-500 to-purple-600",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % offers.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [offers.length])

  return (
    <div className="relative">
      <h3 className="text-2xl font-bold text-green-800 mb-6 text-center">Ofertas Especiales</h3>

      <div className="relative overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {offers.map((offer) => (
            <div key={offer.id} className="w-full flex-shrink-0">
              <Card className="border-0 shadow-2xl animate-breathing">
                <CardContent className="p-0">
                  <div className={`relative bg-gradient-to-r ${offer.color} text-white overflow-hidden`}>
                    <div className="grid md:grid-cols-2 items-center">
                      <div className="p-8 md:p-12">
                        <Badge className="bg-white/20 text-white mb-4 text-lg px-4 py-2">{offer.discount}</Badge>
                        <h4 className="text-3xl md:text-4xl font-bold mb-4">{offer.title}</h4>
                        <p className="text-lg mb-6 text-white/90">{offer.description}</p>
                        <Button size="lg" className="bg-white text-gray-800 hover:bg-gray-100 font-semibold px-8 py-3">
                          Ver Ofertas
                        </Button>
                      </div>
                      <div className="relative h-64 md:h-80">
                        <Image
                          src={offer.image || "/placeholder.svg"}
                          alt={offer.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/20"></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Indicators */}
      <div className="flex justify-center space-x-2 mt-6">
        {offers.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-green-500 scale-125" : "bg-green-200"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
