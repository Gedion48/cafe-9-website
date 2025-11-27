"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true)
      setTimeout(() => {
        setFormData({ name: "", email: "", phone: "", message: "" })
        setSubmitted(false)
      }, 3000)
    }
  }

  const hours = [
    { day: "Monday", time: "10:00 AM - 11:00 PM" },
    { day: "Tuesday", time: "10:00 AM - 11:00 PM" },
    { day: "Wednesday", time: "10:00 AM - 11:00 PM" },
    { day: "Thursday", time: "10:00 AM - 11:00 PM" },
    { day: "Friday", time: "10:00 AM - 12:00 AM" },
    { day: "Saturday", time: "10:00 AM - 12:00 AM" },
    { day: "Sunday", time: "10:00 AM - 11:00 PM" },
  ]

  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-center font-serif text-5xl font-bold mb-12">Get In Touch</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-semibold text-2xl mb-8">Contact Information</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg text-red-600 mb-2">Location</h3>
                  <p className="text-gray-700">Hussein Marketing Hall</p>
                  <p className="text-gray-700">Hussein Mall, Piassa</p>
                  <p className="text-gray-700">Hawassa, Ethiopia</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-red-600 mb-2">Phone</h3>
                  <a href="tel:+251944909090" className="text-gray-700 hover:text-red-600 transition">
                    +251 94 490 9090
                  </a>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-red-600 mb-2">Email</h3>
                  <a href="mailto:contact@cafe9hawassa.com" className="text-gray-700 hover:text-red-600 transition">
                    contact@cafe9hawassa.com
                  </a>
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-red-600 mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-gray-200 hover:bg-red-600 flex items-center justify-center transition"
                    >
                      f
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-gray-200 hover:bg-red-600 flex items-center justify-center transition"
                    >
                      @
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 rounded-full bg-gray-200 hover:bg-red-600 flex items-center justify-center transition"
                    >
                      in
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="glass p-8 rounded-2xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                      placeholder="+251 ..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition resize-none"
                      placeholder="Tell us how we can help..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition glow-red"
                  >
                    Send Message
                  </button>
                </form>

                {submitted && (
                  <div className="mt-4 p-4 bg-green-100 border border-green-500 rounded-lg text-green-800">
                    Thank you! We'll get back to you soon.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Hours Section */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-8">Opening Hours</h2>
            <div className="glass p-8 rounded-2xl max-w-2xl">
              <div className="space-y-3">
                {hours.map((hour, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center pb-3 border-b border-gray-200 last:border-b-0"
                  >
                    <span className="font-semibold text-gray-900">{hour.day}</span>
                    <span className={`${idx === new Date().getDay() ? "text-red-600 font-bold" : "text-gray-600"}`}>
                      {hour.time}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="text-red-900 font-semibold">
                  We're open 7 days a week. Extended hours on Friday & Saturday.
                </p>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="mt-16">
            <h2 className="font-serif text-3xl font-bold mb-8">Find Us</h2>
            <div className="glass-dark p-2 rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5892301847655!2d38.29949!3d5.02903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17d5c2e5c5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2sHawassa%2C%20Ethiopia!5e0!3m2!1sen!2set!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: "16px" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              To replace the map coordinates, update the iframe src with your exact latitude and longitude. Current
              coordinates: 5.02903°N, 38.29949°E
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
