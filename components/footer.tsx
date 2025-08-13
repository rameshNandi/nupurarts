import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, Phone } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ]

  const services = [
    { name: "Bridal Mehendi", href: "/services/mehendi/bridal-mehendi" },
    { name: "Arabic Mehendi", href: "/services/mehendi/arabic-mehendi" },
    { name: "Nail Art", href: "/services/nailpolish/nail-art" },
    { name: "Gel Polish", href: "/services/nailpolish/gel-polish" },
  ]

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Phone, href: "tel:+919876543210", label: "Phone" },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-rose-400">Nupur Arts</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Professional mehendi and nail polish services in Mumbai. Creating beautiful designs with expertise and
              passion.
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Phone: +91 9876543210</p>
              <p>Email: nupurarts@gmail.com</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-rose-400 text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-300 hover:text-rose-400 text-sm transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-500 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
            <div className="text-sm text-gray-300">
              <p>Mon - Sun: 9:00 AM - 9:00 PM</p>
              <p>Malad West, Mumbai</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">© Copyright 2024 - 2025 Nupur Arts All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}
