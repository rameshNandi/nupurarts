export interface GalleryItem {
  id: string
  title: string
  image: string
  category: "mehendi" | "nailpolish" | "bridal" | "arabic" | "traditional"
  description?: string
}

export const galleryImages: GalleryItem[] = [
  {
    id: "gallery-1",
    title: "Intricate Bridal Mehendi",
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=400&fit=crop&crop=center",
    category: "bridal",
    description: "Beautiful bridal henna design with intricate patterns",
  },
  {
    id: "gallery-2",
    title: "Arabic Style Mehendi",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=400&fit=crop&crop=center",
    category: "arabic",
    description: "Bold Arabic style henna patterns",
  },
  {
    id: "gallery-3",
    title: "Traditional Mehendi",
    image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=400&fit=crop&crop=center",
    category: "traditional",
    description: "Classic traditional henna designs",
  },
  {
    id: "gallery-4",
    title: "Floral Mehendi Art",
    image: "https://images.unsplash.com/photo-1609205807107-e8ec2120f9de?w=400&h=400&fit=crop&crop=center",
    category: "mehendi",
    description: "Delicate floral henna patterns",
  },
  {
    id: "gallery-5",
    title: "Mandala Mehendi",
    image: "https://images.unsplash.com/photo-1595246140406-b0e5e2e8e1e5?w=400&h=400&fit=crop&crop=center",
    category: "mehendi",
    description: "Circular mandala henna art",
  },
  {
    id: "gallery-6",
    title: "Finger Mehendi",
    image: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=400&h=400&fit=crop&crop=center",
    category: "mehendi",
    description: "Beautiful finger henna patterns",
  },
  {
    id: "gallery-7",
    title: "Feet Mehendi",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center",
    category: "mehendi",
    description: "Elegant foot henna designs",
  },
  {
    id: "gallery-8",
    title: "Nail Art Design",
    image: "https://images.unsplash.com/photo-1599948128020-9a44d19b5884?w=400&h=400&fit=crop&crop=center",
    category: "nailpolish",
    description: "Creative nail art patterns",
  },
  {
    id: "gallery-9",
    title: "Bridal Nail Polish",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop&crop=center",
    category: "nailpolish",
    description: "Elegant bridal nail designs",
  },
]
