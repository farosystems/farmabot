"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Eye, EyeOff, User, Lock, Heart, Shield, Truck, Clock, Sparkles, CheckCircle, Star } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulate API call
    setTimeout(() => {
      if (username === "admin" && password === "admin") {
        localStorage.setItem("farmabot_user", JSON.stringify({ username: "admin", name: "Administrador" }))
        router.push("/")
      } else {
        setError("Usuario o contraseña incorrectos")
      }
      setIsLoading(false)
    }, 1500)
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 relative overflow-hidden">
      {/* Enhanced Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-emerald-300 to-green-400 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-green-300 to-teal-400 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-96 h-96 bg-gradient-to-br from-teal-300 to-emerald-400 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-4000"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-green-300 rounded-full opacity-30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Enhanced Branding */}
          <div className="hidden lg:block space-y-8 animate-slide-in-left">
            <div className="text-center space-y-8">
              {/* Logo Section */}
              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 rounded-2xl flex items-center justify-center relative shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <img src="/logo.svg" alt="FarmaBot" className="w-14 h-14" />
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                      <span className="text-white text-sm font-bold">+</span>
                    </div>
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur opacity-30 animate-pulse"></div>
                </div>
                <div className="text-left">
                  <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 mb-2">
                    FarmaBot
                  </h1>
                  <p className="text-emerald-600 text-lg font-medium flex items-center">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Tu farmacia inteligente
                  </p>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                <Image
                  src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600&h=400&fit=crop"
                  alt="Familia feliz usando FarmaBot"
                  width={600}
                  height={400}
                  className="relative rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
              </div>

              {/* Features Section */}
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-emerald-800 mb-2">¿Por qué elegir FarmaBot?</h2>
                  <p className="text-emerald-600 text-lg">La experiencia farmacéutica del futuro</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Heart, title: "Cuidado Personal", desc: "Atención personalizada con IA", color: "from-pink-500 to-rose-500" },
                    { icon: Truck, title: "Entrega Rápida", desc: "En 1-3 horas a tu puerta", color: "from-blue-500 to-cyan-500" },
                    { icon: Shield, title: "100% Seguro", desc: "Autorizado por ANMAT", color: "from-emerald-500 to-green-500" },
                    { icon: Clock, title: "24/7 Disponible", desc: "Siempre aquí para ti", color: "from-purple-500 to-indigo-500" }
                  ].map((feature, index) => (
                    <div 
                      key={index}
                      className="group bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/50 hover:bg-white/80 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="font-bold text-emerald-800 mb-2 text-lg">{feature.title}</h3>
                      <p className="text-emerald-600 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Trust Indicators */}
                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/50">
                  <div className="flex items-center justify-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                      <span className="text-emerald-700 font-medium">+10,000 usuarios</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="text-emerald-700 font-medium">4.9/5 estrellas</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Enhanced Login Form */}
          <div className="w-full max-w-md mx-auto animate-slide-in-right">
            <Card className="border-0 bg-white/80 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              {/* Card Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/90 to-white/70"></div>
              <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-200 to-green-200 rounded-full opacity-30 blur-3xl"></div>
              
              <div className="relative z-10">
                <CardHeader className="text-center pb-8 pt-8">
                  {/* Mobile Logo */}
                  <div className="flex items-center justify-center mb-6 lg:hidden">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center relative shadow-xl">
                        <img src="/logo.svg" alt="FarmaBot" className="w-12 h-12" />
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></div>
                      </div>
                      <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur opacity-30"></div>
                    </div>
                  </div>

                  <CardTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-teal-700 mb-2">
                    ¡Bienvenido de vuelta!
                  </CardTitle>
                  <CardDescription className="text-emerald-600 text-lg">
                    Inicia sesión para acceder a tu cuenta de FarmaBot
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6 px-8 pb-8">
                  <form onSubmit={handleLogin} className="space-y-6">
                    {/* Username Field */}
                    <div className="space-y-2">
                      <Label htmlFor="username" className="text-emerald-800 font-semibold text-sm">
                        Usuario
                      </Label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-500 w-5 h-5 group-focus-within:text-emerald-600 transition-colors" />
                        <Input
                          id="username"
                          type="text"
                          placeholder="Ingresa tu usuario"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="pl-12 h-12 border-2 border-emerald-200 focus:border-emerald-400 bg-white/70 backdrop-blur-sm rounded-xl text-emerald-900 placeholder:text-emerald-400 transition-all duration-300 focus:shadow-lg focus:shadow-emerald-200/50"
                          required
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-emerald-800 font-semibold text-sm">
                        Contraseña
                      </Label>
                      <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-500 w-5 h-5 group-focus-within:text-emerald-600 transition-colors" />
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Ingresa tu contraseña"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-12 pr-12 h-12 border-2 border-emerald-200 focus:border-emerald-400 bg-white/70 backdrop-blur-sm rounded-xl text-emerald-900 placeholder:text-emerald-400 transition-all duration-300 focus:shadow-lg focus:shadow-emerald-200/50"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-emerald-500 hover:text-emerald-700 transition-colors p-1 rounded-lg hover:bg-emerald-50"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                      <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-xl p-4 animate-shake">
                        <p className="text-red-700 text-sm text-center font-medium">{error}</p>
                      </div>
                    )}

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Checkbox 
                          id="remember" 
                          checked={rememberMe} 
                          onCheckedChange={setRememberMe}
                          className="border-2 border-emerald-300 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                        />
                        <Label htmlFor="remember" className="text-sm text-emerald-700 cursor-pointer font-medium">
                          Recordarme
                        </Label>
                      </div>
                      <Button variant="link" className="text-emerald-600 hover:text-emerald-800 p-0 h-auto font-medium">
                        ¿Olvidaste tu contraseña?
                      </Button>
                    </div>

                    {/* Login Button */}
                    <Button
                      type="submit"
                      className="w-full h-14 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 hover:from-emerald-600 hover:via-green-600 hover:to-teal-600 transition-all duration-300 text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 rounded-xl relative overflow-hidden group"
                      disabled={isLoading}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {isLoading ? (
                        <div className="flex items-center space-x-3">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Iniciando sesión...</span>
                        </div>
                      ) : (
                        <span className="flex items-center justify-center space-x-2">
                          <span>Iniciar Sesión</span>
                          <Sparkles className="w-5 h-5" />
                        </span>
                      )}
                    </Button>
                  </form>

                  {/* Register Link */}
                  <div className="text-center">
                    <p className="text-emerald-700">
                      ¿No tienes cuenta?{" "}
                      <Button variant="link" className="text-emerald-600 hover:text-emerald-800 p-0 h-auto font-bold">
                        Regístrate aquí
                      </Button>
                    </p>
                  </div>

                  {/* Demo Credentials */}
                  <div className="bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-200 rounded-xl p-6">
                    <h4 className="font-bold text-emerald-800 mb-3 flex items-center">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Datos de prueba:
                    </h4>
                    <div className="text-sm text-emerald-700 space-y-2">
                      <div className="flex items-center justify-between bg-white/50 rounded-lg p-2">
                        <strong>Usuario:</strong>
                        <code className="bg-emerald-100 px-2 py-1 rounded text-emerald-800">admin</code>
                      </div>
                      <div className="flex items-center justify-between bg-white/50 rounded-lg p-2">
                        <strong>Contraseña:</strong>
                        <code className="bg-emerald-100 px-2 py-1 rounded text-emerald-800">admin</code>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>

            {/* Back Button */}
            <div className="text-center mt-8">
              <Link href="/">
                <Button variant="ghost" className="text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 transition-all duration-300 rounded-xl px-6 py-3">
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Volver al inicio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
