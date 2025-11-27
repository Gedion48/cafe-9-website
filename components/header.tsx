"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import MobileMenu from "./mobile-menu"
import menuData from "@/data/menu.json" // fixed import to use menu.json directly

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md border-b border-red-500/20" : "bg-black/40 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 rounded-lg blur-md group-hover:bg-red-500/30 transition"></div>
            <Image src="/logo/logo-cafe.png" alt="Cafe 9 Logo" width={50} height={50} className="relative" />
          </div>
          <span className="hidden sm:inline font-serif text-white font-bold text-lg">Cafe 9</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-white hover:text-red-500 transition duration-300">
            Home
          </Link>
          <Link href="/menu" className="text-white hover:text-red-500 transition duration-300">
            Menu
          </Link>
          <Link href="/gallery" className="text-white hover:text-red-500 transition duration-300">
            Gallery
          </Link>
          <Link href="/about" className="text-white hover:text-red-500 transition duration-300">
            About
          </Link>
          <Link href="/contact" className="text-white hover:text-red-500 transition duration-300">
            Contact
          </Link>
        </div>

        {/* Mobile Menu & CTA */}
        <div className="flex items-center gap-4">
          <MobileMenu />
          <a
            href={`https://wa.me/251${menuData.whatsapp?.replace(/^0/, "") || "944909090"}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition font-semibold text-sm glow-red"
          >
            Order
          </a>
        </div>
      </nav>
    </header>
  )
}
