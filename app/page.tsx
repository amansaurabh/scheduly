import Navbar from "@/components/landing/Navbar"
import Hero from "@/components/landing/Hero"
import SocialProof from "@/components/landing/SocialProof"
import Features from "@/components/landing/Features"
import Testimonials from "@/components/landing/Testimonials"
import Pricing from "@/components/landing/Pricing"
import CTA from "@/components/landing/CTA"
import FAQ from "@/components/landing/FAQ"
import Footer from "@/components/landing/Footer"

export default function LandingPage() {
  return (
    <div className="bg-[#0B0F19] text-white">
      <Navbar />
      <Hero />
      <SocialProof />

      <section id="features" className="bg-[#0F172A]">
        <Features />
      </section>

      <Testimonials />

      <section id="pricing" className="bg-[#0F172A]">
        <Pricing />
      </section>

      <CTA />
      <FAQ />
      <Footer />
    </div>
  )
}
