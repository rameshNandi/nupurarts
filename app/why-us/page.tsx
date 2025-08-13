import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhyUsSection } from "@/components/why-us-section"

export default function WhyUsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-50 to-pink-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 slide-up">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Why Choose Us</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover what makes Unique Mehndi Artists the preferred choice for mehendi and nail art services
            </p>
          </div>
        </div>
      </section>

      {/* Why Us Content */}
      <WhyUsSection />

      <Footer />
    </main>
  )
}
