"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, User, Phone, Mail, MessageSquare } from "lucide-react"
import type { Service } from "@/lib/data/services"

interface BookingFormProps {
  service: Service
}

export function BookingForm({ service }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          serviceName: service.name,
          serviceId: service.id,
          servicePrice: service.price,
          serviceDuration: service.duration,
        }),
      })

      if (response.ok) {
        alert("Booking request submitted successfully! We will contact you soon.")
        setFormData({
          name: "",
          phone: "",
          email: "",
          date: "",
          time: "",
          message: "",
        })
      } else {
        alert("Failed to submit booking. Please try again.")
      }
    } catch (error) {
      console.error("Booking error:", error)
      alert("Failed to submit booking. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="text-center mehendi-secondary">
        <CardTitle className="font-serif text-2xl text-rose-800">Book {service.name}</CardTitle>
        <div className="space-y-1 text-sm text-rose-700">
          {service.price && <p className="font-medium">Price: {service.price}</p>}
          {service.duration && <p>Duration: {service.duration}</p>}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2 text-gray-700">
              <User className="h-4 w-4" />
              Full Name *
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="border-rose-200 focus:border-rose-400"
              placeholder="Enter your full name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2 text-gray-700">
              <Phone className="h-4 w-4" />
              Phone Number *
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              className="border-rose-200 focus:border-rose-400"
              placeholder="+91 9876543210"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2 text-gray-700">
              <Mail className="h-4 w-4" />
              Email Address *
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="border-rose-200 focus:border-rose-400"
              placeholder="your@email.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="flex items-center gap-2 text-gray-700">
              <Calendar className="h-4 w-4" />
              Preferred Date *
            </Label>
            <Input
              id="date"
              name="date"
              type="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="border-rose-200 focus:border-rose-400"
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time" className="flex items-center gap-2 text-gray-700">
              <Clock className="h-4 w-4" />
              Preferred Time *
            </Label>
            <Input
              id="time"
              name="time"
              type="time"
              required
              value={formData.time}
              onChange={handleChange}
              className="border-rose-200 focus:border-rose-400"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="flex items-center gap-2 text-gray-700">
              <MessageSquare className="h-4 w-4" />
              Additional Message
            </Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="border-rose-200 focus:border-rose-400 min-h-[80px]"
              placeholder="Any special requirements or questions..."
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mehendi-primary hover:bg-rose-500 text-white py-3 text-lg font-medium rounded-lg transition-all duration-300"
          >
            {isSubmitting ? "Submitting..." : "Book Now"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
