export interface Testimonial {
  id: string
  name: string
  rating: number
  comment: string
  service: string
  date: string
}

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Priya Sharma",
    rating: 5,
    comment: "Amazing bridal mehendi service! The designs were intricate and beautiful. Highly recommended!",
    service: "Bridal Mehendi",
    date: "2024-01-15",
  },
  {
    id: "testimonial-2",
    name: "Anjali Patel",
    rating: 5,
    comment: "Best mehendi artists in Mumbai. The Arabic designs were perfect for my engagement.",
    service: "Arabic Mehendi",
    date: "2024-01-10",
  },
  {
    id: "testimonial-3",
    name: "Sneha Gupta",
    rating: 5,
    comment: "Professional service and beautiful nail art. Will definitely come back!",
    service: "Nail Art",
    date: "2024-01-08",
  },
  {
    id: "testimonial-4",
    name: "Kavya Singh",
    rating: 5,
    comment: "Excellent work and very reasonable prices. The mehendi lasted for weeks!",
    service: "Traditional Mehendi",
    date: "2024-01-05",
  },
]
