"use client"

import { useState, useEffect } from "react"
import { testimonials } from "@/lib/data/testimonials"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))
    }, 4000) // Change every 4 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-rose-200 to-pink-300 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-br from-orange-200 to-rose-200 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 slide-up">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">What Our Clients Say</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Hear from our satisfied customers about their beautiful mehendi experiences
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Cards */}
          <div className="relative h-96 overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  index === currentIndex
                    ? "opacity-100 translate-x-0"
                    : index < currentIndex
                      ? "opacity-0 -translate-x-full"
                      : "opacity-0 translate-x-full"
                }`}
              >
                <div className="bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border border-rose-200 text-center">
                  {/* Name at top */}
                  <h4 className="font-serif text-2xl font-bold text-gray-800 mb-2">{testimonial.name}</h4>
                  <p className="text-rose-600 text-sm mb-6 font-medium">{testimonial.service}</p>

                  {/* Comment */}
                  <blockquote className="text-gray-700 text-lg md:text-xl leading-relaxed mb-6 font-medium italic">
                    "{testimonial.review}"
                  </blockquote>

                  {/* Stars */}
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-6 h-6 text-amber-400 fill-current animate-twinkle"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>

                  {/* Photo at bottom */}
                  <div className="flex justify-center">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-rose-300 shadow-lg">
                      <img
                        src={`/placeholder.svg?height=80&width=80&query=professional headshot of ${testimonial.name} smiling woman`}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-rose-500 scale-125" : "bg-rose-300 hover:bg-rose-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
