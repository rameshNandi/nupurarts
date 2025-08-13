import { MapPin, Mail, Phone, Clock } from "lucide-react"
import { siteContent } from "@/lib/data/content"

export function ContactInfo() {
  const contactItems = [
    {
      icon: MapPin,
      title: siteContent.contact.office.title,
      content: siteContent.contact.office.address,
      color: "text-pink-500",
      bgGradient: "from-pink-50 to-rose-50",
    },
    {
      icon: Mail,
      title: siteContent.contact.enquiries.title,
      content: siteContent.contact.enquiries.email,
      color: "text-rose-500",
      bgGradient: "from-rose-50 to-pink-50",
    },
    {
      icon: Phone,
      title: siteContent.contact.phone.title,
      content: siteContent.contact.phone.number,
      color: "text-red-500",
      bgGradient: "from-red-50 to-rose-50",
    },
    {
      icon: Clock,
      title: siteContent.contact.timings.title,
      content: siteContent.contact.timings.hours,
      color: "text-pink-600",
      bgGradient: "from-pink-50 to-purple-50",
    },
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
      {contactItems.map((item, index) => (
        <div
          key={item.title}
          className={`bg-gradient-to-br ${item.bgGradient} p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center space-y-4 fade-in border border-white/50`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center">
              <item.icon className={`h-8 w-8 ${item.color}`} />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-lg font-bold text-gray-800">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
