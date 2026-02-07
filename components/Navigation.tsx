'use client'

import Link from 'next/link'
import { useCart } from '@/app/context/CartContext'
import { ShoppingCart, Menu, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { categories } from '@/lib/mockData'
import PromoBar from './PromoBar'

export default function Navigation() {
  const { items } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false)
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <PromoBar />
      <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            Team BB
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="hover:opacity-80 transition">
              Shop
            </Link>

            {/* Desktop Category Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:opacity-80 transition">
                Shop by Category
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-card text-foreground rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                {categories.map(category => (
                  <Link
                    key={category}
                    href={`/shop?category=${category}`}
                    className="block px-4 py-2 hover:bg-muted first:rounded-t-lg last:rounded-b-lg transition"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/brands" className="hover:opacity-80 transition">
              Brands
            </Link>
            <Link href="/about" className="hover:opacity-80 transition">
              About
            </Link>
            <Link href="/admin" className="hover:opacity-80 transition">
              Admin
            </Link>
            <Link href="/cart" className="relative flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full w-5 h-5 text-xs flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full w-5 h-5 text-xs flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-primary-foreground/20">
            <div className="px-4 py-3 space-y-2">
              <Link
                href="/shop"
                className="block py-2 hover:opacity-80 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>

              {/* Mobile Category Menu */}
              <div>
                <button
                  onClick={() => setCategoryMenuOpen(!categoryMenuOpen)}
                  className="w-full text-left py-2 flex items-center justify-between hover:opacity-80 transition"
                >
                  Shop by Category
                  <ChevronDown
                    className={`w-4 h-4 transition ${categoryMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {categoryMenuOpen && (
                  <div className="pl-4 space-y-1 bg-primary-foreground/5 rounded py-2">
                    {categories.map(category => (
                      <Link
                        key={category}
                        href={`/shop?category=${category}`}
                        className="block py-1 hover:opacity-80 transition text-sm"
                        onClick={() => {
                          setMobileMenuOpen(false)
                          setCategoryMenuOpen(false)
                        }}
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/brands"
                className="block py-2 hover:opacity-80 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Brands
              </Link>
              <Link
                href="/about"
                className="block py-2 hover:opacity-80 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/admin"
                className="block py-2 hover:opacity-80 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Admin
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
