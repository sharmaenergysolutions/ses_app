import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { generateSEO } from "@/lib/seo"
import { ArrowLeft, CheckCircle, ArrowRight } from "@/components/icons"
import Link from "next/link"
import Image from "next/image"

// Mock services data
const services = {
  "energy-procurement": {
    title: "Energy Procurement",
    description: "Strategic energy sourcing and contract negotiation to optimize costs and reduce risks.",
    content: `
      <p>Our energy procurement services help businesses navigate complex energy markets to secure optimal contracts that balance cost, risk, and sustainability goals.</p>
      
      <h2>Our Approach</h2>
      <p>We analyze your energy usage patterns, market conditions, and business objectives to develop customized procurement strategies that deliver measurable results.</p>
      
      <h2>Key Benefits</h2>
      <ul>
        <li>Reduced energy costs through strategic market timing</li>
        <li>Risk mitigation through diversified contract portfolios</li>
        <li>Transparent reporting and ongoing market insights</li>
        <li>Compliance with regulatory requirements</li>
      </ul>
    `,
    features: [
      "Market Analysis & Forecasting",
      "Contract Negotiation",
      "Risk Assessment",
      "Supplier Management",
      "Regulatory Compliance",
      "Cost Optimization",
    ],
    image: "/energy-procurement-business-meeting.jpg",
  },
  "renewable-energy": {
    title: "Renewable Energy Solutions",
    description: "Comprehensive renewable energy integration and sustainability planning.",
    content: `
      <p>Transform your energy portfolio with our comprehensive renewable energy solutions designed to reduce costs, minimize environmental impact, and enhance your corporate sustainability profile.</p>
      
      <h2>Solar & Wind Integration</h2>
      <p>We design and implement solar and wind energy systems tailored to your specific needs, ensuring maximum efficiency and return on investment.</p>
      
      <h2>Sustainability Strategy</h2>
      <p>Our team develops comprehensive sustainability roadmaps that align with your business objectives and regulatory requirements.</p>
    `,
    features: [
      "Solar System Design",
      "Wind Energy Assessment",
      "Grid Integration",
      "Energy Storage Solutions",
      "Sustainability Reporting",
      "Carbon Credit Management",
    ],
    image: "/renewable-energy-solar-wind-farm.jpg",
  },
}

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const service = services[params.slug as keyof typeof services]

  if (!service) {
    return generateSEO({
      title: "Service Not Found",
      description: "The requested service could not be found.",
    })
  }

  return generateSEO({
    title: service.title,
    description: service.description,
  })
}

export default async function ServiceDetail(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const service = services[params.slug as keyof typeof services]

  if (!service) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Service Not Found</h1>
            <p className="text-gray-600 mb-8">The service you're looking for doesn't exist.</p>
            <Link href="/services" className="btn-primary">
              Back to Services
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="bg-gradient-to-br from-primary to-primary/90 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <nav className="mb-8">
              <Link
                href="/services"
                className="inline-flex items-center text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Services
              </Link>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-6xl font-serif font-bold mb-6 leading-tight">{service.title}</h1>
                <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed">{service.description}</p>
                <Link href="/contact" className="btn-secondary">
                  Get Started Today
                </Link>
              </div>
              <div>
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  width={600}
                  height={400}
                  className="w-full h-64 lg:h-80 object-cover rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <div
                  className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: service.content }}
                />
              </div>

              <div>
                <div className="bg-gray-50 p-8 rounded-xl">
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Key Features</h3>
                  <ul className="space-y-4">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-accent mt-1 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 p-6 bg-primary text-white rounded-xl">
                  <h4 className="text-xl font-bold mb-3">Ready to Get Started?</h4>
                  <p className="mb-4 text-white/90">Schedule a free consultation to discuss your energy needs.</p>
                  <Link href="/contact" className="btn-secondary w-full text-center">
                    Schedule Consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-center text-gray-900 mb-12">
              Related Services
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(services)
                .filter(([slug]) => slug !== params.slug)
                .slice(0, 3)
                .map(([slug, relatedService]) => (
                  <div key={slug} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{relatedService.title}</h3>
                    <p className="text-gray-600 mb-4">{relatedService.description}</p>
                    <Link
                      href={`/services/${slug}`}
                      className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
