import { siteContent } from "@/lib/data/content"

export function AboutSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 left-20 w-48 h-48 bg-gradient-to-br from-amber-400 to-rose-400 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 slide-in-left">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-rose-400 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-white p-2 rounded-2xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop&crop=center"
                  alt="Professional Mehendi Artist"
                  className="w-full h-[500px] object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
              </div>
              {/* Floating decorative elements */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full animate-bounce-slow opacity-80"></div>
              <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-br from-amber-400 to-rose-400 rounded-full animate-pulse opacity-60"></div>
            </div>
          </div>

          <div className="order-1 lg:order-2 text-center lg:text-left slide-in-right">
            <h2 className="font-serif text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent mb-8">
              {siteContent.about.title}
            </h2>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-rose-100">
              <p className="text-gray-700 text-lg leading-relaxed">{siteContent.about.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
