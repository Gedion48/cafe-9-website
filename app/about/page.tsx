"use client"

import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hero Section */}
          <h1 className="text-center font-serif text-5xl font-bold mb-12">About Cafe 9</h1>

          {/* Story Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
              <Image src="/cafe-9-interior-warm-lighting.jpg" alt="Cafe 9 Interior" fill className="object-cover" />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Founded in 2023, Cafe 9 emerged from a passion for creating a sanctuary where coffee enthusiasts, food
                lovers, and community members could gather. Located in the heart of Hawassa at Hussein Marketing Hall,
                we've built more than just a café—we've created a destination.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Every cup of coffee is expertly crafted by our trained baristas, and every dish is prepared with
                locally-sourced, premium ingredients. We believe in the power of hospitality, quality, and creating
                moments that matter.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, Cafe 9 stands as a beacon of modern café culture in Hawassa, blending tradition with innovation
                to deliver an unforgettable experience.
              </p>
            </div>
          </div>

          {/* Mission & Values */}
          <div className="mb-16">
            <h2 className="font-serif text-3xl font-bold mb-8 text-center">Our Mission & Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="glass p-6 rounded-2xl text-center">
                <div className="text-4xl mb-3">✓</div>
                <h3 className="font-semibold text-lg mb-2">Quality</h3>
                <p className="text-gray-600 text-sm">Premium ingredients and expert preparation in every item</p>
              </div>
              <div className="glass p-6 rounded-2xl text-center">
                <div className="text-4xl mb-3">❤️</div>
                <h3 className="font-semibold text-lg mb-2">Community</h3>
                <p className="text-gray-600 text-sm">A gathering place for friends, families, and connections</p>
              </div>
              <div className="glass p-6 rounded-2xl text-center">
                <div className="text-4xl mb-3">✨</div>
                <h3 className="font-semibold text-lg mb-2">Experience</h3>
                <p className="text-gray-600 text-sm">Elegant ambiance paired with warm, attentive service</p>
              </div>
              <div className="glass p-6 rounded-2xl text-center">
                <div className="text-4xl mb-3">🌱</div>
                <h3 className="font-semibold text-lg mb-2">Sustainability</h3>
                <p className="text-gray-600 text-sm">Supporting local producers and eco-conscious practices</p>
              </div>
            </div>
          </div>

          {/* Why Customers Love Us */}
          <div className="mb-16">
            <h2 className="font-serif text-3xl font-bold mb-8">Why Customers Love Us</h2>
            <ul className="space-y-4 max-w-3xl">
              <li className="flex items-start gap-4">
                <span className="text-red-600 font-bold text-2xl">→</span>
                <div>
                  <h3 className="font-semibold mb-1">Exceptional Coffee</h3>
                  <p className="text-gray-600">Sourced from premium regions and expertly roasted daily</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-red-600 font-bold text-2xl">→</span>
                <div>
                  <h3 className="font-semibold mb-1">Welcoming Atmosphere</h3>
                  <p className="text-gray-600">Modern, elegant design that feels like a second home</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-red-600 font-bold text-2xl">→</span>
                <div>
                  <h3 className="font-semibold mb-1">Fresh, Local Cuisine</h3>
                  <p className="text-gray-600">Delicious dishes crafted with locally-sourced ingredients</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-red-600 font-bold text-2xl">→</span>
                <div>
                  <h3 className="font-semibold mb-1">Attentive Service</h3>
                  <p className="text-gray-600">Trained staff dedicated to making your visit memorable</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
