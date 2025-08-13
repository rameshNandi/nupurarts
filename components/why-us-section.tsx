import { siteContent } from "@/lib/data/content"

export function WhyUsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-rose-50 to-pink-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 slide-up">
          <h2 className="font-serif text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent mb-4">
            Why Us
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover what makes us the preferred choice for mehendi artistry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteContent.whyUs.map((item, index) => (
            <div key={item.number} className="group hover-lift" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="relative bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-rose-100 hover:shadow-2xl transition-all duration-500 hover:border-rose-200 overflow-hidden">
                {/* Gradient background overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-50/50 to-pink-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Decorative corner elements */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-rose-200/30 to-pink-200/30 rounded-bl-full transform translate-x-6 -translate-y-6"></div>

                <div className="relative z-10 text-center space-y-6">
                  {/* Enhanced number circle */}
                  <div className="relative mx-auto w-24 h-24 group-hover:scale-110 transition-transform duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full animate-pulse-slow"></div>
                    <div className="absolute inset-2 bg-white rounded-full border-2 border-rose-200 flex items-center justify-center shadow-lg">
                      <span className="font-serif text-3xl font-bold bg-gradient-to-br from-rose-600 to-pink-600 bg-clip-text text-transparent">
                        {item.number}
                      </span>
                    </div>
                    {/* Rotating decorative ring */}
                    <div className="absolute -inset-2 opacity-30 animate-spin-slow">
                      <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="45"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="2"
                          strokeDasharray="5,5"
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f43f5e" />
                            <stop offset="100%" stopColor="#ec4899" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif text-xl font-bold text-gray-800 leading-tight group-hover:text-rose-700 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
