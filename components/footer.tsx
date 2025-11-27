"use client"

import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-red-600/30"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-8 group">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 rounded-lg blur-md group-hover:bg-red-500/30 transition"></div>
            <Image src="/logo/logo-cafe.png" alt="Cafe 9 Logo" width={40} height={40} className="relative" />
          </div>
          <span className="font-serif font-bold text-lg">Cafe 9</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Menu */}
          <div>
            <h3 className="font-semibold text-lg mb-4 relative pl-4">
              <span className="absolute left-0 top-0 bottom-0 w-1 bg-red-600"></span>
              Menu
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/menu" className="hover:text-red-500 transition">
                  Coffee
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-red-500 transition">
                  Food
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-red-500 transition">
                  Desserts
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-red-500 transition">
                  Drinks
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4 relative pl-4">
              <span className="absolute left-0 top-0 bottom-0 w-1 bg-red-600"></span>
              Contact
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📍 Hussein Marketing Hall, Hussein Mall</li>
              <li>📍 Piassa, Hawassa, Ethiopia</li>
              <li>
                📞{" "}
                <a href="tel:+251944909090" className="hover:text-red-500 transition">
                  +251 94 490 9090
                </a>
              </li>
              <li>
                ✉️{" "}
                <a href="mailto:contact@cafe9hawassa.com" className="hover:text-red-500 transition">
                  contact@cafe9hawassa.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-4 relative pl-4">
              <span className="absolute left-0 top-0 bottom-0 w-1 bg-red-600"></span>
              Hours
            </h3>
            <ul className="space-y-1 text-gray-400 text-sm">
              <li>Monday - Sunday</li>
              <li>10:00 AM - 11:00 PM</li>
              <li className="pt-2 text-red-500 font-semibold">Open 7 Days a Week</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-red-600/30 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">&copy; 2025 Cafe 9. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-red-500 transition font-semibold">
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-red-500 transition font-semibold">
              Instagram
            </a>
            <a href="#" className="text-gray-400 hover:text-red-500 transition font-semibold">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
