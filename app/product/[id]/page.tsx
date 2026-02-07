'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Product } from '@/lib/mockData'
import { Button } from '@/components/ui/button'
import { useCart } from '@/app/context/CartContext'
import { ShoppingCart, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const { addItem } = useCart()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${params.id}`)
        const data = await response.json()
        setProduct(data.product)
      } catch (error) {
        console.error('Error fetching product:', error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchProduct()
    }
  }, [params.id])

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity)
      setAddedToCart(true)
      setTimeout(() => setAddedToCart(false), 2000)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div>Loading product...</div>
        </div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link href="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <div className="bg-muted rounded-lg aspect-square flex items-center justify-center text-muted-foreground">
              <span>Product Image</span>
            </div>
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">
                {product.category}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {product.name}
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                {product.description}
              </p>
            </div>

            {/* Price and Stock */}
            <div className="mb-8 pb-8 border-b border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-foreground">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.inStock ? (
                  <span className="text-sm text-green-600 font-semibold">
                    In Stock
                  </span>
                ) : (
                  <span className="text-sm text-red-600 font-semibold">
                    Out of Stock
                  </span>
                )}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            {product.inStock && (
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 border border-border rounded hover:bg-muted transition"
                    >
                      −
                    </button>
                    <span className="text-lg font-semibold w-8 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 border border-border rounded hover:bg-muted transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    onClick={handleAddToCart}
                    className="w-full py-6 text-lg"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
                  </Button>
                  <Link href="/shop" className="block">
                    <Button variant="outline" className="w-full bg-transparent">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* Product Info */}
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Product Benefits
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Premium quality ingredients</li>
                  <li>• Tested for purity and potency</li>
                  <li>• Safe and effective</li>
                  <li>• Trusted by fitness professionals</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16 pt-16 border-t border-border">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            You might also like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-card rounded-lg overflow-hidden border border-border"
              >
                <div className="bg-muted h-40 flex items-center justify-center text-muted-foreground">
                  <span className="text-sm">Product Image</span>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-sm mb-2">Related Product</h4>
                  <p className="text-sm text-muted-foreground">₹999</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
