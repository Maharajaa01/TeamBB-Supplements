'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Award, Heart, Zap, Target } from 'lucide-react'

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-pretty">
            About Team BB Supplements
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 text-pretty">
            Dedicated to fueling athletes and fitness enthusiasts with premium
            nutrition and supplements since day one.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                At Team BB Supplements, we believe that quality nutrition is the
                foundation of athletic performance and fitness success. Our
                mission is to provide premium-quality supplements that help you
                achieve your fitness goals faster and smarter.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We carefully source every product, ensuring they meet our
                rigorous standards for purity, potency, and effectiveness. Your
                success is our success.
              </p>
            </div>
            <div className="bg-muted rounded-lg h-72 flex items-center justify-center text-muted-foreground">
              <span className="text-center">
                <div className="text-4xl mb-2">💪</div>
                <span>Fitness First Philosophy</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-card">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-background rounded-lg p-6 text-center border border-border">
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-accent" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg">Quality</h3>
              <p className="text-muted-foreground text-sm">
                We never compromise on product quality or ingredient purity
              </p>
            </div>

            <div className="bg-background rounded-lg p-6 text-center border border-border">
              <div className="flex justify-center mb-4">
                <Zap className="w-12 h-12 text-accent" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg">
                Performance
              </h3>
              <p className="text-muted-foreground text-sm">
                Every product is tested and proven to deliver real results
              </p>
            </div>

            <div className="bg-background rounded-lg p-6 text-center border border-border">
              <div className="flex justify-center mb-4">
                <Heart className="w-12 h-12 text-accent" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg">Trust</h3>
              <p className="text-muted-foreground text-sm">
                Your health matters to us. We stand behind every product
              </p>
            </div>

            <div className="bg-background rounded-lg p-6 text-center border border-border">
              <div className="flex justify-center mb-4">
                <Target className="w-12 h-12 text-accent" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg">Goals</h3>
              <p className="text-muted-foreground text-sm">
                We help you reach your fitness goals with science-backed nutrition
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-muted rounded-lg h-72 flex items-center justify-center text-muted-foreground md:order-2">
              <span className="text-center">
                <div className="text-4xl mb-2">🏋️</div>
                <span>Built by Athletes for Athletes</span>
              </span>
            </div>
            <div className="md:order-1">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                Team BB was founded by a group of passionate fitness enthusiasts
                who grew tired of subpar supplements and misleading marketing. We
                decided to create a brand we could trust with our own fitness
                journeys.
              </p>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                Starting from our own gym experience, we've grown into a
                trusted supplier for thousands of athletes across the country.
                What started as a passion project is now our life's mission.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Every day, we work hard to ensure that our customers get the
                best products, best prices, and best service in the industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Why Choose Team BB?
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-accent text-accent-foreground">
                  <span className="text-lg">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">
                  100% Authentic Products
                </h3>
                <p className="text-muted-foreground mt-2">
                  All our products are sourced directly from manufacturers and
                  verified for authenticity
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-accent text-accent-foreground">
                  <span className="text-lg">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">
                  Expert Guidance
                </h3>
                <p className="text-muted-foreground mt-2">
                  Our team includes certified fitness professionals ready to
                  help you choose the right products
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-accent text-accent-foreground">
                  <span className="text-lg">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">
                  Competitive Pricing
                </h3>
                <p className="text-muted-foreground mt-2">
                  Best prices without compromising on quality. Plus regular
                  discounts and special offers
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-accent text-accent-foreground">
                  <span className="text-lg">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">
                  Fast & Reliable Delivery
                </h3>
                <p className="text-muted-foreground mt-2">
                  Quick shipping across the country with secure packaging to
                  ensure products arrive in perfect condition
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-md bg-accent text-accent-foreground">
                  <span className="text-lg">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">
                  Customer Support
                </h3>
                <p className="text-muted-foreground mt-2">
                  Dedicated support team available to answer your questions and
                  resolve issues quickly
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-accent text-accent-foreground">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Thousands of Satisfied Athletes
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Start your fitness journey with premium supplements from Team BB
          </p>
          <Link href="/shop">
            <Button size="lg" variant="secondary">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
