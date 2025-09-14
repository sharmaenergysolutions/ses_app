import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ProjectsSection } from "@/components/projects-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PartnersSection } from "@/components/partners-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { generateSEO } from "@/lib/seo"

export const metadata = generateSEO({
  title: "Home",
  description:
    "Transform your energy strategy with Sharma Energy Solutions. Expert consulting services for energy procurement, renewable integration, risk management, and decarbonisation. Reduce costs and environmental impact.",
  keywords: [
    "energy consulting services",
    "energy procurement consulting",
    "renewable energy solutions",
    "decarbonisation strategy",
    "solar energy consulting",
    "energy risk management",
    "sustainability consulting",
    "energy efficiency optimization",
    "carbon footprint reduction",
    "smart energy solutions",
  ],
})

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <TestimonialsSection />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
