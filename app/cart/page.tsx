"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Plus, Minus, Trash2, Upload, CreditCard, Truck, Store, FileText } from "lucide-react"
import Image from "next/image"

import { AppBar } from "@/components/app-bar"
import { PharmacySelector } from "@/components/pharmacy-selector"
import { AIChat } from "@/components/ai-chat"

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([])
  const [deliveryOption, setDeliveryOption] = useState("delivery")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [promoCode, setPromoCode] = useState("")
  const [discount, setDiscount] = useState(0)

  const [isPharmacySelectorOpen, setIsPharmacySelectorOpen] = useState(false)
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null)
  const [isAIChatOpen, setIsAIChatOpen] = useState(false)

  // Cargar carrito del localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("farmabot_cart")
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        if (Array.isArray(parsedCart)) {
          setCartItems(parsedCart)
        }
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error)
        setCartItems([])
      }
    }
  }, [])

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem("farmabot_cart", JSON.stringify(cartItems))
    } else {
      localStorage.removeItem("farmabot_cart")
    }
  }, [cartItems])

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

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter((item) => item.id !== id))
    } else {
      setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const uploadPrescription = (id: string) => {
    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, prescriptionUploaded: true } : item)))
  }

  const subtotal = cartItems.reduce((sum, item) => {
    const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0
    const quantity = item.quantity || 1
    return sum + (price * quantity)
  }, 0)
  const deliveryFee = deliveryOption === "delivery" ? 500 : 0
  const discountAmount = subtotal * (discount / 100)
  const total = subtotal + deliveryFee - discountAmount

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "farmabot10") {
      setDiscount(10)
    }
  }

  const requiresPrescriptionItems = cartItems.filter((item) => item.requiresPrescription || item.category === 'Medicamentos')
  const allPrescriptionsUploaded = requiresPrescriptionItems.every((item) => item.prescriptionUploaded)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* AppBar */}
      <AppBar
        cartItems={cartItems.reduce((total, item) => total + item.quantity, 0)}
        onOpenAI={() => setIsAIChatOpen(true)}
        onOpenPharmacySelector={() => setIsPharmacySelectorOpen(true)}
        selectedPharmacy={selectedPharmacy}
      />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-green-800 mb-8">Carrito de Compras</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Items List */}
            <Card className="border-green-100 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-green-800">Productos ({cartItems.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 border border-green-100 rounded-lg">
                    <Image
                      src={item.image || "/placeholder.svg?height=100&width=100"}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="rounded-lg object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "/placeholder.svg?height=100&width=100"
                      }}
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold text-green-800">{item.name}</h3>
                      <p className="text-sm text-green-600">{item.brand}</p>
                      <div className="flex items-center mt-2">
                        {item.requiresPrescription && (
                          <Badge className="bg-orange-500 text-white text-xs mr-2">Requiere Receta</Badge>
                        )}
                        <span className="font-bold text-green-700">${item.price.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 p-0 border-green-200"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 p-0 border-green-200"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Prescription Upload */}
            {requiresPrescriptionItems.length > 0 && (
              <Card className="border-orange-200 bg-orange-50/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-orange-800 flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Recetas Médicas Requeridas
                  </CardTitle>
                  <CardDescription className="text-orange-700">
                    Los siguientes productos requieren receta médica para su compra
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {requiresPrescriptionItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-white rounded-lg border border-orange-200"
                    >
                      <div>
                        <h4 className="font-semibold text-orange-800">{item.name}</h4>
                        <p className="text-sm text-orange-600">{item.brand}</p>
                      </div>

                      {item.prescriptionUploaded ? (
                        <Badge className="bg-green-500 text-white">Receta Cargada ✓</Badge>
                      ) : (
                        <Button
                          onClick={() => uploadPrescription(item.id)}
                          size="sm"
                          className="bg-orange-500 hover:bg-orange-600 text-white"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Subir Receta
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Delivery Options */}
            <Card className="border-green-100 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-green-800">Opciones de Entrega</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      deliveryOption === "delivery"
                        ? "border-green-500 bg-green-50"
                        : "border-green-200 hover:border-green-300"
                    }`}
                    onClick={() => setDeliveryOption("delivery")}
                  >
                    <div className="flex items-center space-x-3">
                      <Truck className="w-6 h-6 text-green-600" />
                      <div>
                        <h4 className="font-semibold text-green-800">Entrega a Domicilio</h4>
                        <p className="text-sm text-green-600">1-3 horas · $500</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      deliveryOption === "pickup"
                        ? "border-green-500 bg-green-50"
                        : "border-green-200 hover:border-green-300"
                    }`}
                    onClick={() => setDeliveryOption("pickup")}
                  >
                    <div className="flex items-center space-x-3">
                      <Store className="w-6 h-6 text-green-600" />
                      <div>
                        <h4 className="font-semibold text-green-800">Retiro en Farmacia</h4>
                        <p className="text-sm text-green-600">30 min · Gratis</p>
                      </div>
                    </div>
                  </div>
                </div>

                {deliveryOption === "delivery" && (
                  <div className="mt-4">
                    <Label htmlFor="address" className="text-green-800">
                      Dirección de Entrega
                    </Label>
                    <Textarea
                      id="address"
                      placeholder="Ingresa tu dirección completa..."
                      className="mt-2 border-green-200 focus:border-green-400"
                    />
                  </div>
                )}

                {deliveryOption === "pickup" && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-2">Farmacia Seleccionada</h4>
                    <p className="text-green-700">Farmacity - Av. Corrientes 1234</p>
                    <p className="text-sm text-green-600">Lunes a Domingo 8:00 - 22:00</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="border-green-100 bg-white/80 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="text-green-800">Resumen del Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-green-700">Subtotal</span>
                    <span className="font-semibold">${subtotal.toLocaleString()}</span>
                  </div>

                  {deliveryFee > 0 && (
                    <div className="flex justify-between">
                      <span className="text-green-700">Envío</span>
                      <span className="font-semibold">${deliveryFee.toLocaleString()}</span>
                    </div>
                  )}

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Descuento ({discount}%)</span>
                      <span>-${discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold text-green-800">
                  <span>Total</span>
                  <span>${total.toLocaleString()}</span>
                </div>

                {/* Promo Code */}
                <div className="space-y-2">
                  <Label htmlFor="promo" className="text-green-800">
                    Código de Descuento
                  </Label>
                  <div className="flex space-x-2">
                    <Input
                      id="promo"
                      placeholder="Ingresa tu código"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="border-green-200 focus:border-green-400"
                    />
                    <Button
                      onClick={applyPromoCode}
                      variant="outline"
                      className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                    >
                      Aplicar
                    </Button>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-2">
                  <Label className="text-green-800">Método de Pago</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger className="border-green-200">
                      <SelectValue placeholder="Selecciona método de pago" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="credit">Tarjeta de Crédito</SelectItem>
                      <SelectItem value="debit">Tarjeta de Débito</SelectItem>
                      <SelectItem value="mercadopago">Mercado Pago</SelectItem>
                      <SelectItem value="transfer">Transferencia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Checkout Button */}
                <Button
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all duration-200 py-6 text-lg"
                  disabled={!paymentMethod || !allPrescriptionsUploaded}
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Finalizar Compra
                </Button>

                {!allPrescriptionsUploaded && requiresPrescriptionItems.length > 0 && (
                  <p className="text-sm text-orange-600 text-center">
                    Debes cargar todas las recetas requeridas para continuar
                  </p>
                )}

                {/* Security Info */}
                <div className="text-center text-xs text-green-600 space-y-1">
                  <p>🔒 Compra 100% segura</p>
                  <p>✅ Farmacia autorizada por ANMAT</p>
                  <p>📱 Seguimiento en tiempo real</p>
                </div>
              </CardContent>
            </Card>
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
