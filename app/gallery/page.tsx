"use client"

import { useState } from "react"
import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"

type Category = "all" | "food" | "drinks" | "interior" | "events"

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedAlt, setSelectedAlt] = useState<string>("")

  const galleryItems = [
    {
      id: 1,
      category: "food",
      title: "Signature Dish",
      alt: "Gourmet plating with colorful presentation",
      image: "/gourmet-food-plating.png",
    },
    {
      id: 2,
      category: "food",
      title: "Fresh Pastries",
      alt: "Artisan pastries fresh from the oven",
      image: "/artisan-pastries-display.jpg",
    },
    {
      id: 3,
      category: "food",
      title: "Colorful Salad",
      alt: "Fresh salad with vibrant vegetables",
      image: "/fresh-salad-vibrant-colors.jpg",
    },
    {
      id: 4,
      category: "food",
      title: "Dessert Plate",
      alt: "Elegant dessert plating",
      image: "/elegant-dessert-plating.jpg",
    },
    {
      id: 5,
      category: "drinks",
      title: "Espresso Shot",
      alt: "Premium espresso shot with crema",
      image: "/espresso-cup-professional.jpg",
    },
    {
      id: 6,
      category: "drinks",
      title: "Latte Art",
      alt: "Latte with professional latte art",
      image: "/latte-art-cappuccino.jpg",
    },
    {
      id: 7,
      category: "drinks",
      title: "Fresh Juice",
      alt: "Vibrant fresh fruit juice",
      image: "/fresh-fruit-juice-vibrant.jpg",
    },
    {
      id: 8,
      category: "interior",
      title: "Cozy Corner",
      alt: "Comfortable seating area in cafe",
      image: "/cafe-interior-seating-area.jpg",
    },
    {
      id: 9,
      category: "interior",
      title: "Counter Design",
      alt: "Modern cafe counter and service area",
      image: "/modern-cafe-counter.png",
    },
    {
      id: 10,
      category: "interior",
      title: "Night Ambiance",
      alt: "Cafe interior with warm evening lighting",
      image: "/cafe-interior-evening-lighting.jpg",
    },
    {
      id: 11,
      category: "events",
      title: "Birthday Setup",
      alt: "Birthday celebration setup",
      image: "/cafe-birthday-celebration-setup.jpg",
    },
    {
      id: 12,
      category: "events",
      title: "Event Gathering",
      alt: "Group gathering and event space",
      image: "/cafe-event-group-gathering.jpg",
    },
  ]

  const filteredItems =
    activeCategory === "all" ? galleryItems : galleryItems.filter((item) => item.category === activeCategory)

  const categories: { id: Category; label: string }[] = [
    { id: "all", label: "All" },
    { id: "food", label: "Food" },
    { id: "drinks", label: "Drinks" },
    { id: "interior", label: "Interior" },
    { id: "events", label: "Events" },
  ]

  const handleImageClick = (image: string, alt: string) => {
    setSelectedImage(image)
    setSelectedAlt(alt)
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-center font-serif text-5xl font-bold mb-4 text-black">Gallery</h1>
          <div className="h-1 w-16 bg-red-600 mx-auto mb-6"></div>
          <p className="text-center text-gray-600 mb-12">Explore the beauty and warmth of Cafe 9</p>

          {/* Category Filter */}
          <div className="flex gap-4 mb-12 justify-center overflow-x-auto pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                aria-label={`Filter by ${cat.label}`}
                className={`px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-red-600 text-white"
                    : "border-2 border-black text-black hover:border-red-600"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
            role="region"
            aria-label="Gallery images"
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg h-64 border-2 border-black/10 hover:border-red-600 transition"
                onClick={() => handleImageClick(item.image, item.alt)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    handleImageClick(item.image, item.alt)
                  }
                }}
                aria-label={`${item.title}: ${item.alt}`}
              >
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition duration-300 flex items-end">
                  <div className="p-4 w-full bg-gradient-to-t from-black via-black/50 to-transparent text-white opacity-0 group-hover:opacity-100 transition">
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-red-400 capitalize">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Events Banner */}
          <div className="relative p-12 rounded-2xl text-white text-center mb-12 border-2 border-red-600 bg-black">
            <h2 className="font-serif text-4xl font-bold mb-4">Host Your Special Event with Us</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              From intimate gatherings to grand celebrations, our elegant space and premium service make every occasion
              unforgettable.
            </p>
            <a
              href="https://wa.me/251944909090"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition glow-red"
              aria-label="Book your event on WhatsApp"
            >
              Book Your Event
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl hover:text-red-500 transition focus:outline-none focus:ring-2 focus:ring-red-500"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>
          <div className="relative w-full max-w-4xl h-96 md:h-screen md:max-h-96 border-4 border-red-600 rounded-lg">
            <Image src={selectedImage || "/placeholder.svg"} alt={selectedAlt} fill className="object-contain" />
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
