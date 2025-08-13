import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { testimonials } from "@/lib/data/testimonials"
import { Star, Quote } from "lucide-react"

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-50 to-pink-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 slide-up">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Testimonials</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Read what our happy customers have to say about our services
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <Quote className="h-8 w-8 text-rose-400" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 italic">"{testimonial.comment}"</p>

                <div className="border-t border-rose-200 pt-4">
                  <h4 className="font-serif text-lg font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-rose-600 text-sm font-medium">{testimonial.service}</p>
                  <p className="text-gray-500 text-xs mt-1">
                    {new Date(testimonial.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
