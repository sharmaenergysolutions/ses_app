import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { generateSEO } from "@/lib/seo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Shield, Leaf, Target, Sun, BarChart3, CheckCircle, ArrowRight } from "@/components/icons"

export const metadata = generateSEO({
  title: "Energy Consulting Services - Comprehensive Solutions",
  description:
    "Comprehensive energy consulting services including procurement, risk management, renewable energy, decarbonisation, solar & storage, and energy data management.",
  keywords: [
    "energy consulting services",
    "energy procurement",
    "renewable energy consulting",
    "decarbonisation",
    "solar energy",
    "energy risk management",
  ],
  url: "/services",
})

export default function ServicesPage() {
  const services = [
    {
      icon: ShoppingCart,
      title: "Energy Procurement",
      description:
        "Strategic sourcing and contract negotiation to secure optimal energy rates and terms for your business.",
      features: [
        "Market analysis and forecasting",
        "Contract negotiation and management",
        "Supplier evaluation and selection",
        "Cost optimization strategies",
      ],
      benefits: "Reduce energy costs by 15-30% through strategic procurement",
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Comprehensive risk assessment and hedging strategies to protect against energy price volatility.",
      features: [
        "Price risk assessment",
        "Hedging strategy development",
        "Portfolio optimization",
        "Regulatory compliance",
      ],
      benefits: "Minimize exposure to energy price volatility and budget uncertainty",
    },
    {
      icon: Leaf,
      title: "Renewable Energy",
      description: "End-to-end renewable energy solutions from feasibility studies to implementation and monitoring.",
      features: [
        "Feasibility studies and site assessment",
        "Technology selection and design",
        "Project management and implementation",
        "Performance monitoring and optimization",
      ],
      benefits: "Achieve 40-60% renewable energy integration with positive ROI",
    },
    {
      icon: Target,
      title: "Decarbonisation",
      description:
        "Strategic roadmaps and implementation support to achieve net-zero emissions and sustainability goals.",
      features: [
        "Carbon footprint assessment",
        "Decarbonisation roadmap development",
        "Implementation planning",
        "Progress monitoring and reporting",
      ],
      benefits: "Achieve net-zero emissions while maintaining operational efficiency",
    },
    {
      icon: Sun,
      title: "Solar & Storage",
      description: "Comprehensive solar and energy storage solutions tailored to your facility's needs and goals.",
      features: [
        "Solar system design and sizing",
        "Energy storage integration",
        "Grid interconnection support",
        "Performance optimization",
      ],
      benefits: "Reduce energy costs by 35-50% with solar and storage systems",
    },
    {
      icon: BarChart3,
      title: "Energy Data Management",
      description:
        "Advanced analytics and monitoring systems to optimize energy consumption and identify savings opportunities.",
      features: [
        "Energy monitoring and analytics",
        "Consumption pattern analysis",
        "Efficiency opportunity identification",
        "Automated reporting and alerts",
      ],
      benefits: "Identify 10-20% additional energy savings through data insights",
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
                Comprehensive Energy Consulting Services
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
                From strategic procurement to renewable integration, we provide end-to-end energy solutions that reduce
                costs, minimize risks, and advance your sustainability goals.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <service.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="font-serif text-xl text-foreground mb-2">{service.title}</CardTitle>
                        <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Key Features:</h4>
                        <ul className="space-y-1">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-muted/30 p-3 rounded-lg">
                        <Badge variant="secondary" className="mb-2">
                          Expected Outcome
                        </Badge>
                        <p className="text-sm text-muted-foreground">{service.benefits}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">Our Proven Process</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
                We follow a systematic approach to ensure successful project delivery and measurable results.
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Assessment",
                  description: "Comprehensive analysis of your current energy situation and goals",
                },
                {
                  step: "02",
                  title: "Strategy",
                  description: "Development of customized solutions and implementation roadmap",
                },
                {
                  step: "03",
                  title: "Implementation",
                  description: "Expert project management and solution deployment",
                },
                {
                  step: "04",
                  title: "Optimization",
                  description: "Ongoing monitoring, support, and performance optimization",
                },
              ].map((phase, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    {phase.step}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-foreground mb-3">{phase.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 text-balance">
              Ready to Optimize Your Energy Strategy?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-pretty">
              Let's discuss which services can deliver the greatest impact for your business.
            </p>
            <Button size="lg" variant="secondary" className="bg-secondary text-primary hover:bg-secondary/90">
              Get a Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
