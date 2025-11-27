"use client"

import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" role="banner">
      {/* Background with gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/hero-cafe-interior.jpg)", // Updated background image to use the provided cafe interior photo
          backgroundAttachment: "fixed",
        }}
        role="img"
        aria-label="Cafe 9 interior"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-600/15 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-red-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6 fade-in">
        <h1 className="font-serif text-5xl sm:text-7xl font-bold text-white mb-6 text-balance">Cafe 9</h1>
        <div className="h-1 w-20 bg-red-600 mx-auto mb-8"></div>
        <p className="text-lg sm:text-xl text-gray-200 mb-8 text-balance leading-relaxed">
          Experience the perfect blend of premium coffee, authentic cuisine, and sophisticated ambiance. Where every
          moment becomes a cherished memory.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/menu"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105 glow-red focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Explore Menu
          </Link>
          <Link
            href="/contact"
            className="border-2 border-red-600 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Order Event
          </Link>
        </div>
      </div>
    </section>
  )
}
