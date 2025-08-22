import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FarmaBot - Tu Farmacia Inteligente con IA",
  description:
    "E-commerce farmacéutico con inteligencia artificial, reconocimiento de voz y entrega rápida. Medicamentos con y sin receta, productos de venta libre y más.",
  keywords: "farmacia, medicamentos, IA, reconocimiento de voz, entrega rápida, recetas médicas",
  generator: 'v0.dev',
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/logo.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
