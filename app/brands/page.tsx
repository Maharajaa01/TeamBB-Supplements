'use client'

import React from "react"

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Award, Zap, Shield } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Brand {
  id: string
  name: string
  tagline: string
  description: string
  image: string
  products: number
  specialty: string
  icon: React.ReactNode
}

const brands: Brand[] = [
  {
    id: '1',
    name: 'ProMuscle Elite',
    tagline: 'Maximum Gains, Maximum Results',
    description:
      'Specialized in high-protein supplements and mass gainers. Perfect for serious bodybuilders and strength athletes.',
    image: '/gym-man-brand-1.jpg',
    products: 24,
    specialty: 'Protein & Mass Gain',
    icon: <Award className="w-6 h-6" />,
  },
  {
    id: '2',
    name: 'PowerLift Pro',
    tagline: 'Strength in Every Scoop',
    description:
      'Dedicated to strength athletes with advanced creatine and pre-workout formulas that deliver explosive power.',
    image: '/gym-man-brand-2.jpg',
    products: 18,
    specialty: 'Strength & Power',
    icon: <Zap className="w-6 h-6" />,
  },
  {
    id: '3',
    name: 'Endurance X',
    tagline: 'Go Harder, Go Longer',
    description:
      'Energy and endurance supplements for athletes who demand peak performance. BCAA, amino acids, and recovery products.',
    image: '/gym-man-brand-3.jpg',
    products: 20,
    specialty: 'Endurance & Recovery',
    icon: <Shield className="w-6 h-6" />,
  },
  {
    id: '4',
    name: 'VitaMax Nutrition',
    tagline: 'Complete Health, Complete Performance',
    description:
      'Premium vitamins and minerals for complete nutritional support. Essential for maintaining peak athletic condition.',
    image: '/gym-man-brand-4.jpg',
    products: 22,
    specialty: 'Vitamins & Health',
    icon: <Award className="w-6 h-6" />,
  },
]

export default function BrandsPage() {
  const [hoveredBrand, setHoveredBrand] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % brands.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-pretty">
            Trusted Supplement Brands
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty mb-8">
            We partner with the world's leading supplement manufacturers to bring
            you authentic, high-quality products backed by science and
            athlete-proven results.
          </p>
          <Link href="/shop">
            <Button size="lg" variant="secondary" className="gap-2">
              Shop All Brands <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Brand Showcase */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Featured Brand Spotlight
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-8">
            {/* Image Section */}
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={brands[activeIndex].image || "/placeholder.svg"}
                alt={brands[activeIndex].name}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-3xl font-bold text-white mb-2">
                  {brands[activeIndex].name}
                </h3>
                <p className="text-white/90 italic">
                  {brands[activeIndex].tagline}
                </p>
              </div>
            </div>

            {/* Content Section */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="text-accent">{brands[activeIndex].icon}</div>
                <span className="bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-semibold">
                  {brands[activeIndex].specialty}
                </span>
              </div>

              <h3 className="text-3xl font-bold text-foreground mb-4">
                {brands[activeIndex].name}
              </h3>

              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                {brands[activeIndex].description}
              </p>

              <div className="flex gap-8 mb-8">
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-accent">
                    {brands[activeIndex].products}+
                  </span>
                  <span className="text-muted-foreground text-sm">Products</span>
                </div>
                <div className="w-px bg-border" />
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-accent">9.8/10</span>
                  <span className="text-muted-foreground text-sm">
                    Customer Rating
                  </span>
                </div>
              </div>

              <Link href={`/shop?brand=${brands[activeIndex].name}`}>
                <Button className="w-full gap-2">
                  Explore {brands[activeIndex].name} <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Brand Navigation Dots */}
          <div className="flex gap-3 justify-center">
            {brands.map((brand, index) => (
              <button
                key={brand.id}
                onClick={() => setActiveIndex(index)}
                className={`h-3 rounded-full transition-all ${
                  index === activeIndex
                    ? 'bg-accent w-10'
                    : 'bg-muted w-3 hover:bg-muted-foreground'
                }`}
                aria-label={`View ${brand.name}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* All Brands Grid */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            All Our Partner Brands
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brands.map(brand => (
              <div
                key={brand.id}
                onMouseEnter={() => setHoveredBrand(brand.id)}
                onMouseLeave={() => setHoveredBrand(null)}
                className="bg-background rounded-xl overflow-hidden border border-border hover:border-accent shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-muted">
                  <Image
                    src={brand.image || "/placeholder.svg"}
                    alt={brand.name}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Link href={`/shop?brand=${brand.name}`}>
                      <Button variant="secondary" size="sm">
                        View Products
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-foreground flex-1">
                      {brand.name}
                    </h3>
                    <div className="text-accent">{brand.icon}</div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 italic">
                    {brand.tagline}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                      {brand.specialty}
                    </span>
                    <span className="text-sm font-semibold text-accent">
                      {brand.products}+ Products
                    </span>
                  </div>

                  <Link href={`/shop?brand=${brand.name}`}>
                    <Button
                      variant={hoveredBrand === brand.id ? 'default' : 'outline'}
                      className="w-full transition-all"
                    >
                      Shop Now
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why These Brands Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Why We Choose These Brands
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Third-Party Tested',
                description:
                  'Every product is independently tested for purity, potency, and safety by certified laboratories.',
              },
              {
                title: 'Science-Backed Formulas',
                description:
                  'All formulations are based on peer-reviewed research and created by sports nutrition experts.',
              },
              {
                title: 'Athlete-Trusted',
                description:
                  'Used by professional athletes, bodybuilders, and fitness competitors worldwide. Results proven.',
              },
              {
                title: 'Quality Ingredients',
                description:
                  'Only premium-grade ingredients sourced from certified suppliers with strict quality standards.',
              },
              {
                title: 'Fast Absorption',
                description:
                  'Advanced formulations designed for maximum bioavailability and quick results when you need them.',
              },
              {
                title: '100% Authentic',
                description:
                  'Direct partnerships with manufacturers ensure complete authenticity and freshness of products.',
              },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold">
                    ✓
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Power Your Fitness Goals?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Explore our complete selection of premium supplements from trusted
            brands worldwide.
          </p>
          <Link href="/shop">
            <Button size="lg" variant="secondary" className="gap-2">
              Shop All Products <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
