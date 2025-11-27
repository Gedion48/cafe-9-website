"use client"

import { useState } from "react"
import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"
import menuData from "@/data/menu.json"

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("coffee")

  const currentCategory = menuData.categories.find((cat) => cat.id === activeCategory)

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-center font-serif text-5xl font-bold mb-4 text-black">Our Menu</h1>
          <div className="h-1 w-16 bg-red-600 mx-auto mb-6"></div>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover our carefully curated selection of premium coffee, delicious food, and indulgent desserts.
          </p>

          <div className="relative mb-12 p-8 rounded-2xl overflow-hidden border-l-4 border-red-600">
            <div className="absolute inset-0 bg-black/5 backdrop-blur-sm"></div>
            <div className="relative flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <h3 className="text-black font-semibold text-lg mb-2">Order Now via WhatsApp</h3>
                <p className="text-red-600 font-semibold">📱 {menuData.whatsapp}</p>
              </div>
              <a
                href={`https://wa.me/251${menuData.whatsapp.replace(/^0/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition glow-red"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-4 mb-12 overflow-x-auto pb-4">
            {menuData.categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
                  activeCategory === category.id
                    ? "bg-red-600 text-white"
                    : "border-2 border-black text-black hover:border-red-600"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCategory?.items.map((item, idx) => (
              <div
                key={idx}
                className="relative group border-l-4 border-red-600 bg-white p-6 rounded-2xl hover:shadow-xl hover:scale-105 transition transform"
              >
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-black">{item.name}</h3>
                  {item.badge && (
                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">{item.badge}</span>
                  )}
                </div>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
