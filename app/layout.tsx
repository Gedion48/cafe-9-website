import type React from "react"
import type { Metadata } from "next"
import { Merriweather, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Cafe 9 - Premium Café in Hawassa, Ethiopia",
  description:
    "Experience premium coffee, authentic cuisine, and elegant ambiance at Cafe 9. Located in Hussein Mall, Hawassa.",
  keywords: "café, coffee, Hawassa, Ethiopia, premium food, events",
  generator: "v0.app",
  openGraph: {
    title: "Cafe 9 - Premium Café",
    description: "Experience premium coffee and cuisine at Cafe 9 in Hawassa",
    type: "website",
  },
  icons: {
    icon: "/logo/cafe9_favicon.ico",
    apple: "/logo/cafe9_logo_256.jpg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${merriweather.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
