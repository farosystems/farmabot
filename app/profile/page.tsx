"use client"

import { useState, useEffect } from "react"
import { AppBar } from "@/components/app-bar"
import { PharmacySelector } from "@/components/pharmacy-selector"
import { AIChat } from "@/components/ai-chat"
import { OfferToastManager } from "@/components/offer-toast-manager"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Edit, Save, Package, Heart, MapPin, Phone, Mail, Calendar, ShoppingBag, Star, Clock, LogOut, Settings, Bell, Shield } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const [cartItems, setCartItems] = useState(0)
  const [isPharmacySelectorOpen, setIsPharmacySelectorOpen] = useState(false)
  const [isAIChatOpen, setIsAIChatOpen] = useState(false)
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedUser, setEditedUser] = useState<any>({})
  const [favorites, setFavorites] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const router = useRouter()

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

    const savedUser = localStorage.getItem("farmabot_user")
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      setEditedUser(userData)
    } else {
      router.push("/login")
    }

    // Cargar favoritos
    const savedFavorites = localStorage.getItem("farmabot_favorites")
    if (savedFavorites) {
      const favoriteIds = JSON.parse(savedFavorites)
      // Simular productos favoritos
      const favoriteProducts = [
        {
          id: 1,
          name: "Paracetamol 500mg",
          brand: "Genfar",
          price: 8500,
          image: "/placeholder.svg?height=100&width=100"
        },
        {
          id: 2,
          name: "Vitamina C 1000mg",
          brand: "Nature's Bounty",
          price: 25000,
          image: "/placeholder.svg?height=100&width=100"
        }
      ]
      setFavorites(favoriteProducts.filter(p => favoriteIds.includes(p.id)))
    }

    // Simular historial de pedidos
    setOrders([
      {
        id: "ORD-001",
        date: "2024-01-15",
        status: "Entregado",
        total: 45000,
        items: 3,
        pharmacy: "Farmacia San Juan"
      },
      {
        id: "ORD-002",
        date: "2024-01-10",
        status: "En camino",
        total: 28000,
        items: 2,
        pharmacy: "Farmacia Central"
      },
      {
        id: "ORD-003",
        date: "2024-01-05",
        status: "Entregado",
        total: 67000,
        items: 5,
        pharmacy: "Farmacia San Juan"
      }
    ])
  }, [router])

  const handleSave = () => {
    localStorage.setItem("farmabot_user", JSON.stringify(editedUser))
    setUser(editedUser)
    setIsEditing(false)
  }

  const handleLogout = () => {
    localStorage.removeItem("farmabot_user")
    localStorage.removeItem("farmabot_cart")
    router.push("/")
  }

  if (!user) {
    return <div>Cargando...</div>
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
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-12 h-12" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{user.name}</h1>
                <p className="text-green-100">{user.email}</p>
                <div className="flex items-center mt-2">
                  <Badge className="bg-white/20 text-white">
                    Cliente Premium
                  </Badge>
                  <span className="ml-2 text-sm text-green-100">
                    Miembro desde enero 2024
                  </span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">15</div>
              <div className="text-sm text-green-100">Pedidos realizados</div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="profile" className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Perfil</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center space-x-2">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">Pedidos</span>
            </TabsTrigger>
            <TabsTrigger value="favorites" className="flex items-center space-x-2">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Favoritos</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Configuración</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Personal Information */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Información Personal
                    </CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    >
                      {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
                      {isEditing ? "Guardar" : "Editar"}
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nombre Completo</Label>
                        <Input
                          id="name"
                          value={editedUser.name || ""}
                          onChange={(e) => setEditedUser({...editedUser, name: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Correo Electrónico</Label>
                        <Input
                          id="email"
                          type="email"
                          value={editedUser.email || ""}
                          onChange={(e) => setEditedUser({...editedUser, email: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input
                          id="phone"
                          value={editedUser.phone || ""}
                          onChange={(e) => setEditedUser({...editedUser, phone: e.target.value})}
                          disabled={!isEditing}
                          placeholder="Ej: +57 300 123 4567"
                        />
                      </div>
                      <div>
                        <Label htmlFor="birthdate">Fecha de Nacimiento</Label>
                        <Input
                          id="birthdate"
                          type="date"
                          value={editedUser.birthdate || ""}
                          onChange={(e) => setEditedUser({...editedUser, birthdate: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="address">Dirección</Label>
                        <Input
                          id="address"
                          value={editedUser.address || ""}
                          onChange={(e) => setEditedUser({...editedUser, address: e.target.value})}
                          disabled={!isEditing}
                          placeholder="Ej: Calle 123 #45-67, Bogotá"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Stats */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <ShoppingBag className="w-5 h-5 mr-2" />
                      Estadísticas
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total gastado</span>
                      <span className="font-semibold">$340,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Productos comprados</span>
                      <span className="font-semibold">47</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Ahorros obtenidos</span>
                      <span className="font-semibold text-green-600">$85,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Calificación promedio</span>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                        <span className="font-semibold">4.8</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2" />
                      Farmacia Preferida
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedPharmacy ? (
                      <div>
                        <p className="font-semibold">{selectedPharmacy.name}</p>
                        <p className="text-sm text-gray-600">{selectedPharmacy.address}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => setIsPharmacySelectorOpen(true)}
                        >
                          Cambiar Farmacia
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <p className="text-gray-600 mb-2">No has seleccionado una farmacia</p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsPharmacySelectorOpen(true)}
                        >
                          Seleccionar Farmacia
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="w-5 h-5 mr-2" />
                  Historial de Pedidos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-2">
                            <span className="font-semibold">#{order.id}</span>
                            <Badge
                              variant={order.status === "Entregado" ? "default" : "secondary"}
                              className={order.status === "Entregado" ? "bg-green-500" : "bg-blue-500"}
                            >
                              {order.status}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600 space-y-1">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              {new Date(order.date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-2" />
                              {order.pharmacy}
                            </div>
                          </div>
                        </div>
                        <div className="text-right mt-2 md:mt-0">
                          <div className="font-semibold text-lg">${order.total.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">{order.items} productos</div>
                          <Link href={`/tracking?order=${order.id}`}>
                            <Button variant="outline" size="sm" className="mt-2">
                              Ver Detalles
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="favorites">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="w-5 h-5 mr-2" />
                  Productos Favoritos
                </CardTitle>
              </CardHeader>
              <CardContent>
                {favorites.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favorites.map((product) => (
                      <div key={product.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center space-x-4">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            width={60}
                            height={60}
                            className="rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold">{product.name}</h3>
                            <p className="text-sm text-gray-600">{product.brand}</p>
                            <p className="font-semibold text-green-600">${product.price.toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2 mt-4">
                          <Link href={`/products/${product.id}`} className="flex-1">
                            <Button variant="outline" size="sm" className="w-full">
                              Ver Producto
                            </Button>
                          </Link>
                          <Button size="sm" className="bg-green-500 hover:bg-green-600">
                            Agregar al Carrito
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No tienes productos favoritos aún</p>
                    <Link href="/products">
                      <Button className="mt-4">Explorar Productos</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Notificaciones
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Ofertas y promociones</p>
                      <p className="text-sm text-gray-600">Recibe notificaciones sobre descuentos</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Estado de pedidos</p>
                      <p className="text-sm text-gray-600">Actualizaciones sobre tus compras</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Recordatorios de medicamentos</p>
                      <p className="text-sm text-gray-600">Alertas para tomar tus medicinas</p>
                    </div>
                    <input type="checkbox" className="toggle" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Privacidad y Seguridad
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Datos de salud privados</p>
                      <p className="text-sm text-gray-600">Mantener información médica segura</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Compartir datos para IA</p>
                      <p className="text-sm text-gray-600">Mejorar recomendaciones personalizadas</p>
                    </div>
                    <input type="checkbox" defaultChecked className="toggle" />
                  </div>
                  <Button
                    variant="destructive"
                    onClick={handleLogout}
                    className="w-full mt-4"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Cerrar Sesión
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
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
