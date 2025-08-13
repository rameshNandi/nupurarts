"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"

export function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert("Message sent successfully! We will get back to you soon.")
        setFormData({
          fullName: "",
          email: "",
          message: "",
        })
      } else {
        alert("Failed to send message. Please try again.")
      }
    } catch (error) {
      console.error("Contact form error:", error)
      alert("Failed to send message. Please try again.")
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
    <div className="max-w-4xl mx-auto mt-16">
      <Card className="shadow-2xl border-0 bg-gradient-to-br from-white via-rose-50/30 to-pink-50/30 backdrop-blur-sm overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-100/20 to-pink-100/20"></div>
        <CardContent className="relative z-10 p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="font-serif text-3xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 bg-clip-text text-transparent mb-4">
              Send Us a Message
            </h3>
            <p className="text-gray-600 text-lg">We'd love to hear from you. Get in touch with us!</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3 group">
                <Label htmlFor="fullName" className="text-gray-700 font-semibold text-lg">
                  Full Name
                </Label>
                <div className="relative">
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="h-14 border-2 border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl bg-white/80 backdrop-blur-sm text-lg px-4 transition-all duration-300 hover:border-rose-300 group-hover:shadow-lg"
                    placeholder="Enter your full name"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-400/10 to-pink-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>

              <div className="space-y-3 group">
                <Label htmlFor="email" className="text-gray-700 font-semibold text-lg">
                  Email Address
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="h-14 border-2 border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl bg-white/80 backdrop-blur-sm text-lg px-4 transition-all duration-300 hover:border-rose-300 group-hover:shadow-lg"
                    placeholder="Enter your email address"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-400/10 to-pink-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
            </div>

            <div className="space-y-3 group">
              <Label htmlFor="message" className="text-gray-700 font-semibold text-lg">
                Your Message
              </Label>
              <div className="relative">
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="min-h-[150px] border-2 border-rose-200 focus:border-rose-400 focus:ring-rose-400 rounded-xl bg-white/80 backdrop-blur-sm text-lg p-4 transition-all duration-300 hover:border-rose-300 group-hover:shadow-lg resize-none"
                  placeholder="Write your message here..."
                />
                <div className="absolute inset-0 bg-gradient-to-r from-rose-400/10 to-pink-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            <div className="text-center pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="mehendi-primary hover:bg-rose-600 text-white px-16 py-4 text-xl font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </div>
                ) : (
                  "Send Message"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
