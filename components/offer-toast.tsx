"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, ShoppingCart, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface OfferToastProps {
  product: {
    id: number
    name: string
    brand: string
    price: number
    originalPrice: number
    image: string
    discount: number
  }
  onClose: () => void
  onAddToCart: (product: any) => void
}

export function OfferToast({ product, onClose, onAddToCart }: OfferToastProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [timeLeft, setTimeLeft] = useState(8)

  const handleClose = useCallback(() => {
    setIsVisible(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }, [onClose])

  useEffect(() => {
    // Animación de entrada
    const timer = setTimeout(() => setIsVisible(true), 100)

    // Contador regresivo
    const countdown = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(countdown)
          handleClose()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      clearTimeout(timer)
      clearInterval(countdown)
    }
  }, [handleClose])

  const handleAddToCart = useCallback(() => {
    onAddToCart(product)
    handleClose()
  }, [product, onAddToCart, handleClose])

  return (
    <div
      className={`fixed bottom-4 left-4 z-50 transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <Card className="w-80 shadow-2xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-red-50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <Badge className="bg-red-500 text-white animate-pulse">🔥 OFERTA ESPECIAL</Badge>
            <div className="flex items-center space-x-2">
              <div className="flex items-center text-xs text-gray-600">
                <Clock className="w-3 h-3 mr-1" />
                {timeLeft}s
              </div>
              <Button variant="ghost" size="sm" onClick={handleClose} className="h-6 w-6 p-0 hover:bg-red-100">
                <X className="w-3 h-3" />
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-3 mb-3">
            <div className="relative">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={60}
                height={60}
                className="rounded-lg"
              />
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                -{product.discount}%
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm text-gray-800 line-clamp-2">{product.name}</h3>
              <p className="text-xs text-gray-600">{product.brand}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="font-bold text-green-600">${product.price.toLocaleString()}</span>
                <span className="text-xs text-gray-500 line-through">${product.originalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <Link href={`/products/${product.id}`} className="flex-1">
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent"
                onClick={handleClose}
              >
                Ver Producto
              </Button>
            </Link>
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white text-xs"
            >
              <ShoppingCart className="w-3 h-3 mr-1" />
              Agregar
            </Button>
          </div>

          {/* Progress bar */}
          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-500 h-1 rounded-full transition-all duration-1000"
                style={{ width: `${(timeLeft / 8) * 100}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
