import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ExternalLink } from "@/components/icons"

export function ProjectsSection() {
  const projects = [
    {
      title: "Manufacturing Plant Solar Integration",
      client: "TechCorp Industries",
      category: "Solar & Storage",
      image: "/industrial-solar-panel-installation-manufacturing.jpg",
      description:
        "Implemented a 2MW solar system with battery storage, reducing energy costs by 35% and achieving carbon neutrality.",
      results: ["35% cost reduction", "2MW solar capacity", "Carbon neutral operations", "ROI in 4.2 years"],
      technologies: ["Solar PV", "Battery Storage", "Smart Inverters", "Energy Management System"],
    },
    {
      title: "Multi-Site Energy Procurement Strategy",
      client: "Retail Chain Corp",
      category: "Energy Procurement",
      image: "/retail-store-energy-management-system.jpg",
      description:
        "Developed comprehensive procurement strategy for 150+ retail locations, securing favorable long-term contracts.",
      results: [
        "$2.3M annual savings",
        "150+ locations optimized",
        "15-year contract secured",
        "Price volatility protection",
      ],
      technologies: ["Market Analysis", "Contract Negotiation", "Risk Management", "Portfolio Optimization"],
    },
    {
      title: "Hospital Decarbonisation Program",
      client: "Regional Medical Center",
      category: "Decarbonisation",
      image: "/hospital-sustainable-energy-systems-medical-facili.jpg",
      description:
        "Comprehensive decarbonisation roadmap including efficiency upgrades, renewable integration, and electrification.",
      results: [
        "60% emissions reduction",
        "Net-zero by 2030 pathway",
        "$1.8M annual savings",
        "LEED Platinum certification",
      ],
      technologies: ["Heat Pumps", "LED Lighting", "Building Automation", "Renewable Energy"],
    },
    {
      title: "Data Center Energy Optimization",
      client: "CloudTech Solutions",
      category: "Energy Data Management",
      image: "/data-center-energy-monitoring-servers-cooling.jpg",
      description:
        "Advanced monitoring and optimization system reducing PUE from 1.8 to 1.2 while maintaining 99.9% uptime.",
      results: ["33% efficiency improvement", "PUE reduced to 1.2", "99.9% uptime maintained", "$850K annual savings"],
      technologies: ["IoT Sensors", "AI Analytics", "Predictive Maintenance", "Cooling Optimization"],
    },
    {
      title: "University Campus Microgrid",
      client: "State University",
      category: "Renewable Energy",
      image: "/university-campus-microgrid-renewable-energy-solar.jpg",
      description: "Design and implementation of campus microgrid with solar, wind, and storage for energy resilience.",
      results: [
        "Energy independence achieved",
        "40% renewable energy",
        "Grid resilience improved",
        "$1.2M annual savings",
      ],
      technologies: ["Solar PV", "Wind Turbines", "Battery Storage", "Microgrid Controller"],
    },
    {
      title: "Industrial Risk Management Portfolio",
      client: "Chemical Manufacturing Co",
      category: "Risk Management",
      image: "/industrial-chemical-plant-energy-risk-management.jpg",
      description:
        "Comprehensive hedging strategy protecting against energy price volatility while maintaining operational flexibility.",
      results: [
        "Price volatility reduced 70%",
        "Budget certainty achieved",
        "Operational flexibility maintained",
        "$3.2M risk mitigation",
      ],
      technologies: ["Financial Hedging", "Market Analysis", "Portfolio Modeling", "Risk Assessment"],
    },
  ]

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-foreground mb-4 lg:mb-6 text-balance">
              Featured Projects
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed text-pretty">
              Explore our successful energy consulting projects that have delivered measurable results for clients
              across various industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group overflow-hidden h-full flex flex-col"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 sm:h-52 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 lg:top-4 lg:left-4">
                    <Badge
                      variant="secondary"
                      className="bg-secondary text-secondary-foreground text-xs lg:text-sm font-medium"
                    >
                      {project.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4 lg:p-6 space-y-4 lg:space-y-5 flex-1 flex flex-col">
                  <div className="flex-1">
                    <h3 className="font-serif text-lg lg:text-xl xl:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 text-balance">
                      {project.title}
                    </h3>
                    <p className="text-xs lg:text-sm text-muted-foreground mb-3 font-medium">{project.client}</p>
                    <p className="text-muted-foreground text-sm lg:text-base leading-relaxed text-pretty">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2 lg:mb-3 text-sm lg:text-base">Key Results:</h4>
                    <ul className="space-y-1.5 lg:space-y-2">
                      {project.results.slice(0, 3).map((result, resultIndex) => (
                        <li
                          key={resultIndex}
                          className="flex items-start gap-2 lg:gap-3 text-xs lg:text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-secondary rounded-full mt-1.5 lg:mt-2 flex-shrink-0"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 lg:gap-2">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs lg:text-sm px-2 py-1">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs lg:text-sm px-2 py-1">
                        +{project.technologies.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <Button
                    variant="ghost"
                    className="w-full justify-between text-primary hover:text-secondary hover:bg-secondary/10 mt-4 lg:mt-6 h-10 lg:h-11 text-sm lg:text-base font-medium"
                  >
                    View Case Study
                    <ExternalLink className="h-4 w-4 lg:h-5 lg:w-5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 lg:mt-16">
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent h-12 lg:h-14 px-6 lg:px-8 text-base lg:text-lg font-medium"
            >
              View All Projects
              <ArrowRight className="ml-2 h-5 w-5 lg:h-6 lg:w-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
