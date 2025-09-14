import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section"
import { generateSEO } from "@/lib/seo"

export const metadata = generateSEO({
  title: "Contact Us - Get Your Energy Consultation",
  description:
    "Contact Sharma Energy Solutions for expert energy consulting services. Schedule a free consultation to discuss your energy procurement, renewable integration, and sustainability needs.",
  keywords: [
    "contact energy consultant",
    "energy consulting consultation",
    "energy solutions contact",
    "renewable energy consultation",
  ],
  url: "/contact",
})

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-balance">
                Let's Transform Your Energy Strategy
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
                Ready to reduce costs, minimize risks, and advance your sustainability goals? Get in touch with our
                energy consulting experts today.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
