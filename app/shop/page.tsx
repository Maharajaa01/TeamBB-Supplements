import { Suspense } from 'react'
import ProductList from '@/components/ProductList'
import ShopBannerCarousel from '@/components/ShopBannerCarousel'

export const metadata = {
  title: 'Shop - Team BB Supplements',
  description: 'Browse our premium selection of fitness supplements',
}

interface ShopPageProps {
  searchParams: Promise<{
    category?: string
    search?: string
  }>
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams
  const category = params.category
  const search = params.search

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Banner Carousel */}
        <div className="mb-12">
          <ShopBannerCarousel />
        </div>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Shop Our Products
          </h1>
          <p className="text-muted-foreground">
            Premium supplements and nutrition products for your fitness journey.
            Use the categories in the navigation to filter by type.
          </p>
        </div>

        {/* Product grid - full width */}
        <div>
          <Suspense fallback={<ProductListSkeleton />}>
            <ProductList category={category} search={search} />
          </Suspense>
        </div>
      </div>
    </main>
  )
}

function ProductListSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-card rounded-lg overflow-hidden">
          <div className="bg-muted h-48"></div>
          <div className="p-4 space-y-3">
            <div className="h-4 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-8 bg-muted rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  )
}
