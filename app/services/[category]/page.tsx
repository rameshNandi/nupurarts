import Link from "next/link"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mehendiServices, nailPolishServices } from "@/lib/data/services"
import { ArrowLeft, Clock, IndianRupee } from "lucide-react"

interface ServiceCategoryPageProps {
  params: {
    category: string
  }
}

export default function ServiceCategoryPage({ params }: ServiceCategoryPageProps) {
  const { category } = params

  let services
  let categoryTitle
  let categoryDescription

  if (category === "mehendi") {
    services = mehendiServices
    categoryTitle = "Mehendi Services"
    categoryDescription =
      "Exquisite henna designs for every occasion - from traditional bridal patterns to modern artistic expressions"
  } else if (category === "nailpolish") {
    services = nailPolishServices
    categoryTitle = "Nail Polish Services"
    categoryDescription = "Professional nail care and stunning nail art designs to complement your style"
  } else {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <Navigation />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Back button */}
        <div className="mb-8">
          <Button asChild variant="ghost" className="text-rose-600 hover:text-rose-700">
            <Link href="/services" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Services
            </Link>
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">{categoryTitle}</h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">{categoryDescription}</p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.id}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-lg font-bold text-gray-800 line-clamp-2">{service.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{service.description}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    {service.price && (
                      <div className="flex items-center gap-1">
                        <IndianRupee className="h-3 w-3" />
                        <span>{service.price.replace("₹", "")}</span>
                      </div>
                    )}
                    {service.duration && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{service.duration}</span>
                      </div>
                    )}
                  </div>

                  <Button
                    asChild
                    className="w-full mehendi-primary hover:bg-rose-500 text-white py-2 text-sm font-medium rounded-lg transition-all duration-300"
                  >
                    <Link href={`/services/${category}/${service.id}`}>Book Now</Link>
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
