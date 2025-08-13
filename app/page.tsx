import { Navigation } from "@/components/navigation"
import { EnhancedHeroSection } from "@/components/enhanced-hero-section"
import { ResponsiveServicesSection } from "@/components/responsive-services-section"
import { AboutSection } from "@/components/about-section"
import { WhyUsSection } from "@/components/why-us-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <EnhancedHeroSection />
      <ResponsiveServicesSection />
      <AboutSection />
      <WhyUsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
