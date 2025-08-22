"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MapPin, Navigation, Star, Phone, Truck } from "lucide-react"
import Image from "next/image"

interface Pharmacy {
  id: number
  name: string
  address: string
  distance: number
  rating: number
  isOpen: boolean
  phone: string
  image: string
  deliveryTime: string
  stock: {
    [key: number]: number
  }
}

interface PharmacySelectorProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (pharmacy: Pharmacy) => void
  selectedPharmacy?: Pharmacy
}

export function PharmacySelector({ isOpen, onClose, onSelect, selectedPharmacy }: PharmacySelectorProps) {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoadingLocation, setIsLoadingLocation] = useState(false)

  const pharmacies: Pharmacy[] = [
    {
      id: 1,
      name: "Farmacity - Av. Corrientes",
      address: "Av. Corrientes 1234, CABA",
      distance: 0.5,
      rating: 4.8,
      isOpen: true,
      phone: "011-4567-8901",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=200&h=150&fit=crop",
      deliveryTime: "30-45 min",
      stock: { 1: 15, 2: 8, 3: 12, 4: 20, 5: 25 },
    },
    {
      id: 2,
      name: "Farmacity - Palermo",
      address: "Av. Santa Fe 2845, CABA",
      distance: 1.2,
      rating: 4.6,
      isOpen: true,
      phone: "011-4567-8902",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&h=150&fit=crop",
      deliveryTime: "45-60 min",
      stock: { 1: 8, 2: 15, 3: 6, 4: 18, 5: 30 },
    },
    {
      id: 3,
      name: "Dr. Ahorro - Belgrano",
      address: "Av. Cabildo 1567, CABA",
      distance: 2.1,
      rating: 4.4,
      isOpen: false,
      phone: "011-4567-8903",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=200&h=150&fit=crop",
      deliveryTime: "60-75 min",
      stock: { 1: 5, 2: 20, 3: 10, 4: 12, 5: 15 },
    },
    {
      id: 4,
      name: "Farmacity - Recoleta",
      address: "Av. Las Heras 2156, CABA",
      distance: 1.8,
      rating: 4.7,
      isOpen: true,
      phone: "011-4567-8904",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&h=150&fit=crop",
      deliveryTime: "40-55 min",
      stock: { 1: 12, 2: 10, 3: 18, 4: 8, 5: 22 },
    },
  ]

  const getCurrentLocation = () => {
    setIsLoadingLocation(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
          setIsLoadingLocation(false)
        },
        (error) => {
          console.error("Error getting location:", error)
          setIsLoadingLocation(false)
        },
      )
    } else {
      alert("La geolocalización no está soportada en este navegador")
      setIsLoadingLocation(false)
    }
  }

  const filteredPharmacies = pharmacies
    .filter(
      (pharmacy) =>
        pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pharmacy.address.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .sort((a, b) => a.distance - b.distance)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden border-green-100 bg-white/95 backdrop-blur-md">
        <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Seleccionar Farmacia</CardTitle>
              <CardDescription className="text-green-100">Elige la farmacia más conveniente para ti</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20">
              ✕
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Buscar farmacia por nombre o dirección..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-green-200 focus:border-green-400"
              />
            </div>
            <Button
              onClick={getCurrentLocation}
              disabled={isLoadingLocation}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
            >
              {isLoadingLocation ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              ) : (
                <Navigation className="w-4 h-4 mr-2" />
              )}
              Usar mi ubicación
            </Button>
          </div>

          {userLocation && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
              <p className="text-green-800 text-sm">
                📍 Ubicación detectada: Lat {userLocation.lat.toFixed(4)}, Lng {userLocation.lng.toFixed(4)}
              </p>
            </div>
          )}

          <div className="grid gap-4 max-h-96 overflow-y-auto">
            {filteredPharmacies.map((pharmacy) => (
              <Card
                key={pharmacy.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg border-2 ${
                  selectedPharmacy?.id === pharmacy.id
                    ? "border-green-500 bg-green-50"
                    : "border-green-100 hover:border-green-300"
                }`}
                onClick={() => onSelect(pharmacy)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <Image
                      src={pharmacy.image || "/placeholder.svg"}
                      alt={pharmacy.name}
                      width={80}
                      height={60}
                      className="rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-green-800">{pharmacy.name}</h3>
                          <div className="flex items-center text-green-600 text-sm">
                            <MapPin className="w-3 h-3 mr-1" />
                            {pharmacy.address}
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={pharmacy.isOpen ? "default" : "secondary"}
                            className={pharmacy.isOpen ? "bg-green-500" : "bg-gray-500"}
                          >
                            {pharmacy.isOpen ? "Abierto" : "Cerrado"}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-green-700">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                            {pharmacy.rating}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {pharmacy.distance} km
                          </div>
                          <div className="flex items-center">
                            <Truck className="w-4 h-4 mr-1" />
                            {pharmacy.deliveryTime}
                          </div>
                          <div className="flex items-center">
                            <Phone className="w-4 h-4 mr-1" />
                            {pharmacy.phone}
                          </div>
                        </div>
                      </div>

                      {selectedPharmacy?.id === pharmacy.id && (
                        <div className="mt-3 p-2 bg-green-100 rounded-lg">
                          <p className="text-green-800 text-sm font-medium">✓ Farmacia seleccionada</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPharmacies.length === 0 && (
            <div className="text-center py-8">
              <MapPin className="w-12 h-12 text-green-300 mx-auto mb-4" />
              <p className="text-green-600">No se encontraron farmacias con ese criterio</p>
            </div>
          )}

          <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-green-100">
            <Button variant="outline" onClick={onClose} className="border-green-200 text-green-700 bg-transparent">
              Cancelar
            </Button>
            {selectedPharmacy && (
              <Button
                onClick={onClose}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              >
                Confirmar Selección
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
