"use client"

import { useState, useEffect, useCallback } from "react"
import { OfferToast } from "./offer-toast"

const offerProducts = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    brand: "Genfar",
    price: 8500,
    originalPrice: 12000,
    image: "/placeholder.svg?height=100&width=100&text=Paracetamol",
    discount: 29,
  },
  {
    id: 2,
    name: "Vitamina C 1000mg",
    brand: "Nature's Bounty",
    price: 25000,
    originalPrice: 32000,
    image: "/placeholder.svg?height=100&width=100&text=Vitamina+C",
    discount: 22,
  },
  {
    id: 3,
    name: "Ibuprofeno 400mg",
    brand: "MK",
    price: 15000,
    originalPrice: 18000,
    image: "/placeholder.svg?height=100&width=100&text=Ibuprofeno",
    discount: 17,
  },
  {
    id: 4,
    name: "Protector Solar FPS 60",
    brand: "La Roche Posay",
    price: 45000,
    originalPrice: 55000,
    image: "/placeholder.svg?height=100&width=100&text=Protector+Solar",
    discount: 18,
  },
  {
    id: 5,
    name: "Omeprazol 20mg",
    brand: "Tecnoquímicas",
    price: 12000,
    originalPrice: 16000,
    image: "/placeholder.svg?height=100&width=100&text=Omeprazol",
    discount: 25,
  },
]

export function OfferToastManager() {
  const [currentOffer, setCurrentOffer] = useState<any>(null)
  const [offerIndex, setOfferIndex] = useState(0)

  const handleAddToCart = useCallback((product: any) => {
    // Obtener carrito actual del localStorage
    const savedCart = localStorage.getItem("farmabot_cart")
    const cart = savedCart ? JSON.parse(savedCart) : []

    // Buscar si el producto ya existe en el carrito
    const existingItemIndex = cart.findIndex((item: any) => item.id === product.id)

    if (existingItemIndex >= 0) {
      // Si existe, incrementar cantidad
      cart[existingItemIndex].quantity += 1
    } else {
      // Si no existe, agregarlo con los datos correctos del carrito
      const cartItem = {
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        quantity: 1,
        image: product.image,
        requiresPrescription: false,
        prescriptionUploaded: false,
      }
      cart.push(cartItem)
    }

    // Guardar carrito actualizado
    localStorage.setItem("farmabot_cart", JSON.stringify(cart))

    // Disparar evento personalizado para actualizar el contador del carrito
    window.dispatchEvent(
      new CustomEvent("cartUpdated", {
        detail: {
          cartCount: cart.reduce((total: number, item: any) => total + item.quantity, 0),
          addedProduct: product.name,
        },
      }),
    )

    // Mostrar notificación de éxito
    console.log(`${product.name} agregado al carrito`)

    // Opcional: Mostrar toast de confirmación
    if (typeof window !== "undefined") {
      const event = new CustomEvent("showToast", {
        detail: {
          message: `${product.name} agregado al carrito`,
          type: "success",
        },
      })
      window.dispatchEvent(event)
    }
  }, [])

  const handleCloseOffer = useCallback(() => {
    setCurrentOffer(null)
  }, [])

  useEffect(() => {
    const showOffer = () => {
      const randomProduct = offerProducts[offerIndex % offerProducts.length]
      setCurrentOffer(randomProduct)
      setOfferIndex((prev) => prev + 1)
    }

    // Mostrar primera oferta después de 10 segundos
    const initialTimer = setTimeout(showOffer, 10000)

    // Luego mostrar ofertas cada 30 segundos
    const interval = setInterval(showOffer, 30000)

    return () => {
      clearTimeout(initialTimer)
      clearInterval(interval)
    }
  }, [offerIndex])

  return (
    <>
      {currentOffer && <OfferToast product={currentOffer} onClose={handleCloseOffer} onAddToCart={handleAddToCart} />}
    </>
  )
}
