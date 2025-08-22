"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Cookie, Settings, X } from "lucide-react"

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    const cookieConsent = localStorage.getItem("farmabot_cookies")
    if (!cookieConsent) {
      setIsVisible(true)
    }
  }, [])

  const acceptAll = () => {
    localStorage.setItem("farmabot_cookies", "accepted")
    setIsVisible(false)
  }

  const rejectAll = () => {
    localStorage.setItem("farmabot_cookies", "rejected")
    setIsVisible(false)
  }

  const acceptSelected = () => {
    localStorage.setItem("farmabot_cookies", "selected")
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto">
      <Card className="border-green-100 bg-white/95 backdrop-blur-md shadow-2xl animate-slide-up">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Cookie className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-green-800 mb-2">🍪 Política de Cookies</h3>
              <p className="text-sm text-green-700 mb-4">
                Utilizamos cookies para mejorar tu experiencia, personalizar contenido y analizar nuestro tráfico.
                ¿Aceptas el uso de cookies?
              </p>

              {!showSettings ? (
                <div className="flex flex-col space-y-2">
                  <div className="flex space-x-2">
                    <Button
                      onClick={acceptAll}
                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-sm"
                    >
                      Aceptar Todo
                    </Button>
                    <Button
                      onClick={() => setShowSettings(true)}
                      variant="outline"
                      className="border-green-200 text-green-700 hover:bg-green-50 text-sm"
                    >
                      <Settings className="w-4 h-4 mr-1" />
                      Configurar
                    </Button>
                  </div>
                  <Button onClick={rejectAll} variant="ghost" className="text-green-600 hover:bg-green-50 text-sm">
                    Rechazar Todo
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" checked disabled className="rounded" />
                      <span className="text-sm text-green-700">Cookies esenciales (requeridas)</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm text-green-700">Cookies de análisis</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm text-green-700">Cookies de personalización</span>
                    </label>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      onClick={acceptSelected}
                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-sm"
                    >
                      Guardar Preferencias
                    </Button>
                    <Button
                      onClick={() => setShowSettings(false)}
                      variant="outline"
                      className="border-green-200 text-green-700 hover:bg-green-50 text-sm"
                    >
                      Volver
                    </Button>
                  </div>
                </div>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="text-green-600 hover:bg-green-50 w-8 h-8 p-0 flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
