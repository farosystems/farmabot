"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Package, Truck, CheckCircle, MapPin, MessageCircle } from "lucide-react"
import Image from "next/image"

import { AppBar } from "@/components/app-bar"
import { PharmacySelector } from "@/components/pharmacy-selector"
import { AIChat } from "@/components/ai-chat"

export default function TrackingPage() {
  const [currentStep, setCurrentStep] = useState(2)
  const [progress, setProgress] = useState(60)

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

  const orderDetails = {
    id: "FB-2024-001234",
    date: "15 de Enero, 2024",
    total: 11750,
    status: "En Camino",
    estimatedDelivery: "Hoy, 16:30 - 17:30",
    pharmacy: "Farmacity - Av. Corrientes 1234",
    deliveryAddress: "Av. Santa Fe 2845, Piso 3, Depto B, CABA",
  }

  const orderItems = [
    {
      id: 1,
      name: "Ibuprofeno 600mg",
      brand: "Ibupirac",
      quantity: 2,
      price: 2850,
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      id: 2,
      name: "Protector Solar FPS 50",
      brand: "La Roche-Posay",
      quantity: 1,
      price: 8900,
      image: "/placeholder.svg?height=60&width=60",
    },
  ]

  const trackingSteps = [
    {
      id: 1,
      title: "Pedido Confirmado",
      description: "Tu pedido ha sido recibido y confirmado",
      time: "14:20",
      completed: true,
      icon: CheckCircle,
    },
    {
      id: 2,
      title: "Preparando Pedido",
      description: "La farmacia está preparando tu pedido",
      time: "15:45",
      completed: true,
      icon: Package,
    },
    {
      id: 3,
      title: "En Camino",
      description: "Tu pedido está siendo entregado",
      time: "16:10",
      completed: false,
      active: true,
      icon: Truck,
    },
    {
      id: 4,
      title: "Entregado",
      description: "Pedido entregado exitosamente",
      time: "16:30 (estimado)",
      completed: false,
      icon: CheckCircle,
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 75) {
        setProgress((prev) => prev + 1)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [progress])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* AppBar */}
      <AppBar
        cartItems={0}
        onOpenAI={() => setIsAIChatOpen(true)}
        onOpenPharmacySelector={() => setIsPharmacySelectorOpen(true)}
        selectedPharmacy={selectedPharmacy}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-green-800 mb-2">Seguimiento de Pedido</h1>
          <p className="text-green-600 mb-8">Pedido #{orderDetails.id}</p>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Tracking Progress */}
            <div className="lg:col-span-2 space-y-6">
              {/* Current Status */}
              <Card className="border-green-100 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-green-800 flex items-center">
                        <Truck className="w-5 h-5 mr-2" />
                        {orderDetails.status}
                      </CardTitle>
                      <CardDescription className="text-green-600">
                        Llegada estimada: {orderDetails.estimatedDelivery}
                      </CardDescription>
                    </div>
                    <Badge className="bg-green-500 text-white animate-pulse">En Tiempo Real</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm text-green-700 mb-2">
                        <span>Progreso del pedido</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-3 bg-green-100" />
                    </div>

                    <div className="flex items-center text-green-700">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">Último punto: A 5 minutos de tu dirección</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tracking Timeline */}
              <Card className="border-green-100 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-green-800">Estado del Pedido</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {trackingSteps.map((step, index) => {
                      const Icon = step.icon
                      return (
                        <div key={step.id} className="flex items-start space-x-4">
                          <div
                            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                              step.completed
                                ? "bg-green-500 text-white"
                                : step.active
                                  ? "bg-green-100 text-green-600 animate-pulse"
                                  : "bg-gray-100 text-gray-400"
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4
                                className={`font-semibold ${
                                  step.completed || step.active ? "text-green-800" : "text-gray-500"
                                }`}
                              >
                                {step.title}
                              </h4>
                              <span
                                className={`text-sm ${
                                  step.completed || step.active ? "text-green-600" : "text-gray-400"
                                }`}
                              >
                                {step.time}
                              </span>
                            </div>
                            <p
                              className={`text-sm mt-1 ${
                                step.completed || step.active ? "text-green-600" : "text-gray-400"
                              }`}
                            >
                              {step.description}
                            </p>
                          </div>

                          {index < trackingSteps.length - 1 && (
                            <div
                              className={`absolute left-5 mt-10 w-0.5 h-6 ${
                                step.completed ? "bg-green-500" : "bg-gray-200"
                              }`}
                              style={{ marginLeft: "20px" }}
                            />
                          )}
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Info */}
              <Card className="border-green-100 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-green-800">Información de Entrega</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-800 mb-1">Dirección de Entrega</h4>
                    <p className="text-green-700">{orderDetails.deliveryAddress}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-green-800 mb-1">Farmacia de Origen</h4>
                    <p className="text-green-700">{orderDetails.pharmacy}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-green-800 mb-1">Repartidor</h4>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-700 font-semibold">JM</span>
                      </div>
                      <div>
                        <p className="text-green-800 font-medium">Juan Martínez</p>
                        <p className="text-sm text-green-600">⭐ 4.9 · 1,234 entregas</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="border-green-100 bg-white/80 backdrop-blur-sm sticky top-24">
                <CardHeader>
                  <CardTitle className="text-green-800">Resumen del Pedido</CardTitle>
                  <CardDescription className="text-green-600">{orderDetails.date}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-3">
                    {orderItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-3">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          width={50}
                          height={50}
                          className="rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-green-800 text-sm truncate">{item.name}</h4>
                          <p className="text-xs text-green-600">{item.brand}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs text-green-700">Qty: {item.quantity}</span>
                            <span className="text-sm font-semibold text-green-800">
                              ${(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-green-100 pt-4">
                    <div className="flex justify-between text-lg font-bold text-green-800">
                      <span>Total</span>
                      <span>${orderDetails.total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-4">
                    <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Contactar Repartidor
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                    >
                      Ver Factura
                    </Button>
                  </div>

                  {/* Help Section */}
                  <div className="bg-green-50 p-3 rounded-lg border border-green-100 mt-4">
                    <h4 className="font-semibold text-green-800 text-sm mb-2">¿Necesitas ayuda?</h4>
                    <div className="space-y-1 text-xs text-green-700">
                      <p>📞 0800-FARMABOT</p>
                      <p>💬 Chat en vivo 24/7</p>
                      <p>📧 soporte@farmabot.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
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
