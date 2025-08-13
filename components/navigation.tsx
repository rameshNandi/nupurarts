"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { usePathname } from "next/navigation"

const navigationItems = [
  // { name: "HOME", href: "/" },
  { name: "SERVICES", href: "/services" },
  { name: "ABOUT US", href: "/about" },
  // { name: "WHY US", href: "/why-us" },
  { name: "GALLERY", href: "/gallery" },
  { name: "VIDEOS", href: "/videos" },
  // { name: "TESTIMONIALS", href: "/testimonials" },
  { name: "CONTACT US", href: "/contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="flex items-center space-x-3 hover:opacity-80 transition-all duration-300 hover:scale-105"
            >
              <Image
                src="/images/nupur-arts-logo.png"
                alt="NUPUR ARTS Logo"
                width={120}
                height={60}
                className="h-12 w-auto animate-logo-glow"
                priority
              />
              <div className="hidden sm:block">
                <h1 className="font-serif text-2xl font-bold text-gray-800 animate-text-shimmer">Nupur Arts</h1>
                <p className="text-xs text-rose-600 font-medium animate-fade-in">Mehendi & Beauty</p>
              </div>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative text-gray-700 hover:text-rose-600 px-3 py-2 text-sm font-medium transition-all duration-300 nav-item group ${
                    pathname === item.href ? "text-rose-600" : ""
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-rose-400 to-pink-500 transform origin-left transition-transform duration-300 ${
                      pathname === item.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  ></span>
                  <span className="absolute inset-0 bg-rose-100 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10"></span>
                </Link>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-rose-600 transition-all duration-300 hover:bg-rose-50"
            >
              {isOpen ? <X className="h-6 w-6 animate-spin-in" /> : <Menu className="h-6 w-6 animate-bounce-subtle" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden animate-slide-down">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 backdrop-blur-sm border-t border-rose-100 rounded-b-lg shadow-lg">
              {navigationItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-gray-700 hover:text-rose-600 hover:bg-rose-50 block px-3 py-3 text-base font-medium transition-all duration-300 rounded-lg animate-fade-in-up ${
                    pathname === item.href ? "text-rose-600 bg-rose-50" : ""
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
