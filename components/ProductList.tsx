'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Product } from '@/lib/mockData'
import { Button } from '@/components/ui/button'
import { useCart } from '@/app/context/CartContext'
import { ShoppingCart } from 'lucide-react'

interface ProductListProps {
  category?: string
  search?: string
}

export default function ProductList({ category, search }: ProductListProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams()
        if (category) params.append('category', category)
        if (search) params.append('search', search)

        const response = await fetch(`/api/products?${params}`)
        const data = await response.json()
        setProducts(data.products || [])
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [category, search])

  if (loading) {
    return <div>Loading products...</div>
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">No products found</p>
        <Link href="/shop">
          <Button>View All Products</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => (
        <div
          key={product.id}
          className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition border border-border"
        >
          {/* Product Image */}
          <Link href={`/product/${product.id}`} className="block">
            <div className="bg-muted h-48 flex items-center justify-center text-muted-foreground overflow-hidden hover:opacity-80 transition">
              <span className="text-sm">Product Image</span>
            </div>
          </Link>

          {/* Product Info */}
          <div className="p-4 space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                {product.category}
              </p>
              <Link href={`/product/${product.id}`}>
                <h3 className="font-semibold text-foreground hover:text-accent transition line-clamp-2">
                  {product.name}
                </h3>
              </Link>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-foreground">
                ₹{product.price.toLocaleString()}
              </span>
              {!product.inStock && (
                <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                  Out of Stock
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <Link href={`/product/${product.id}`} className="flex-1">
                <Button variant="outline" className="w-full bg-transparent">
                  View Details
                </Button>
              </Link>
              <Button
                onClick={() => addItem(product, 1)}
                disabled={!product.inStock}
                className="flex-1"
                size="sm"
              >
                <ShoppingCart className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
