'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ShopBannerCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  const banners = [
    {
      image: '/gym-athlete-1.jpg',
      title: 'Ultimate Protein Power',
      description: 'Build stronger muscles with our premium protein line',
    },
    {
      image: '/gym-athlete-2.jpg',
      title: 'Peak Performance',
      description: 'Maximize your workouts with advanced supplements',
    },
    {
      image: '/gym-athlete-3.jpg',
      title: 'Recovery & Strength',
      description: 'Recover faster and train harder with our scientifically formulated products',
    },
    {
      image: '/gym-man-brand-1.jpg',
      title: 'Achieve Your Goals',
      description: 'Transform your body with Team BB Supplements',
    },
  ]

  // Auto-play carousel
  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay, banners.length])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setAutoPlay(false)
    setTimeout(() => setAutoPlay(true), 5000)
  }

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % banners.length)
    setAutoPlay(false)
    setTimeout(() => setAutoPlay(true), 5000)
  }

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + banners.length) % banners.length)
    setAutoPlay(false)
    setTimeout(() => setAutoPlay(true), 5000)
  }

  return (
    <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden group">
      {/* Carousel Container */}
      <div className="relative w-full h-full">
        {banners.map((banner, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={banner.image || "/placeholder.svg"}
              alt={banner.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-pretty">
                {banner.title}
              </h2>
              <p className="text-lg md:text-xl mb-8 max-w-2xl text-pretty">
                {banner.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-black rounded-full p-2 transition opacity-0 group-hover:opacity-100"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-black rounded-full p-2 transition opacity-0 group-hover:opacity-100"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white/50 w-3 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
