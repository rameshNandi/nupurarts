import Link from "next/link"
import { Button } from "@/components/ui/button"
import { siteContent } from "@/lib/data/content"

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-rose-300 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-pink-300 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-purple-300 rounded-full blur-2xl animate-pulse"></div>

        {/* 3D Animated Stars */}
        <div className="absolute top-20 left-20 animate-star-float">
          <div className="star-3d text-rose-400 text-2xl">✦</div>
        </div>
        <div className="absolute top-40 left-32 animate-star-float-delayed">
          <div className="star-3d text-pink-400 text-xl">✧</div>
        </div>
        <div className="absolute top-60 left-16 animate-star-float-slow">
          <div className="star-3d text-purple-400 text-3xl">✦</div>
        </div>
        <div className="absolute top-80 left-40 animate-star-float">
          <div className="star-3d text-rose-500 text-lg">✧</div>
        </div>
        <div className="absolute top-32 left-8 animate-star-float-delayed">
          <div className="star-3d text-pink-500 text-2xl">✦</div>
        </div>
        <div className="absolute top-72 left-24 animate-star-float-slow">
          <div className="star-3d text-purple-500 text-xl">✧</div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left space-y-8 fade-in">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                {siteContent.hero.title}
              </h1>
              <p className="font-serif text-2xl md:text-3xl text-rose-600 font-medium">{siteContent.hero.subtitle}</p>
            </div>

            <div className="pt-4">
              <Button
                asChild
                className="mehendi-primary hover:bg-rose-500 text-white px-8 py-3 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Link href="/services">{siteContent.hero.buttonText}</Link>
              </Button>
            </div>
          </div>

          {/* Right side - Hero image */}
          <div className="relative scale-in">
            <div className="relative">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-08-13%20140014-0LREn6h35N4GeOcCEkfG5VgVK2zqyJ.png"
                alt="Beautiful Mehndi Design"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
