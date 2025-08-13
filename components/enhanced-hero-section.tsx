"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { siteContent } from "@/lib/data/content"
import { Sparkles, Heart, Star } from "lucide-react"
import { useState, useEffect } from "react"

const heroImages = [
  {
    url: "/home/home_pic1.jpg",
    text: "Bridal Mehendi Specialist",
  },
  {
    url: "/home/home_pic2.jpg",
    text: "Traditional Henna Art",
  },
  {
    url: "/home/home_pic3.jpg",
    text: "Modern Mehendi Designs",
  },
  {
    url: "/home/home_pic4.webp",
    text: "Intricate Hand Art",
  },
]

export function EnhancedHeroSection() {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-rose-300 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-pink-300 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-purple-300 rounded-full blur-2xl animate-pulse delay-500"></div>
        <div className="absolute top-1/4 right-1/3 w-20 h-20 bg-rose-400 rounded-full blur-2xl animate-pulse delay-700"></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Sparkles className="absolute top-20 left-1/4 w-6 h-6 text-rose-300 animate-float delay-300" />
        <Heart className="absolute top-1/3 right-1/4 w-5 h-5 text-pink-300 animate-float delay-700" />
        <Star className="absolute bottom-1/3 left-1/3 w-4 h-4 text-purple-300 animate-float delay-500" />
        <Sparkles className="absolute bottom-20 right-1/3 w-5 h-5 text-rose-300 animate-float delay-1000" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* TEXT SECTION */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-6">
              {/* "Welcome to" */}
              <p className="text-4xl sm:text-5xl md:text-5xl text-rose-500 font-semibold animate-fade-in-up">
                Welcome to
              </p>

              {/* Main Heading */}
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-gray-800 leading-tight">
                Creative Mehndi Designs
              </h1>

              {/* Subtitle */}
              <p className="font-serif text-4xl sm:text-5xl md:text-5xl text-rose-600 font-medium slide-up stagger-4 animate-pulse-text">
                JUST FOR YOU !
              </p>
            </div>

            <div className="pt-4 scale-in stagger-5">
              <Button
                asChild
                className="mehendi-primary hover:bg-rose-500 text-white px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl btn-animate hover-glow transform hover:scale-105 transition-all duration-300 animate-button-glow"
              >
                <Link href="/services">{siteContent.hero.buttonText}</Link>
              </Button>
            </div>
          </div>

          {/* IMAGE SECTION */}
          <div className="relative rotate-in">
            <div
              className="
                relative w-full max-w-[900px] 
                h-[300px] sm:h-[400px] lg:h-[650px] 
                mx-auto overflow-hidden rounded-xl shadow-2xl 
                lg:translate-x-6 lg:-translate-y-6  /* Shift right & up on laptop */
              "
            >
              <div className="relative w-full h-full">
                {heroImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      index === currentImage ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src={image.url || "/placeholder.svg"}
                      alt={`Mehendi Design ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 right-8">
                      <h3 className="text-rose-100 text-xl sm:text-2xl font-bold font-serif animate-slide-up drop-shadow-lg">
                        {image.text}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentImage
                        ? "bg-white scale-125"
                        : "bg-white/50 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
