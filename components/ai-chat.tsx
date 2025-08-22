"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Send, X, Bot, User, Mic, MicOff, Minimize2, Maximize2 } from "lucide-react"
import Image from "next/image"

interface Message {
  id: number
  text: string
  isBot: boolean
  timestamp: Date
  productSuggestion?: {
    id: number
    name: string
    price: number
    image: string
  }
}

interface AIChatProps {
  isOpen: boolean
  onClose: () => void
  initialProduct?: {
    id: number
    name: string
    price: number
    image: string
  }
  isMinimized?: boolean
  onToggleMinimize?: () => void
}

export function AIChat({ isOpen, onClose, initialProduct, isMinimized, onToggleMinimize }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: 1,
        text: initialProduct
          ? `¡Hola! Veo que estás interesado en ${initialProduct.name}. ¿En qué puedo ayudarte con este producto?`
          : "¡Hola! Soy tu asistente farmacéutico inteligente. ¿En qué puedo ayudarte hoy? Puedes preguntarme sobre medicamentos, síntomas, o cualquier consulta de salud.",
        isBot: true,
        timestamp: new Date(),
      }
      setMessages([welcomeMessage])
    }
  }, [isOpen, initialProduct])

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputText("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputText)
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse.text,
        isBot: true,
        timestamp: new Date(),
        productSuggestion: botResponse.productSuggestion,
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const generateBotResponse = (userInput: string) => {
    const input = userInput.toLowerCase()

    if (input.includes("dolor de cabeza") || input.includes("cefalea") || input.includes("migraña")) {
      return {
        text: "Para el dolor de cabeza, te recomiendo analgésicos como el Ibuprofeno o Paracetamol. El Ibuprofeno es especialmente efectivo para dolores con componente inflamatorio. ¿Tienes alguna alergia o condición médica que deba considerar?",
        productSuggestion: {
          id: 1,
          name: "Ibuprofeno 600mg",
          price: 2850,
          image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop",
        },
      }
    }

    if (input.includes("gripe") || input.includes("resfriado") || input.includes("fiebre")) {
      return {
        text: "Para síntomas de gripe y resfriado, te sugiero un analgésico-antipirético como el Paracetamol para la fiebre y dolores. También es importante mantenerse hidratado y descansar. ¿Tienes otros síntomas como congestión nasal?",
        productSuggestion: {
          id: 7,
          name: "Paracetamol 500mg",
          price: 1850,
          image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=100&h=100&fit=crop",
        },
      }
    }

    if (input.includes("alergia") || input.includes("picazón") || input.includes("urticaria")) {
      return {
        text: "Para síntomas alérgicos, los antihistamínicos como la Loratadina son muy efectivos. No causan somnolencia y tienen acción prolongada. ¿Los síntomas son recientes o tienes alergias conocidas?",
        productSuggestion: {
          id: 10,
          name: "Loratadina 10mg",
          price: 2100,
          image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=100&h=100&fit=crop",
        },
      }
    }

    if (input.includes("digestión") || input.includes("acidez") || input.includes("estómago")) {
      return {
        text: "Para problemas digestivos y acidez, el Omeprazol es muy efectivo. Reduce la producción de ácido gástrico. Se recomienda tomarlo en ayunas. ¿Los síntomas son frecuentes o esporádicos?",
        productSuggestion: {
          id: 4,
          name: "Omeprazol 20mg",
          price: 4500,
          image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=100&h=100&fit=crop",
        },
      }
    }

    if (initialProduct && (input.includes("dosis") || input.includes("como tomar") || input.includes("uso"))) {
      return {
        text: `Para ${initialProduct.name}, la dosis habitual es de 1 comprimido cada 8 horas con alimentos. No exceder 3 comprimidos por día. Es importante tomarlo con comida para evitar molestias gástricas. ¿Tienes alguna condición médica especial?`,
      }
    }

    if (input.includes("precio") || input.includes("costo") || input.includes("cuanto cuesta")) {
      return {
        text: initialProduct
          ? `El precio de ${initialProduct.name} es de $${initialProduct.price.toLocaleString()}. Tenemos ofertas especiales y descuentos por cantidad. ¿Te gustaría conocer nuestras promociones actuales?`
          : "Los precios varían según el producto. ¿Hay algún medicamento específico por el que preguntas? Puedo darte información detallada sobre precios y ofertas disponibles.",
      }
    }

    // Respuesta genérica
    return {
      text: "Entiendo tu consulta. Como asistente farmacéutico, puedo ayudarte con información sobre medicamentos, síntomas comunes, dosis recomendadas y productos disponibles. ¿Podrías ser más específico sobre lo que necesitas? Por ejemplo, puedes preguntarme sobre dolor de cabeza, gripe, alergias, o cualquier medicamento en particular.",
    }
  }

  const handleVoiceInput = () => {
    setIsListening(!isListening)
    // Simulate voice recognition
    if (!isListening) {
      setTimeout(() => {
        setInputText("Tengo dolor de cabeza, ¿qué me recomiendas?")
        setIsListening(false)
      }, 3000)
    }
  }

  if (!isOpen) return null

  return (
    <div
      className={`fixed ${isMinimized ? "bottom-4 right-4 w-80 h-16" : "top-0 right-0 w-96 h-full"} bg-white border-l border-green-100 shadow-2xl z-50 flex flex-col transition-all duration-300`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold">FarmaBot IA</h3>
            {!isMinimized && <p className="text-xs text-green-100">Tu asistente farmacéutico</p>}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {onToggleMinimize && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleMinimize}
              className="text-white hover:bg-white/20 w-8 h-8 p-0"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20 w-8 h-8 p-0">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-green-50 to-white">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.isBot
                      ? "bg-white border border-green-100 text-green-800"
                      : "bg-gradient-to-r from-green-500 to-emerald-600 text-white"
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.isBot && <Bot className="w-4 h-4 mt-1 text-green-600 flex-shrink-0" />}
                    <div className="flex-1">
                      <p className="text-sm">{message.text}</p>
                      {message.productSuggestion && (
                        <Card className="mt-3 border-green-200">
                          <CardContent className="p-3">
                            <div className="flex items-center space-x-3">
                              <Image
                                src={message.productSuggestion.image || "/placeholder.svg"}
                                alt={message.productSuggestion.name}
                                width={40}
                                height={40}
                                className="rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <h4 className="font-medium text-green-800 text-sm">{message.productSuggestion.name}</h4>
                                <p className="text-green-600 text-sm">
                                  ${message.productSuggestion.price.toLocaleString()}
                                </p>
                              </div>
                              <Button
                                size="sm"
                                className="bg-green-500 hover:bg-green-600 text-xs"
                                onClick={() => (window.location.href = `/products/${message.productSuggestion.id}`)}
                              >
                                Ver
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                    {!message.isBot && <User className="w-4 h-4 mt-1 flex-shrink-0" />}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-green-100 text-green-800 px-4 py-2 rounded-2xl">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4 text-green-600" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-green-100 bg-white">
            {isListening && (
              <div className="mb-3 p-2 bg-green-100 rounded-lg border border-green-200 animate-pulse">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <span className="text-green-700 text-sm ml-2">Escuchando...</span>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleVoiceInput}
                className={`border-green-200 ${isListening ? "bg-red-50 text-red-600" : "text-green-600"}`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </Button>

              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Escribe tu consulta..."
                className="flex-1 border-green-200 focus:border-green-400"
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              />

              <Button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              {["Dolor de cabeza", "Gripe y resfriado", "Problemas digestivos", "Alergias"].map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  size="sm"
                  onClick={() => setInputText(suggestion)}
                  className="text-xs border-green-200 text-green-600 hover:bg-green-50"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
