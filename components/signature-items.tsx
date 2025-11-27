"use client"

import Image from "next/image"
import ScrollReveal from "./scroll-reveal"

export default function SignatureItems() {
  const items = [
    {
      name: "Grilled Fish Sandwiches",
      description: "Artisan bread with fresh fish, crispy fries, and special sauces",
      image: "/food/grilled-fish-sandwiches.jpg",
    },
    {
      name: "Gourmet Pizza",
      description: "Fresh ingredients with cheese, eggs, and homemade sauce",
      image: "/food/gourmet-pizza.jpg",
    },
    {
      name: "Special Wraps",
      description: "Authentic wraps with fragrant yellow rice and stir-fried vegetables",
      image: "/food/special-wraps-rice.jpg",
    },
    {
      name: "Premium Sandwich Platter",
      description: "Golden bread with tender fillings and quality spice blend",
      image: "/food/sandwich-platter.jpg",
    },
  ]

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <h2 className="text-center font-serif text-4xl font-bold mb-4 text-black">Signature Items</h2>
          <div className="h-1 w-16 bg-red-600 mx-auto mb-12"></div>
        </ScrollReveal>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
          {items.map((item, idx) => (
            <ScrollReveal key={idx} className="flex-shrink-0">
              <div className="w-72 snap-center group cursor-pointer">
                <div className="relative h-64 mb-4 rounded-2xl overflow-hidden shadow-lg border-4 border-l-red-600 border-black group-hover:shadow-2xl transition">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
                <h3 className="font-semibold text-lg text-black">{item.name}</h3>
                <p className="text-gray-700 text-sm">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
