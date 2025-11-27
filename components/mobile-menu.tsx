"use client"

import { useState } from "react"
import Link from "next/link"

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      <button
        className="md:hidden text-white hover:text-red-500 transition p-2"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {isOpen && (
        <nav
          id="mobile-nav"
          className="absolute top-16 left-0 right-0 bg-black/95 backdrop-blur-sm md:hidden z-40"
          role="navigation"
        >
          <div className="flex flex-col gap-1 p-6">
            <Link
              href="/"
              className="text-white hover:text-red-500 transition py-2 px-4 rounded hover:bg-red-500/10"
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              href="/menu"
              className="text-white hover:text-red-500 transition py-2 px-4 rounded hover:bg-red-500/10"
              onClick={closeMenu}
            >
              Menu
            </Link>
            <Link
              href="/gallery"
              className="text-white hover:text-red-500 transition py-2 px-4 rounded hover:bg-red-500/10"
              onClick={closeMenu}
            >
              Gallery
            </Link>
            <Link
              href="/about"
              className="text-white hover:text-red-500 transition py-2 px-4 rounded hover:bg-red-500/10"
              onClick={closeMenu}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-white hover:text-red-500 transition py-2 px-4 rounded hover:bg-red-500/10"
              onClick={closeMenu}
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </>
  )
}
