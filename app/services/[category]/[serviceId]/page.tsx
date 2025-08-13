import { notFound } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { BookingForm } from "@/components/booking-form"
import { Button } from "@/components/ui/button"
import { mehendiServices, nailPolishServices } from "@/lib/data/services"
import { ArrowLeft, Clock, IndianRupee, Star, CheckCircle, Sparkles } from "lucide-react"

interface ServiceDetailPageProps {
  params: {
    category: string
    serviceId: string
  }
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { category, serviceId } = params

  let services
  if (category === "mehendi") {
    services = mehendiServices
  } else if (category === "nailpolish") {
    services = nailPolishServices
  } else {
    notFound()
  }

  const service = services.find((s) => s.id === serviceId)
  if (!service) {
    notFound()
  }

  const getServiceDetails = (serviceName: string, category: string) => {
    const details: { [key: string]: any } = {
      // Mehendi Services Details
      "Bridal Mehendi": {
        process: [
          "Consultation to understand your design preferences",
          "Custom design creation with traditional motifs",
          "Full hand and feet application (4-6 hours)",
          "Name incorporation in intricate patterns",
          "Touch-up service within 24 hours if needed",
        ],
        benefits: [
          "Long-lasting dark stain (7-14 days)",
          "Natural henna with no chemicals",
          "Traditional bridal blessing significance",
          "Professional photography-ready designs",
        ],
        preparation: [
          "Avoid oils and lotions 24 hours before",
          "Exfoliate hands gently the day before",
          "Keep hands warm during application",
          "Plan for 4-6 hours of application time",
        ],
      },
      "Arabic Mehendi": {
        process: [
          "Bold pattern selection and customization",
          "Quick application technique (1-2 hours)",
          "Focus on palm and finger designs",
          "Modern Arabic motifs with floral elements",
        ],
        benefits: [
          "Quick drying and easy maintenance",
          "Bold, visible patterns",
          "Perfect for working professionals",
          "Suitable for all occasions",
        ],
        preparation: [
          "Clean hands thoroughly before application",
          "Choose your preferred pattern style",
          "Allow 2-3 hours for complete process",
        ],
      },

      // Nail Polish Services Details
      "Gel Nail Polish": {
        process: [
          "Professional nail preparation and shaping",
          "Cuticle care and nail bed cleaning",
          "Base coat application for protection",
          "2-3 coats of premium gel polish",
          "UV/LED curing for durability",
          "Top coat and hand massage",
        ],
        benefits: [
          "Lasts 2-3 weeks without chipping",
          "High-gloss, salon-quality finish",
          "Strengthens natural nails",
          "Wide range of colors available",
        ],
        preparation: [
          "Remove any existing polish",
          "Avoid hand creams before appointment",
          "Trim nails to desired length",
          "Inform about any allergies",
        ],
      },
      "French Manicure": {
        process: [
          "Nail shaping and length adjustment",
          "Professional cuticle care",
          "Base coat application",
          "Classic white tip painting",
          "Natural pink/nude base application",
          "Protective top coat finish",
        ],
        benefits: [
          "Timeless, elegant appearance",
          "Suitable for all occasions",
          "Makes nails appear longer",
          "Professional, clean look",
        ],
        preparation: [
          "Decide on nail length preference",
          "Remove old polish completely",
          "Moisturize hands (not nails) beforehand",
        ],
      },
    }

    return (
      details[serviceName] || {
        process: [
          "Professional consultation",
          "Expert application",
          "Quality materials used",
          "Aftercare guidance provided",
        ],
        benefits: [
          "Professional results",
          "Long-lasting finish",
          "Expert technique",
          "Customer satisfaction guaranteed",
        ],
        preparation: ["Arrive on time", "Follow pre-appointment instructions", "Communicate preferences clearly"],
      }
    )
  }

  const serviceDetails = getServiceDetails(service.name, category)

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <Navigation />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Back button */}
        <div className="mb-8">
          <Button asChild variant="ghost" className="text-rose-600 hover:text-rose-700">
            <Link href={`/services/${category}`} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to {category === "mehendi" ? "Mehendi" : "Nail Polish"} Services
            </Link>
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Service details */}
          <div className="space-y-8 slide-up">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img src={service.image || "/placeholder.svg"} alt={service.name} className="w-full h-96 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-4">{service.name}</h1>
                <p className="text-gray-600 text-lg leading-relaxed">{service.description}</p>
              </div>

              <div className="flex flex-wrap gap-6 text-lg">
                {service.price && (
                  <div className="flex items-center gap-2 text-rose-600">
                    <IndianRupee className="h-5 w-5" />
                    <span className="font-semibold">{service.price}</span>
                  </div>
                )}
                {service.duration && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="h-5 w-5" />
                    <span>{service.duration}</span>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* Service Process */}
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-rose-500" />
                    Our Process
                  </h3>
                  <ul className="space-y-3">
                    {serviceDetails.process.map((step: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-gray-700">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits */}
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="font-serif text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    Benefits & Results
                  </h3>
                  <ul className="space-y-3">
                    {serviceDetails.benefits.map((benefit: string, index: number) => (
                      <li key={index} className="flex items-center gap-3">
                        <Star className="h-4 w-4 text-rose-500 fill-current" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Preparation Instructions */}
                <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 border border-rose-200">
                  <h3 className="font-serif text-xl font-bold text-gray-800 mb-4">Preparation Instructions</h3>
                  <ul className="space-y-3">
                    {serviceDetails.preparation.map((instruction: string, index: number) => (
                      <li key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-rose-500" />
                        <span className="text-gray-700">{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Booking form */}
          <div className="scale-in">
            <BookingForm service={service} />
          </div>
        </div>
      </div>
    </main>
  )
}
