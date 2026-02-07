import { mockProducts } from '@/lib/mockData'
import { NextRequest, NextResponse } from 'next/server'
import { isUsingFrappe } from '@/lib/frappe.config'
import { frappeService } from '@/lib/services/frappeService'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    let product

    // Check if using Frappe backend
    if (isUsingFrappe()) {
      try {
        const frappeProduct = await frappeService.getProduct(id)

        // Transform Frappe data to match our schema
        product = {
          id: frappeProduct.name,
          name: frappeProduct.item_name || frappeProduct.name,
          category: frappeProduct.item_group || 'Supplements',
          description: frappeProduct.description || '',
          price: Number(frappeProduct.standard_rate) || 0,
          featured: false,
          stock: Number(frappeProduct.stock_qty) || 0,
        }
      } catch (frappeError) {
        console.warn('Frappe API error, falling back to mock data:', frappeError)
        product = mockProducts.find(p => p.id === id)
      }
    } else {
      // Use mock data
      product = mockProducts.find(p => p.id === id)
    }

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ product })
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}
