"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Send, Mic, MicOff, Bot, User, Sparkles, MessageCircle, ArrowLeft, Play, Pause, Volume2, Home, Phone, Clock, Heart, Plus, Image as ImageIcon, FileText, ArrowRight, ShoppingCart } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"
import { AppBar } from "@/components/app-bar"

interface Message {
  id: string
  content: string
  sender: 'user' | 'ai'
  timestamp: Date
  isLoading?: boolean
  audioUrl?: string
  audioBlob?: Blob
  isAudio?: boolean
  duration?: number
  links?: Array<{text: string, url: string}>
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: '¡Hola! Soy tu asistente farmacéutico inteligente. ¿En qué puedo ayudarte hoy? Puedes preguntarme sobre medicamentos, síntomas, o cualquier consulta de salud.',
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState<string | null>(null)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)
  const [audioChunks, setAudioChunks] = useState<Blob[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [cartItems, setCartItems] = useState<any[]>([])
  const [isPharmacySelectorOpen, setIsPharmacySelectorOpen] = useState(false)
  const [selectedPharmacy, setSelectedPharmacy] = useState<any>(null)

  // Cargar carrito del localStorage al iniciar
  useEffect(() => {
    // Limpiar carrito hardcodeado existente
    const savedCart = localStorage.getItem("farmabot_cart")
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        // Solo cargar si no está vacío y no tiene items hardcodeados
        if (Array.isArray(parsedCart) && parsedCart.length > 0) {
          // Verificar si son items hardcodeados (por ejemplo, con IDs específicos)
          const hasHardcodedItems = parsedCart.some((item: any) => 
            item.id === 'ibuprofeno-600mg' || 
            item.id === 'protector-solar-fps50' ||
            item.name === 'Ibuprofeno 600mg' ||
            item.name === 'Protector Solar FPS 50'
          )
          
          if (!hasHardcodedItems) {
            setCartItems(parsedCart)
          } else {
            // Si hay items hardcodeados, limpiar el carrito
            localStorage.removeItem("farmabot_cart")
            setCartItems([])
          }
        } else {
          setCartItems([])
        }
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error)
        localStorage.removeItem("farmabot_cart")
        setCartItems([])
      }
    } else {
      setCartItems([])
    }
  }, [])

  // Función para agregar al carrito
  const addToCart = (product: any) => {
    try {
      console.log('Agregando al carrito:', product)
      
      if (!product || !product.name) {
        console.error('Producto inválido:', product)
        return
      }
      
      // Validar que el precio sea un número válido
      if (typeof product.price !== 'number' || isNaN(product.price)) {
        console.error('Precio inválido:', product.price)
        product.price = 0
      }
      
      const updatedCart = [...cartItems]
      const existingItem = updatedCart.find((item: any) => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += 1
        console.log('Producto existente, cantidad actualizada:', existingItem.quantity)
      } else {
        updatedCart.push({ ...product, quantity: 1 })
        console.log('Nuevo producto agregado al carrito')
      }

      setCartItems(updatedCart)
      localStorage.setItem("farmabot_cart", JSON.stringify(updatedCart))
      console.log('Carrito actualizado:', updatedCart)
      
      // Mostrar notificación de éxito
      const notification = document.createElement('div')
      notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50'
      notification.textContent = `¡${product.name} agregado al carrito!`
      document.body.appendChild(notification)
      
      // Remover notificación después de 3 segundos
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification)
        }
      }, 3000)
    } catch (error) {
      console.error('Error al agregar al carrito:', error)
      alert('Error al agregar el producto al carrito')
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const savedPharmacy = localStorage.getItem("farmabot_pharmacy")
    if (savedPharmacy) {
      setSelectedPharmacy(JSON.parse(savedPharmacy))
    }
  }, [])

  // Cleanup de audio al desmontar
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const handlePharmacySelect = (pharmacy: any) => {
    setSelectedPharmacy(pharmacy)
    localStorage.setItem("farmabot_pharmacy", JSON.stringify(pharmacy))
  }

  // Función para extraer links del contenido
  const extractLinksFromContent = (content: string) => {
    const links: Array<{text: string, url: string}> = []
    
    // Buscar patrones de links como [texto](url)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
    let match
    
    while ((match = linkRegex.exec(content)) !== null) {
      links.push({
        text: match[1],
        url: match[2]
      })
    }
    
    // También buscar URLs directas
    const urlRegex = /(https?:\/\/[^\s]+)/g
    while ((match = urlRegex.exec(content)) !== null) {
      links.push({
        text: "Ver producto",
        url: match[1]
      })
    }
    
    return links
  }

  // Función para procesar contenido y reemplazar links con texto simple
  const processContentForDisplay = (content: string) => {
    // Reemplazar links markdown con texto simple
    let processedContent = content.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    
    // Reemplazar URLs directas con "Ver producto"
    processedContent = processedContent.replace(/(https?:\/\/[^\s]+)/g, 'Ver producto')
    
    return processedContent
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    try {
      console.log('Enviando mensaje de texto a n8n...')
      
      // Enviar directamente a n8n
      const response = await fetch(process.env.NEXT_PUBLIC_AI_WEBHOOK_URL!, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: inputMessage,
          type: 'text',
          context: 'farmacia',
          conversationId: 'conv_001',
          timestamp: new Date().toISOString()
        })
      })

      const data = await response.json()
      console.log('Respuesta de n8n:', data)
      
      // Manejar diferentes estructuras de respuesta de n8n
      let aiResponse = "Gracias por tu consulta. ¿En qué más puedo ayudarte?"
      
      // Manejar la estructura específica de n8n con output.response.part_X
      if (data.output && data.output.response) {
        const responseParts = data.output.response
        // Concatenar todas las partes de la respuesta
        const parts = Object.values(responseParts)
        aiResponse = parts.join(" ")
      } else if (data.response) {
        aiResponse = data.response
      } else if (data.message) {
        aiResponse = data.message
      } else if (data.text) {
        aiResponse = data.text
      } else if (data.content) {
        aiResponse = data.content
      } else if (data.answer) {
        aiResponse = data.answer
      } else if (typeof data === 'string') {
        aiResponse = data
      } else if (data.data && data.data.response) {
        aiResponse = data.data.response
      } else if (data.result && data.result.response) {
        aiResponse = data.result.response
      }
      
      // Extraer links del contenido
      const links = extractLinksFromContent(aiResponse)
      
      // Procesar el contenido para mostrar
      const processedContent = processContentForDisplay(aiResponse)
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: processedContent,
        sender: 'ai',
        timestamp: new Date(),
        links: links.length > 0 ? links : undefined
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Error al comunicarse con la IA:', error)
      
      // Fallback en caso de error
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Lo siento, estoy teniendo problemas técnicos. ¿Podrías intentar de nuevo en unos momentos?",
        sender: 'ai',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])
    }

    setIsTyping(false)
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      })
      
      // Detectar el formato de audio soportado
      let mimeType = 'audio/webm'
      if (!MediaRecorder.isTypeSupported('audio/webm')) {
        if (MediaRecorder.isTypeSupported('audio/mp4')) {
          mimeType = 'audio/mp4'
        } else if (MediaRecorder.isTypeSupported('audio/ogg')) {
          mimeType = 'audio/ogg'
        } else {
          mimeType = 'audio/wav'
        }
      }
      
      console.log('Formato de audio soportado:', mimeType)
      
      // Crear el MediaRecorder sin especificar mimeType si no es soportado
      let recorder: MediaRecorder
      try {
        recorder = new MediaRecorder(stream, { mimeType })
      } catch (error) {
        console.log('Error al crear MediaRecorder con mimeType, intentando sin especificar...')
        recorder = new MediaRecorder(stream)
      }
      
      const chunks: Blob[] = []

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data)
        }
      }

      recorder.onstop = async () => {
        // Usar el tipo real del blob si está disponible
        const actualType = chunks.length > 0 ? chunks[0].type : mimeType
        const audioBlob = new Blob(chunks, { type: actualType })
        
        console.log('Audio grabado:', {
          size: audioBlob.size,
          type: audioBlob.type,
          chunks: chunks.length
        })

        // Crear el mensaje directamente sin verificación previa
        const userMessage: Message = {
          id: Date.now().toString(),
          content: "Mensaje de voz",
          sender: 'user',
          timestamp: new Date(),
          audioBlob: audioBlob, // Guardar el blob directamente
          isAudio: true,
          duration: Math.ceil(audioBlob.size / 1000) // Estimación aproximada
        }

        setMessages(prev => [...prev, userMessage])
        setIsTyping(true)

        // Enviar el audio directamente a n8n
        try {
          console.log('Enviando audio a n8n...', {
            size: audioBlob.size,
            type: audioBlob.type,
            duration: Math.ceil(audioBlob.size / 1000)
          })
          
          const formData = new FormData()
          formData.append('audio', audioBlob, 'audio.webm')
          formData.append('type', 'audio')
          formData.append('context', 'farmacia')
          formData.append('conversationId', 'conv_001')
          formData.append('timestamp', new Date().toISOString())

          const response = await fetch(process.env.NEXT_PUBLIC_AI_WEBHOOK_URL!, {
            method: 'POST',
            body: formData
          })

          const data = await response.json()
          console.log('Respuesta de n8n (audio):', data)
          
          // Manejar diferentes estructuras de respuesta de n8n para audio
          let aiResponse = "He recibido tu mensaje de voz. Te ayudo con tu consulta."
          
          // Manejar la estructura específica de n8n con output.response.part_X
          if (data.output && data.output.response) {
            const responseParts = data.output.response
            // Concatenar todas las partes de la respuesta
            const parts = Object.values(responseParts)
            aiResponse = parts.join(" ")
          } else if (data.response) {
            aiResponse = data.response
          } else if (data.message) {
            aiResponse = data.message
          } else if (data.text) {
            aiResponse = data.text
          } else if (data.content) {
            aiResponse = data.content
          } else if (data.answer) {
            aiResponse = data.answer
          } else if (typeof data === 'string') {
            aiResponse = data
          } else if (data.data && data.data.response) {
            aiResponse = data.data.response
          } else if (data.result && data.result.response) {
            aiResponse = data.result.response
          } else if (data.transcription) {
            aiResponse = `Transcripción: "${data.transcription}". ${data.response || "Te ayudo con tu consulta."}`
          }
          
          // Extraer links del contenido
          const links = extractLinksFromContent(aiResponse)
          
          // Procesar el contenido para mostrar
          const processedContent = processContentForDisplay(aiResponse)
          
          const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: processedContent,
            sender: 'ai',
            timestamp: new Date(),
            links: links.length > 0 ? links : undefined
          }
          setMessages(prev => [...prev, aiMessage])
        } catch (error) {
          console.error('Error al enviar audio al webhook:', error)
          // Fallback en caso de error
          const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: "He recibido tu mensaje de voz. Te ayudo con tu consulta.",
            sender: 'ai',
            timestamp: new Date()
          }
          setMessages(prev => [...prev, aiMessage])
        }

        setIsTyping(false)
        stream.getTracks().forEach(track => track.stop())
      }

      setMediaRecorder(recorder)
      setAudioChunks(chunks)
      recorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error('Error al acceder al micrófono:', error)
      alert('No se pudo acceder al micrófono. Verifica los permisos.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop()
      setIsRecording(false)
    }
  }

  const handleVoiceInput = () => {
    if (isRecording) {
      stopRecording()
    } else {
      startRecording()
    }
  }

  const playAudio = (messageId: string) => {
    if (audioRef.current) {
      audioRef.current.pause()
    }

    // Encontrar el mensaje con el audio
    const message = messages.find(m => m.id === messageId)
    if (!message || !message.audioBlob) {
      console.error('No se encontró el audio para reproducir')
      return
    }

    // Crear URL del blob en el momento de reproducir
    const audioUrl = URL.createObjectURL(message.audioBlob)
    const audio = new Audio(audioUrl)
    audioRef.current = audio
    
    audio.onplay = () => setIsPlaying(messageId)
    audio.onended = () => {
      setIsPlaying(null)
      URL.revokeObjectURL(audioUrl) // Liberar la URL después de reproducir
    }
    audio.onpause = () => {
      setIsPlaying(null)
      URL.revokeObjectURL(audioUrl) // Liberar la URL si se pausa
    }
    audio.onerror = (e) => {
      console.error('Error al reproducir audio:', e)
      setIsPlaying(null)
      URL.revokeObjectURL(audioUrl) // Liberar la URL en caso de error
      alert('Error al reproducir el audio. Intenta grabar de nuevo.')
    }
    
    console.log('Reproduciendo audio:', {
      size: message.audioBlob.size,
      type: message.audioBlob.type,
      url: audioUrl
    })
    
    audio.play().catch(error => {
      console.error('Error al reproducir audio:', error)
      setIsPlaying(null)
      URL.revokeObjectURL(audioUrl)
      alert('Error al reproducir el audio. Intenta grabar de nuevo.')
    })
  }

  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(null)
    }
  }

  const quickSuggestions = [
    "Dolor de cabeza",
    "Gripe y resfriado", 
    "Problemas digestivos",
    "Alergias",
    "Dolor de garganta",
    "Fiebre"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <AppBar
        cartItems={cartItems.reduce((total, item) => total + item.quantity, 0)}
        onOpenAI={() => {}}
        onOpenPharmacySelector={() => setIsPharmacySelectorOpen(true)}
        selectedPharmacy={selectedPharmacy}
      />

      <div className="w-full h-screen flex flex-col">
        {/* Header del chat */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2 text-white hover:text-green-100 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="text-base font-semibold">Volver al inicio</span>
            </Link>
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">FarmaBot IA</h1>
              <p className="text-green-100 text-sm">Tu asistente farmacéutico inteligente</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
              <span className="text-white font-medium text-sm">IA Activa</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
              <Clock className="w-3 h-3 text-white" />
              <span className="text-white font-medium text-sm">24/7</span>
            </div>
            <Badge className="bg-white/20 text-white border-white/30 text-xs px-3 py-1">
              <Sparkles className="w-3 h-3 mr-1" />
              IA Inteligente
            </Badge>
          </div>
        </div>

        {/* Área de mensajes con scroll */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="space-y-6 max-w-4xl mx-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-start space-x-4 ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'user' 
                        ? 'bg-green-500' 
                        : 'bg-gradient-to-r from-green-500 to-emerald-600'
                    }`}>
                      {message.sender === 'user' ? (
                        <User className="w-6 h-6 text-white" />
                      ) : (
                        <Bot className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div className={`rounded-2xl px-6 py-4 shadow-lg ${
                      message.sender === 'user'
                        ? 'bg-green-500 text-white'
                        : 'bg-white text-gray-800 border border-gray-200'
                    }`}>
                      {message.isAudio ? (
                        <div className="flex items-center space-x-4">
                          <Button
                            variant="ghost"
                            size="lg"
                            onClick={() => isPlaying === message.id ? pauseAudio() : playAudio(message.id)}
                            className={`w-12 h-12 p-0 rounded-full ${
                              message.sender === 'user' 
                                ? 'text-green-100 hover:text-white hover:bg-green-600' 
                                : 'text-green-600 hover:text-green-700 hover:bg-green-100'
                            }`}
                          >
                            {isPlaying === message.id ? (
                              <Pause className="w-6 h-6" />
                            ) : (
                              <Play className="w-6 h-6" />
                            )}
                          </Button>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3">
                              <Volume2 className={`w-5 h-5 ${
                                message.sender === 'user' ? 'text-green-100' : 'text-green-600'
                              }`} />
                              <span className="text-lg font-medium">Mensaje de voz</span>
                              {message.duration && (
                                <span className={`text-sm ${
                                  message.sender === 'user' ? 'text-green-100' : 'text-gray-500'
                                }`}>
                                  {message.duration}s
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <p className="text-lg leading-relaxed">{message.content}</p>
                          
                          {/* Productos recomendados */}
                          {message.links && message.links.length > 0 && (
                            <div className="space-y-4 mt-6">
                              <div className="text-lg font-bold text-green-700 mb-4">Productos recomendados:</div>
                              <div className="space-y-4">
                                {message.links.map((link, index) => {
                                  // Determinar el tipo de producto basado en el texto del link y URL
                                  const linkText = link.text.toLowerCase()
                                  const linkUrl = link.url.toLowerCase()
                                  
                                  const isIbuprofeno = linkText.includes('ibuprofeno') || linkUrl.includes('products/1') || linkUrl.includes('ibuprofeno')
                                  const isParacetamol = linkText.includes('paracetamol') || linkUrl.includes('products/2') || linkUrl.includes('paracetamol')
                                  const isOmeprazol = linkText.includes('omeprazol') || linkUrl.includes('products/3') || linkUrl.includes('omeprazol')
                                  
                                  // Seleccionar imagen y datos según el tipo de producto
                                  let productImage = "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=40&h=40&fit=crop" // Ibuprofeno por defecto
                                  let productName = `Producto ${index + 1}`
                                  let productPrice = "$2.850"
                                  let productDescription = "Medicamento de venta libre"
                                  let productUrl = "/products/1" // URL por defecto
                                  
                                  if (isIbuprofeno) {
                                    productImage = "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=40&h=40&fit=crop"
                                    productName = "Ibuprofeno 600mg"
                                    productPrice = "$2.850"
                                    productDescription = "Antiinflamatorio y analgésico"
                                    productUrl = "/products/1"
                                  } else if (isParacetamol) {
                                    productImage = "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=40&h=40&fit=crop"
                                    productName = "Paracetamol 500mg"
                                    productPrice = "$1.850"
                                    productDescription = "Analgésico y antipirético"
                                    productUrl = "/products/2"
                                  } else if (isOmeprazol) {
                                    productImage = "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=40&h=40&fit=crop"
                                    productName = "Omeprazol 20mg"
                                    productPrice = "$4.500"
                                    productDescription = "Protector gástrico"
                                    productUrl = "/products/3"
                                  }
                                  
                                  console.log('Producto detectado:', { productName, productUrl, linkText, linkUrl })
                                  
                                  return (
                                    <div key={index} className="bg-white rounded-2xl border border-green-200 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                                      <div className="flex items-center p-6">
                                        {/* Imagen del producto */}
                                        <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center mr-6 flex-shrink-0">
                                          <Image 
                                            src={productImage}
                                            alt={productName}
                                            width={64}
                                            height={64}
                                            className="w-12 h-12 object-cover rounded-lg"
                                            onError={(e) => {
                                              // Fallback si la imagen no existe
                                              const img = e.currentTarget
                                              const fallback = img.parentElement?.querySelector('.fallback-icon') as HTMLElement
                                              if (img && fallback) {
                                                img.style.display = 'none'
                                                fallback.style.display = 'flex'
                                              }
                                            }}
                                          />
                                          <div className="fallback-icon w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-xl" style={{display: 'none'}}>
                                            💊
                                          </div>
                                        </div>
                                        
                                        {/* Información del producto */}
                                        <div className="flex-1 min-w-0">
                                          <div className="space-y-2">
                                            <h3 className="text-xl font-bold text-gray-800">
                                              {productName}
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                              {productDescription}
                                            </p>
                                            <div className="flex items-center space-x-3">
                                              <span className="text-2xl font-bold text-green-600">
                                                {productPrice}
                                              </span>
                                              <span className="text-sm text-green-500 font-medium bg-green-100 px-3 py-1 rounded-full">
                                                Disponible en stock
                                              </span>
                                            </div>
                                          </div>
                                        </div>
                                        
                                        {/* Botón de acción */}
                                        <div className="ml-6 flex-shrink-0 flex flex-col space-y-2">
                                          <Button
                                            size="lg"
                                            asChild
                                            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm"
                                          >
                                            <a
                                              href={productUrl}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="flex items-center space-x-2"
                                            >
                                              <span>Ver producto</span>
                                              <ArrowRight className="w-3 h-3" />
                                            </a>
                                          </Button>
                                          
                                          <Button
                                            onClick={() => {
                                              // Mejorar el parsing del precio
                                              let numericPrice = 0
                                              if (productPrice) {
                                                const priceString = productPrice.replace(/[^\d,]/g, '').replace(',', '.')
                                                numericPrice = parseFloat(priceString) || 0
                                              }
                                              
                                              // Determinar el ID del producto basado en el tipo
                                              let productId = `product-${index}-${Date.now()}`
                                              if (isIbuprofeno) {
                                                productId = "1"
                                              } else if (isParacetamol) {
                                                productId = "2"
                                              } else if (isOmeprazol) {
                                                productId = "3"
                                              }
                                              
                                              console.log('Precio parseado:', numericPrice, 'de:', productPrice)
                                              console.log('ID del producto:', productId)
                                              
                                              addToCart({
                                                id: productId,
                                                name: productName,
                                                price: numericPrice,
                                                image: productImage,
                                                description: productDescription,
                                                category: 'Medicamentos'
                                              })
                                            }}
                                            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center space-x-2 text-sm"
                                          >
                                            <ShoppingCart className="w-3 h-3" />
                                            <span>Agregar al carrito</span>
                                          </Button>
                                        </div>
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                      <p className={`text-sm mt-4 ${
                        message.sender === 'user' ? 'text-green-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString('es-ES', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-[80%]">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div className="bg-white rounded-2xl px-6 py-4 border border-gray-200">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </div>

        {/* Barra de chat súper grande y prominente */}
        <div className="bg-white border-t border-green-200 p-8">
          {isRecording && (
            <div className="mb-6 p-6 bg-red-50 border border-red-200 rounded-2xl">
              <div className="flex items-center space-x-4">
                <div className="w-6 h-6 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-700 font-bold text-xl">Grabando audio... Haz clic en el micrófono para detener</span>
              </div>
            </div>
          )}
          
          <div className="max-w-6xl mx-auto">
            {/* Barra de chat principal súper grande */}
            <div className="bg-green-500 rounded-3xl p-6 shadow-xl border-2 border-green-600">
              <div className="flex items-center space-x-6">
                {/* Botón de adjuntar */}
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-16 h-16 p-0 rounded-full bg-white hover:bg-green-100 text-green-600 hover:text-green-700 border-2 border-white shadow-md"
                >
                  <Plus className="w-8 h-8" />
                </Button>
                
                {/* Campo de entrada principal súper grande */}
                <div className="flex-1 relative">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Escribe tu consulta aquí..."
                    className="text-2xl py-6 px-8 bg-white border-2 border-white focus:border-green-300 focus:ring-4 focus:ring-green-200 rounded-2xl shadow-lg"
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                </div>
                
                {/* Botones de acción grandes */}
                <div className="flex items-center space-x-4">
                  {/* Botón de micrófono */}
                  <Button
                    variant="ghost"
                    size="lg"
                    onClick={handleVoiceInput}
                    className={`w-16 h-16 p-0 rounded-full bg-white hover:bg-green-100 border-2 border-white shadow-md ${
                      isRecording ? 'text-red-500 animate-pulse border-red-400' : 'text-green-600 hover:text-green-700'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                  </Button>
                  
                  {/* Botón de enviar súper grande */}
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    size="lg"
                    className="w-16 h-16 p-0 bg-white hover:bg-green-100 disabled:bg-gray-300 rounded-full shadow-xl border-2 border-white text-green-600 hover:text-green-700"
                  >
                    <Send className="w-8 h-8" />
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Botones de acción rápida grandes */}
            <div className="flex items-center justify-center space-x-6 mt-8">
              <Button
                variant="outline"
                size="lg"
                className="bg-white hover:bg-green-50 border-2 border-green-500 text-green-700 hover:text-green-800 rounded-2xl px-8 py-4 text-lg font-semibold shadow-md"
              >
                <ImageIcon className="w-6 h-6 mr-3" />
                Ver productos
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white hover:bg-green-50 border-2 border-green-500 text-green-700 hover:text-green-800 rounded-2xl px-8 py-4 text-lg font-semibold shadow-md"
              >
                <FileText className="w-6 h-6 mr-3" />
                Consultas frecuentes
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white hover:bg-green-50 border-2 border-green-500 text-green-700 hover:text-green-800 rounded-2xl px-8 py-4 text-lg font-semibold shadow-md"
              >
                <Heart className="w-6 h-6 mr-3" />
                Cuidado personalizado
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white hover:bg-green-50 border-2 border-green-500 text-green-700 hover:text-green-800 rounded-2xl px-8 py-4 text-lg font-semibold shadow-md"
              >
                <Plus className="w-6 h-6 mr-3" />
                Más opciones
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
