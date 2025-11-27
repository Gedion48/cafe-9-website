"use client"
import Hero from "@/components/hero"
import FeatureHighlights from "@/components/feature-highlights"
import SignatureItems from "@/components/signature-items"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeatureHighlights />
      <SignatureItems />
      <Footer />
    </main>
  )
}
