import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ServicesPage() {
  const serviceCategories = [
    {
      id: "mehendi",
      name: "Mehendi Services",
      description: "Beautiful henna designs for all occasions - bridal, Arabic, traditional, and modern styles",
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=600&h=400&fit=crop&crop=center",
      serviceCount: 20,
    },
    {
      id: "nailpolish",
      name: "Nail Polish Services",
      description: "Professional nail care and art - manicures, pedicures, gel polish, and creative nail designs",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop&crop=center",
      serviceCount: 20,
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <Navigation />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16 slide-up">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Services</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our comprehensive range of mehendi and nail polish services, crafted with expertise and passion
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {serviceCategories.map((category, index) => (
            <Card
              key={category.id}
              className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border-0 shadow-lg overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="bg-rose-500 px-3 py-1 rounded-full text-sm font-medium">
                      {category.serviceCount} Services
                    </span>
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-gray-800">{category.name}</h3>
                    <p className="text-gray-600 leading-relaxed">{category.description}</p>
                  </div>

                  <Button
                    asChild
                    className="w-full mehendi-primary hover:bg-rose-500 text-white py-3 text-lg font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <Link href={`/services/${category.id}`}>Explore {category.name}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
