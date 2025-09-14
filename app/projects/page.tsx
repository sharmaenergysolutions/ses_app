import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { generateSEO } from "@/lib/seo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, Building, Target } from "@/components/icons"

export const metadata = generateSEO({
  title: "Project Case Studies - Proven Energy Solutions",
  description:
    "Explore our successful energy consulting projects including solar installations, decarbonisation programs, and energy procurement strategies with measurable results.",
  keywords: [
    "energy consulting case studies",
    "solar project examples",
    "decarbonisation success stories",
    "energy procurement results",
  ],
  url: "/projects",
})

export default function ProjectsPage() {
  const projects = [
    {
      id: "1",
      title: "Manufacturing Plant Solar Integration",
      client: "TechCorp Industries",
      category: "Solar & Storage",
      image: "/industrial-solar-panel-installation-manufacturing.jpg",
      description:
        "Complete solar and battery storage system for a 200,000 sq ft manufacturing facility, achieving 60% renewable energy integration.",
      results: [
        "35% reduction in energy costs",
        "1.2 MW solar installation",
        "500 kWh battery storage",
        "ROI achieved in 4.2 years",
      ],
      completionDate: "December 2023",
      duration: "8 months",
      location: "Austin, Texas",
    },
    {
      id: "2",
      title: "Multi-Site Energy Procurement Strategy",
      client: "Retail Chain Corp",
      category: "Energy Procurement",
      image: "/retail-store-energy-management-system.jpg",
      description:
        "Strategic energy procurement and contract negotiation for 150+ retail locations across multiple states.",
      results: [
        "28% reduction in energy costs",
        "3-year fixed-rate contracts",
        "Standardized billing processes",
        "$2.4M annual savings",
      ],
      completionDate: "November 2023",
      duration: "6 months",
      location: "Multi-state",
    },
    {
      id: "3",
      title: "Hospital Decarbonisation Program",
      client: "Regional Medical Center",
      category: "Decarbonisation",
      image: "/hospital-sustainable-energy-systems-medical-facili.jpg",
      description:
        "Comprehensive decarbonisation strategy and implementation for a 500-bed medical facility targeting net-zero by 2030.",
      results: [
        "45% reduction in carbon emissions",
        "Energy efficiency improvements",
        "Renewable energy integration",
        "$1.8M annual cost savings",
      ],
      completionDate: "Ongoing",
      duration: "18 months",
      location: "Denver, Colorado",
    },
    {
      id: "4",
      title: "University Campus Microgrid",
      client: "State University",
      category: "Renewable Energy",
      image: "/university-campus-solar-microgrid-system.jpg",
      description:
        "Design and implementation of a campus-wide microgrid system with solar, storage, and smart grid technologies.",
      results: [
        "40% renewable energy integration",
        "Grid independence capability",
        "Student research opportunities",
        "15-year energy cost stability",
      ],
      completionDate: "September 2023",
      duration: "12 months",
      location: "California",
    },
    {
      id: "5",
      title: "Data Center Energy Optimization",
      client: "CloudTech Solutions",
      category: "Energy Data Management",
      image: "/data-center-energy-monitoring-optimization.jpg",
      description:
        "Advanced energy monitoring and optimization system for a 50MW data center facility with AI-driven efficiency improvements.",
      results: [
        "22% reduction in PUE",
        "Real-time monitoring system",
        "Predictive maintenance alerts",
        "$3.2M annual savings",
      ],
      completionDate: "October 2023",
      duration: "10 months",
      location: "Virginia",
    },
    {
      id: "6",
      title: "Industrial Risk Management Program",
      client: "Chemical Manufacturing Inc",
      category: "Risk Management",
      image: "/industrial-facility-energy-risk-management.jpg",
      description:
        "Comprehensive energy risk assessment and hedging strategy for a large chemical manufacturing operation.",
      results: [
        "Price volatility protection",
        "Budget certainty achieved",
        "Regulatory compliance",
        "Risk exposure reduced by 60%",
      ],
      completionDate: "August 2023",
      duration: "4 months",
      location: "Louisiana",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-balance">
                Proven Results Across Industries
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
                Explore our successful energy consulting projects that have delivered measurable cost savings,
                sustainability improvements, and operational excellence for our clients.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {projects.map((project) => (
                <Card
                  key={project.id}
                  className="border-border hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                >
                  <div className="relative">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-secondary text-primary">
                        {project.category}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="font-serif text-xl text-foreground mb-2">{project.title}</CardTitle>
                    <p className="text-secondary font-medium mb-2">{project.client}</p>
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Key Results:</h4>
                        <ul className="space-y-1">
                          {project.results.map((result, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Target className="h-4 w-4 text-primary flex-shrink-0" />
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground pt-2 border-t border-border">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {project.completionDate}
                        </div>
                        <div className="flex items-center gap-1">
                          <Building className="h-4 w-4" />
                          {project.location}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">Our Impact</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
                Measurable results that demonstrate the value of strategic energy consulting.
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { number: "150+", label: "Projects Completed", description: "Across multiple industries" },
                { number: "$50M+", label: "Client Savings", description: "Annual cost reductions achieved" },
                { number: "40%", label: "Average Savings", description: "Typical energy cost reduction" },
                { number: "95%", label: "Client Satisfaction", description: "Would recommend our services" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-lg font-serif font-bold text-foreground mb-1">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 text-balance">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-pretty">
              Let's discuss how we can deliver similar results for your organization.
            </p>
            <Button size="lg" variant="secondary" className="bg-secondary text-primary hover:bg-secondary/90">
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
