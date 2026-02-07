'use client'

import { X } from 'lucide-react'
import { useState } from 'react'

export default function PromoBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="sticky top-0 z-50 bg-accent text-accent-foreground py-3 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex-1 text-center">
          <p className="text-sm font-semibold">
            🎯 GET 5% OFF ON ALL PRODUCTS - Use checkout for exclusive discounts!
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="p-1 hover:opacity-80 transition ml-4"
          aria-label="Close promo"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
