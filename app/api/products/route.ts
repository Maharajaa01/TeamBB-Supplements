import { mockProducts } from '@/lib/mockData'
import { NextRequest, NextResponse } from 'next/server'
import { isUsingFrappe } from '@/lib/frappe.config'
import { frappeService } from '@/lib/services/frappeService'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get('category')
    const search = searchParams.get('search')?.toLowerCase()

    let products = []

    // Check if using Frappe backend
    if (isUsingFrappe()) {
      try {
        if (category) {
          products = (await frappeService.getProductsByCategory(
            category
          )) as Array<Record<string, unknown>>
        } else if (search) {
          products = (await frappeService.searchProducts(search)) as Array<
            Record<string, unknown>
          >
        } else {
          products = (await frappeService.getProducts()) as Array<
            Record<string, unknown>
          >
        }

        // Transform Frappe data to match our schema
        products = products.map((p: Record<string, unknown>) => ({
          id: p.name,
          name: p.item_name || p.name,
          category: p.item_group || 'Supplements',
          description: p.description || '',
          price: Number(p.standard_rate) || 0,
          featured: false,
        }))
      } catch (frappeError) {
        console.warn('Frappe API error, falling back to mock data:', frappeError)
        // Fallback to mock data if Frappe is unavailable
        products = [...mockProducts]
      }
    } else {
      // Use mock data
      products = [...mockProducts]
    }

    // Apply filters to the products
    let filtered = products

    if (category && !isUsingFrappe()) {
      filtered = filtered.filter(
        (p: Record<string, unknown>) => p.category === category
      )
    }

    if (search) {
      filtered = filtered.filter(
        (p: Record<string, unknown>) =>
          String(p.name).toLowerCase().includes(search) ||
          String(p.description).toLowerCase().includes(search)
      )
    }

    return NextResponse.json({ products: filtered, total: filtered.length })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
