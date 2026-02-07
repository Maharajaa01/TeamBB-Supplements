'use client'

import { useEffect, useState } from 'react'
import { Order } from '@/lib/mockData'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Copy, ExternalLink } from 'lucide-react'

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('/api/orders')
        const data = await response.json()
        setOrders(data.orders || [])
      } catch (error) {
        console.error('Error fetching orders:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  const filteredOrders =
    filter === 'all'
      ? orders
      : orders.filter(order => order.status === filter)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'shipped':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage all customer orders and send payment links
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Total Orders</p>
            <p className="text-3xl font-bold text-foreground">
              {orders.length}
            </p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Pending</p>
            <p className="text-3xl font-bold text-yellow-600">
              {orders.filter(o => o.status === 'pending').length}
            </p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Confirmed</p>
            <p className="text-3xl font-bold text-blue-600">
              {orders.filter(o => o.status === 'confirmed').length}
            </p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <p className="text-muted-foreground text-sm">Paid</p>
            <p className="text-3xl font-bold text-green-600">
              {orders.filter(o => o.status === 'paid').length}
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6 flex gap-2 flex-wrap">
          {['all', 'pending', 'confirmed', 'paid', 'shipped'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded transition capitalize ${
                filter === status
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-card border border-border text-foreground hover:bg-muted'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        {loading ? (
          <div className="text-center py-12">Loading orders...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No orders found
          </div>
        ) : (
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Order ID
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Customer
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Items
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Payment Link
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, idx) => (
                    <tr
                      key={order.id}
                      className={`border-b border-border ${
                        idx % 2 === 0 ? 'bg-background' : 'bg-muted/30'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">
                        {order.id}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {order.customerName}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {order.email}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">
                        ₹{order.totalAmount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          className={`capitalize ${getStatusColor(order.status)}`}
                          variant="secondary"
                        >
                          {order.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        <button className="text-accent hover:underline">
                          View ({order.items.length})
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              copyToClipboard(order.paymentLink || '', order.id)
                            }
                            className="p-2 hover:bg-muted rounded transition text-muted-foreground hover:text-foreground"
                            title="Copy payment link"
                          >
                            {copied === order.id ? (
                              <span className="text-xs text-green-600">
                                Copied!
                              </span>
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                          {order.paymentLink && (
                            <a
                              href={order.paymentLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 hover:bg-muted rounded transition text-muted-foreground hover:text-foreground"
                              title="Open payment link"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded p-4 text-sm text-blue-900">
          <p className="font-semibold mb-2">How to manage orders:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Click the copy button to copy the payment link</li>
            <li>Share the link with customers via email or WhatsApp</li>
            <li>Once payment is received, mark order as paid</li>
            <li>Update status as orders progress through fulfillment</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
