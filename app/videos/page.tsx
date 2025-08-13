"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { videos } from "@/lib/data/videos"
import { Play, X } from "lucide-react"

export default function VideosPage() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [filter, setFilter] = useState<string>("all")

  const categories = ["all", "mehendi", "nailpolish", "tutorial"]

  const filteredVideos = videos.filter((video) => filter === "all" || video.category === filter)

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-gradient-to-br from-rose-50 to-pink-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 slide-up">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">Videos</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Watch our mehendi application process and nail art tutorials
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === category
                    ? "bg-rose-500 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-rose-100 shadow-md"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Videos grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVideos.map((video, index) => (
              <div
                key={video.id}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedVideo(video.videoUrl)}
              >
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all duration-300">
                    <Play className="h-8 w-8 ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <h3 className="font-serif text-white font-bold mb-1">{video.title}</h3>
                  <div className="flex justify-between items-center text-white/80 text-sm">
                    <span>{video.duration}</span>
                    <span className="capitalize">{video.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-rose-400 transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
              <p className="text-white text-lg">Video player would be integrated here</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
