import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CertificationsSection } from "@/components/certifications-section"
import { siteContent } from "@/lib/data/content"

export default function AboutPage() {
  const timelineEvents = [
    {
      year: "2018",
      title: "Started Our Journey",
      description: "Founded Unique Mehendi Artists with a passion for traditional henna art and modern nail designs",
      side: "left",
    },
    {
      year: "2019",
      title: "First Major Recognition",
      description: "Won 'Best New Artist' award at Mumbai Beauty & Wellness Expo, establishing our reputation",
      side: "right",
    },
    {
      year: "2020",
      title: "Expanded Services",
      description: "Added professional nail art services and bridal packages, serving 200+ happy customers",
      side: "left",
    },
    {
      year: "2021",
      title: "Digital Presence",
      description: "Launched online booking system and social media presence, reaching thousands of customers",
      side: "right",
    },
    {
      year: "2022",
      title: "International Recognition",
      description: "Featured in top mehendi artists list and started training workshops for aspiring artists",
      side: "left",
    },
    {
      year: "2023",
      title: "Excellence Award",
      description: "Received 'Best Bridal Mehendi Artist' award and expanded to serve 1000+ satisfied customers",
      side: "right",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-50 to-pink-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 slide-up">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">About Us</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Learn about our journey, expertise, and commitment to creating beautiful mehendi and nail art designs
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 slide-up">
              <h2 className="font-serif text-3xl font-bold text-gray-800">Our Story</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{siteContent.about.description}</p>
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-gray-800">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide exceptional mehendi and nail art services that celebrate beauty, tradition, and creativity.
                  We strive to make every occasion special with our artistic designs and professional service.
                </p>
              </div>
            </div>
            <div className="scale-in">
              <img
                src="/placeholder.svg?height=500&width=600"
                alt="About Unique Mehndi Artists"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <CertificationsSection />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 slide-up">
            <h2 className="font-serif text-3xl font-bold text-gray-800 mb-4">Our Journey Timeline</h2>
            <p className="text-gray-600 text-lg">Milestones and achievements that shaped our success story</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Central Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-rose-400 to-pink-600 rounded-full"></div>

            {/* Timeline Events */}
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={event.year}
                  className={`relative flex items-center ${
                    event.side === "left" ? "justify-start" : "justify-end"
                  } fade-in`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                  {/* Content Card */}
                  <div className={`w-5/12 ${event.side === "left" ? "mr-auto pr-8" : "ml-auto pl-8"}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-rose-100">
                      <div className="flex items-center mb-3">
                        <span className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {event.year}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
