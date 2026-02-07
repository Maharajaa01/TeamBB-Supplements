import { NextRequest, NextResponse } from 'next/server'
import { mockOrders } from '@/lib/mockData'
import { isUsingFrappe } from '@/lib/frappe.config'
import { frappeService } from '@/lib/services/frappeService'

// In-memory storage for new orders (used when not connected to Frappe)
const orders = [...mockOrders]

export async function GET() {
  try {
    if (isUsingFrappe()) {
      try {
        const frappeOrders = await frappeService.getSalesOrders()

        const transformedOrders = frappeOrders.map((order: Record<string, unknown>) => ({
          id: order.name,
          customerName: order.customer_name || order.customer,
          email: order.contact_email || '',
          phone: order.contact_mobile || '',
          items: order.items || [],
          totalAmount: Number(order.rounded_total || order.total) || 0,
          status: order.docstatus === 1 ? 'confirmed' : 'pending',
          paymentLink: `https://payment.example.com/${order.name}`,
          createdAt: order.creation,
        }))

        return NextResponse.json({
          orders: transformedOrders,
          total: transformedOrders.length,
        })
      } catch (frappeError) {
        console.warn('Frappe API error, falling back to mock data:', frappeError)
        return NextResponse.json({ orders, total: orders.length })
      }
    }

    return NextResponse.json({ orders, total: orders.length })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { customerName, email, phone, items, totalAmount } = body

    if (!customerName || !email || !phone || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (isUsingFrappe()) {
      try {
        // Get or create customer in Frappe
        const customer = await frappeService.getOrCreateCustomer(email, customerName)

        // Create Sales Order in Frappe
        const salesOrder = await frappeService.createSalesOrder({
          customer: String(customer.name),
          items: items.map((item: Record<string, unknown>) => ({
            item_code: String(item.product_id || item.id),
            qty: Number(item.quantity),
            rate: Number(item.price),
          })),
          totalAmount,
          customerEmail: email,
          customerPhone: phone,
        })

        const newOrder = {
          id: salesOrder.name,
          customerName,
          email,
          phone,
          items,
          totalAmount,
          status: 'pending',
          paymentLink: `https://payment.example.com/${salesOrder.name}`,
          createdAt: new Date().toISOString(),
        }

        return NextResponse.json({ order: newOrder }, { status: 201 })
      } catch (frappeError) {
        console.warn('Frappe order creation error, using mock order:', frappeError)
        // Fallback to mock order creation
        const orderId = `ORD-${String(orders.length + 1).padStart(3, '0')}`
        const paymentLink = `https://payment.example.com/${orderId}`

        const newOrder = {
          id: orderId,
          customerName,
          email,
          phone,
          items,
          totalAmount,
          status: 'pending' as const,
          paymentLink,
          createdAt: new Date().toISOString(),
        }

        orders.push(newOrder)
        return NextResponse.json({ order: newOrder }, { status: 201 })
      }
    }

    // Use mock order creation
    const orderId = `ORD-${String(orders.length + 1).padStart(3, '0')}`
    const paymentLink = `https://payment.example.com/${orderId}`

    const newOrder = {
      id: orderId,
      customerName,
      email,
      phone,
      items,
      totalAmount,
      status: 'pending' as const,
      paymentLink,
      createdAt: new Date().toISOString(),
    }

    orders.push(newOrder)

    return NextResponse.json({ order: newOrder }, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
