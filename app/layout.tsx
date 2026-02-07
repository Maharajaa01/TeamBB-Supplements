import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'
import { CartProvider } from './context/CartContext'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Team BB Supplements',
  description: 'Premium fitness supplements and nutrition products',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <CartProvider>
          <Navigation />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
