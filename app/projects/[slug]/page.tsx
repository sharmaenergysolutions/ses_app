import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { generateSEO } from "@/lib/seo"
import { ArrowLeft, Calendar, MapPin, TrendingUp } from "@/components/icons"
import Link from "next/link"
import Image from "next/image"

// Mock projects data
const projects = {
  "manufacturing-solar-integration": {
    title: "Manufacturing Plant Solar Integration",
    client: "TechCorp Manufacturing",
    location: "Mumbai, Maharashtra",
    date: "2023-12-15",
    category: "Solar Energy",
    description:
      "Complete solar energy integration for a 50,000 sq ft manufacturing facility, reducing energy costs by 40% annually.",
    challenge:
      "TechCorp Manufacturing faced rising energy costs and wanted to reduce their carbon footprint while maintaining operational efficiency.",
    solution:
      "We designed and implemented a 500kW rooftop solar system with battery storage, integrated with their existing electrical infrastructure.",
    results: [
      "40% reduction in energy costs",
      "500 tons CO2 emissions saved annually",
      "ROI achieved in 4.2 years",
      "100% renewable energy during peak hours",
    ],
    images: ["/solar-panels-manufacturing-plant-rooftop.jpg", "/industrial-solar-installation.jpg", "/solar-monitoring-dashboard.png"],
  },
  "retail-chain-energy-optimization": {
    title: "Retail Chain Energy Optimization",
    client: "GreenMart Retail",
    location: "Delhi NCR",
    date: "2023-10-20",
    category: "Energy Efficiency",
    description:
      "Comprehensive energy optimization across 25 retail locations, implementing smart energy management systems.",
    challenge:
      "GreenMart needed to reduce operational costs across multiple locations while improving energy efficiency and customer comfort.",
    solution:
      "Implemented IoT-based energy management systems, LED lighting upgrades, and HVAC optimization across all locations.",
    results: [
      "35% reduction in energy consumption",
      "₹2.5 crore annual savings",
      "Improved customer comfort scores",
      "Real-time energy monitoring",
    ],
    images: ["/retail-store-led-lighting-modern.jpg", "/smart-energy-management-system.jpg", "/retail-chain-energy-dashboard.jpg"],
  },
}

export async function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const project = projects[params.slug as keyof typeof projects]

  if (!project) {
    return generateSEO({
      title: "Project Not Found",
      description: "The requested project could not be found.",
    })
  }

  return generateSEO({
    title: project.title,
    description: project.description,
  })
}

export default async function ProjectDetail(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const project = projects[params.slug as keyof typeof projects]

  if (!project) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Project Not Found</h1>
            <p className="text-gray-600 mb-8">The project you're looking for doesn't exist.</p>
            <Link href="/projects" className="btn-primary">
              Back to Projects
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
        <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <nav className="mb-8">
              <Link
                href="/projects"
                className="inline-flex items-center text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Projects
              </Link>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block bg-accent text-gray-900 px-4 py-2 rounded-full text-sm font-medium mb-4">
                  {project.category}
                </div>
                <h1 className="text-4xl lg:text-6xl font-serif font-bold mb-6 leading-tight">{project.title}</h1>
                <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed">{project.description}</p>

                <div className="grid sm:grid-cols-3 gap-6 text-sm">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-accent" />
                    <span>{new Date(project.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-accent" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 mr-2 text-accent" />
                    <span>{project.client}</span>
                  </div>
                </div>
              </div>
              <div>
                <Image
                  src={project.images[0] || "/placeholder.svg"}
                  alt={project.title}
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
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">The Challenge</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-8">{project.challenge}</p>

                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Our Solution</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{project.solution}</p>
              </div>

              <div>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Key Results</h2>
                <div className="bg-primary/5 p-8 rounded-xl border border-primary/10">
                  <ul className="space-y-4">
                    {project.results.map((result, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-accent rounded-full mt-3 mr-4 flex-shrink-0"></div>
                        <span className="text-gray-700 text-lg">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-center text-gray-900 mb-12">
              Project Gallery
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {project.images.map((image, index) => (
                <div key={index} className="group cursor-pointer">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${project.title} - Image ${index + 1}`}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover rounded-xl shadow-sm group-hover:shadow-lg transition-shadow"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-6">
              Ready to Start Your Energy Transformation?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let us help you achieve similar results with a customized energy solution for your business.
            </p>
            <Link href="/contact" className="btn-secondary">
              Schedule a Consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
