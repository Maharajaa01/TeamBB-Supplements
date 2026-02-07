'use client'

import React from "react"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/app/context/CartContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
  })

  if (items.length === 0 && !submitted) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center py-16">
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Your cart is empty
            </h1>
            <p className="text-muted-foreground mb-8">
              Add items to your cart before checking out
            </p>
            <Link href="/shop">
              <Button size="lg">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  if (submitted) {
    return <OrderConfirmationPage />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const orderItems = items.map(item => ({
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        price: item.price,
      }))

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          items: orderItems,
          totalAmount: total,
        }),
      })

      if (!response.ok) throw new Error('Failed to create order')

      const data = await response.json()
      clearCart()
      setSubmitted(true)

      // Store order info for confirmation page
      sessionStorage.setItem('lastOrder', JSON.stringify(data.order))
    } catch (error) {
      console.error('Error submitting order:', error)
      alert('Failed to submit order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">
                Delivery Information
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <Label htmlFor="name" className="block mb-2 font-semibold">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        customerName: e.target.value,
                      })
                    }
                    placeholder="Enter your full name"
                    className="w-full"
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="block mb-2 font-semibold">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="your@email.com"
                    className="w-full"
                  />
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="phone" className="block mb-2 font-semibold">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+91-9876543210"
                    className="w-full"
                  />
                </div>

                {/* Note */}
                <div className="bg-blue-50 border border-blue-200 rounded p-4 text-sm text-blue-900">
                  After placing your order, you'll receive a payment link via
                  email to complete the payment process.
                </div>

                <div className="flex gap-4 pt-6">
                  <Link href="/cart" className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      Back to Cart
                    </Button>
                  </Link>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-6"
                    size="lg"
                  >
                    {loading ? 'Processing...' : 'Place Order'}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
              <h2 className="font-bold text-lg text-foreground mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.name} x {item.quantity}
                    </span>
                    <span className="font-semibold text-foreground">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mb-4">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-2xl font-bold text-accent">
                  ₹{total.toLocaleString()}
                </span>
              </div>

              <div className="text-xs text-muted-foreground">
                Shipping and taxes will be calculated after order confirmation.
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function OrderConfirmationPage() {
  const [order, setOrder] = useState<any>(null)

  useState(() => {
    const savedOrder = sessionStorage.getItem('lastOrder')
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder))
      sessionStorage.removeItem('lastOrder')
    }
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <div className="inline-block w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-3xl">✓</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Order Placed Successfully!
          </h1>
          <p className="text-muted-foreground">
            Thank you for your order. We'll send you a payment link shortly.
          </p>
        </div>

        {order && (
          <div className="bg-card rounded-lg border border-border p-8 mb-8">
            <h2 className="font-bold text-lg text-foreground mb-4">
              Order Details
            </h2>

            <div className="space-y-3 text-sm mb-6 pb-6 border-b border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID</span>
                <span className="font-semibold text-foreground">
                  {order.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer Name</span>
                <span className="font-semibold text-foreground">
                  {order.customerName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email</span>
                <span className="font-semibold text-foreground">
                  {order.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone</span>
                <span className="font-semibold text-foreground">
                  {order.phone}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-foreground mb-3">Items</h3>
              <div className="space-y-2">
                {order.items?.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.productName} x {item.quantity}
                    </span>
                    <span className="text-foreground">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="flex justify-between">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-accent">
                  ₹{order.totalAmount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-8 text-sm text-blue-900">
          <p className="font-semibold mb-2">Next Steps:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Check your email for a payment link</li>
            <li>Click the link to complete the payment</li>
            <li>Your order will be confirmed and shipped</li>
          </ol>
        </div>

        <Link href="/shop" className="block">
          <Button className="w-full py-6" size="lg">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </main>
  )
}
