export interface VideoItem {
  id: string
  title: string
  thumbnail: string
  videoUrl: string
  duration: string
  category: "mehendi" | "nailpolish" | "tutorial"
  description?: string
}

export const videos: VideoItem[] = [
  {
    id: "video-1",
    title: "Henna Aftercare",
    thumbnail: "/placeholder.svg?height=300&width=400",
    videoUrl: "#",
    duration: "5:30",
    category: "tutorial",
    description: "Tips for perfect henna aftercare",
  },
  {
    id: "video-2",
    title: "Bridal Mehendi Process",
    thumbnail: "/placeholder.svg?height=300&width=400",
    videoUrl: "#",
    duration: "8:45",
    category: "mehendi",
    description: "Complete bridal henna application process",
  },
  {
    id: "video-3",
    title: "Arabic Mehendi Tutorial",
    thumbnail: "/placeholder.svg?height=300&width=400",
    videoUrl: "#",
    duration: "6:20",
    category: "mehendi",
    description: "Step by step Arabic henna tutorial",
  },
  {
    id: "video-4",
    title: "Nail Art Techniques",
    thumbnail: "/placeholder.svg?height=300&width=400",
    videoUrl: "#",
    duration: "7:15",
    category: "nailpolish",
    description: "Professional nail art techniques",
  },
]
