"use client"

import { Award, Calendar, Trophy, Star } from "lucide-react"

export function CertificationsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-rose-300 to-pink-400 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 left-20 w-72 h-72 bg-gradient-to-br from-purple-300 to-rose-300 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 slide-up">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Certifications</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Recognized excellence in mehendi artistry with professional certifications and awards
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Certification Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-400 to-pink-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-rose-200">
              <img
                src="/placeholder.svg?height=400&width=500"
                alt="Professional Mehendi Certifications"
                className="w-full h-80 object-cover rounded-2xl"
              />
              <div className="absolute top-4 right-4 bg-gradient-to-br from-amber-400 to-orange-500 p-3 rounded-full shadow-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Certification Details */}
          <div className="space-y-8">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-rose-200 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-3 rounded-full mr-4">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-800">Master Mehendi Artist</h3>
                  <p className="text-rose-600 font-medium">International Certification</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Certified Master Mehendi Artist from the International Henna Artists Association. Specialized in
                traditional and contemporary designs with expertise in bridal mehendi.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-rose-200 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-full mr-4">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-800">Excellence Award 2023</h3>
                  <p className="text-purple-600 font-medium">Best Bridal Mehendi Artist</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Awarded "Best Bridal Mehendi Artist of the Year 2023" by the National Beauty & Wellness Association for
                outstanding creativity and customer satisfaction.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-rose-200 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-full mr-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-800">5+ Years Experience</h3>
                  <p className="text-amber-600 font-medium">Professional Practice Since 2018</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Over 5 years of professional mehendi artistry with 1000+ satisfied customers. Continuously updating
                skills with latest trends and techniques in henna art.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
