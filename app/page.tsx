import { HeroSection } from "@/components/hero-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { AboutArtistSection } from "@/components/about-artist-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import FAQSection from "@/components/faq-section"
import { SocialFooter } from "@/components/social-footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PortfolioSection />
      <AboutArtistSection />
      <TestimonialsSection />
      <FAQSection />
      <SocialFooter />
    </main>
  )
}
