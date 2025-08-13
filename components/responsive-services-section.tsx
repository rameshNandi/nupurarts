import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mainServices } from "@/lib/data/services"
import { ArrowRight, Star } from "lucide-react"

export function ResponsiveServicesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="container mx-auto padding-responsive">
        <div className="text-center mb-12 sm:mb-16 slide-up">
          <h2 className="font-serif heading-responsive font-bold text-gray-800 mb-4">Services</h2>
          <p className="text-responsive text-gray-600 max-w-2xl mx-auto">
            Discover our comprehensive range of mehendi and nail art services
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {mainServices.map((service, index) => (
            <Card
              key={service.id}
              className="group card-hover hover-glow border-0 shadow-lg fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.name}
                    className="w-full h-48 sm:h-56 lg:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-xs font-medium">4.9</span>
                  </div>
                </div>

                <div className="p-4 sm:p-6 text-center space-y-4">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-gray-800 line-clamp-2">{service.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mobile-text">
                    {service.description}
                  </p>

                  <Button
                    asChild
                    className="w-full mehendi-primary hover:bg-rose-500 text-white px-4 py-2 rounded-full text-sm font-medium btn-animate group/btn transition-all duration-300"
                  >
                    <Link href={`/services/${service.category}`} className="flex items-center justify-center gap-2">
                      View More
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
