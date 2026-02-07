'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap, Users, Truck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Product } from '@/lib/mockData'

export default function Home() {
  const [featured, setFeatured] = useState<Product[]>([])
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch('/api/products')
        const data = await response.json()
        const featuredProducts = data.products.filter(
          (p: Product) => p.featured
        )
        setFeatured(featuredProducts.slice(0, 4))
      } catch (error) {
        console.error('Error fetching featured products:', error)
      }
    }

    fetchFeatured()
  }, [])

  // Auto-rotate gym images
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage(prev => (prev + 1) % 3)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const gymImages = [
    '/gym-athlete-1.jpg',
    '/gym-athlete-2.jpg',
    '/gym-athlete-3.jpg',
  ]

  return (
    <>
      {/* Hero Section with Interactive Gym Images */}
      <section className="bg-primary text-primary-foreground py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Text Content */}
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-pretty">
                Transform Your Fitness Journey
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl text-pretty">
                Premium supplements and nutrition products designed for athletes
                and fitness enthusiasts. Fuel your body with quality that
                matters.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link href="/shop">
                  <Button size="lg" variant="secondary" className="gap-2">
                    Shop Now <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            {/* Interactive Gym Images */}
            <div className="flex flex-col gap-4">
              <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src={gymImages[activeImage] || "/placeholder.svg"}
                  alt="Gym workout athletes"
                  fill
                  className="object-cover transition-opacity duration-500"
                  priority
                />
              </div>

              {/* Image Navigation Dots */}
              <div className="flex gap-2 justify-center">
                {gymImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === activeImage
                        ? 'bg-secondary w-8'
                        : 'bg-primary-foreground/50 w-2 hover:bg-primary-foreground/75'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Zap className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Premium Quality
              </h3>
              <p className="text-muted-foreground">
                All our products are tested and verified for purity and potency
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Users className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Expert Support
              </h3>
              <p className="text-muted-foreground">
                Get personalized recommendations from fitness professionals
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Truck className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Fast Delivery
              </h3>
              <p className="text-muted-foreground">
                Quick shipping to get your supplements when you need them
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials / Success Stories */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Trusted by Athletes Everywhere
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Rahul Singh',
                role: 'Powerlifter',
                testimonial:
                  'Team BB supplements transformed my strength training. Saw 20kg gains in my deadlift within 3 months!',
                emoji: '💪',
              },
              {
                name: 'Priya Sharma',
                role: 'Fitness Coach',
                testimonial:
                  'I recommend Team BB to all my clients. Quality is unmatched and results are real.',
                emoji: '🏆',
              },
              {
                name: 'Arjun Patel',
                role: 'Bodybuilder',
                testimonial:
                  'Best investment in my fitness journey. The protein quality is outstanding!',
                emoji: '⭐',
              },
            ].map(testimonial => (
              <div
                key={testimonial.name}
                className="bg-background rounded-lg p-6 border border-border hover:shadow-lg transition transform hover:scale-105"
              >
                <div className="text-4xl mb-4">{testimonial.emoji}</div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {testimonial.testimonial}
                </p>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-accent">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Featured Products
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {featured.map(product => (
                <div
                  key={product.id}
                  className="bg-card rounded-lg overflow-hidden border border-border shadow-sm hover:shadow-md transition"
                >
                  <div className="bg-muted h-40 flex items-center justify-center text-muted-foreground">
                    <span className="text-sm">Product Image</span>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">
                      {product.category}
                    </p>
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-lg font-bold text-accent">
                      ₹{product.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/shop">
                <Button variant="outline">View All Products</Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-accent text-accent-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Level Up?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Start your fitness transformation with our premium supplements
          </p>
          <Link href="/shop">
            <Button size="lg" variant="secondary">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer Info */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Team BB Supplements</h4>
              <p className="text-sm opacity-80">
                Premium fitness supplements for serious athletes
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <Link href="/shop" className="hover:opacity-100 transition">
                    Shop
                  </Link>
                </li>
                <li>
                  <Link href="/brands" className="hover:opacity-100 transition">
                    Brands
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <Link href="/" className="hover:opacity-100 transition">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Admin</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <Link href="/admin" className="hover:opacity-100 transition">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
            <p>© 2026 Team BB Supplements. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
