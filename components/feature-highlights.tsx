"use client"

import ScrollReveal from "./scroll-reveal"

export default function FeatureHighlights() {
  const features = [
    {
      icon: "☕",
      title: "Premium Coffee",
      description: "Expertly roasted beans sourced from the finest regions",
    },
    {
      icon: "🍴",
      title: "Authentic Cuisine",
      description: "Delicious dishes crafted with fresh, locally-sourced ingredients",
    },
    {
      icon: "🎂",
      title: "Artisan Desserts",
      description: "Handcrafted pastries and treats made daily",
    },
    {
      icon: "✨",
      title: "Elegant Ambiance",
      description: "Modern design with warm, inviting atmosphere",
    },
  ]

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 via-red-500 to-transparent opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-center font-serif text-4xl font-bold mb-4 text-gray-900">Why Choose Cafe 9</h2>
          <div className="h-1 w-16 bg-red-600 mx-auto mb-12"></div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-red-600/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition"></div>
                <div className="relative bg-white border-l-4 border-red-600 p-6 rounded-2xl hover:shadow-xl transition transform hover:scale-105">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="font-semibold text-lg mb-2 text-black">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
