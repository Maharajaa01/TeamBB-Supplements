'use client'

import React from "react"

import { useRouter, useSearchParams } from 'next/navigation'
import { categories } from '@/lib/mockData'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

export default function ProductFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const currentCategory = searchParams.get('category')

  const handleCategoryClick = (category: string | null) => {
    const params = new URLSearchParams(searchParams)
    if (category) {
      params.set('category', category)
    } else {
      params.delete('category')
    }
    router.push(`/shop?${params.toString()}`)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams(searchParams)
    if (search) {
      params.set('search', search)
    } else {
      params.delete('search')
    }
    router.push(`/shop?${params.toString()}`)
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Search</h3>
        <form onSubmit={handleSearch} className="space-y-2">
          <Input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
          <Button type="submit" className="w-full">
            Search
          </Button>
        </form>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Categories</h3>
        <div className="space-y-2">
          <button
            onClick={() => handleCategoryClick(null)}
            className={`block w-full text-left px-3 py-2 rounded transition ${
              !currentCategory
                ? 'bg-accent text-accent-foreground'
                : 'hover:bg-muted'
            }`}
          >
            All Products
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`block w-full text-left px-3 py-2 rounded transition ${
                currentCategory === category
                  ? 'bg-accent text-accent-foreground'
                  : 'hover:bg-muted'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Stock Filter */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Availability</h3>
        <button className="block w-full text-left px-3 py-2 rounded hover:bg-muted transition">
          In Stock Only
        </button>
      </div>
    </div>
  )
}
