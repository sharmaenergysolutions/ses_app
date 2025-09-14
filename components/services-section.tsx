import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Shield, Leaf, TrendingDown, Sun, BarChart3, ArrowRight } from "@/components/icons"
import Link from "next/link"

export function ServicesSection() {
  const services = [
    {
      icon: ShoppingCart,
      title: "Energy Procurement",
      slug: "energy-procurement",
      description:
        "Strategic sourcing and contract negotiation to secure optimal energy rates and terms for your business.",
      features: [
        "Market analysis and forecasting",
        "Supplier evaluation and selection",
        "Contract negotiation and management",
        "Risk assessment and mitigation",
      ],
    },
    {
      icon: Shield,
      title: "Risk Management",
      slug: "risk-management",
      description: "Comprehensive risk assessment and hedging strategies to protect against energy price volatility.",
      features: [
        "Price volatility analysis",
        "Hedging strategy development",
        "Portfolio optimization",
        "Regulatory compliance",
      ],
    },
    {
      icon: Leaf,
      title: "Renewable Energy",
      slug: "renewable-energy",
      description: "End-to-end renewable energy solutions from feasibility studies to implementation and monitoring.",
      features: [
        "Renewable energy assessments",
        "Technology selection and sizing",
        "Financial modeling and incentives",
        "Project management and oversight",
      ],
    },
    {
      icon: TrendingDown,
      title: "Decarbonisation",
      slug: "decarbonisation",
      description: "Strategic roadmaps to reduce carbon footprint and achieve net-zero emissions goals.",
      features: [
        "Carbon footprint assessment",
        "Decarbonisation strategy development",
        "Technology roadmap planning",
        "Progress monitoring and reporting",
      ],
    },
    {
      icon: Sun,
      title: "Solar & Storage",
      slug: "solar-storage",
      description: "Custom solar and energy storage solutions designed to maximize savings and energy independence.",
      features: [
        "Site assessment and design",
        "Financial analysis and modeling",
        "Installation project management",
        "Performance monitoring and optimization",
      ],
    },
    {
      icon: BarChart3,
      title: "Energy Data Management",
      slug: "energy-data-management",
      description:
        "Advanced analytics and monitoring systems to optimize energy consumption and identify savings opportunities.",
      features: [
        "Energy monitoring and analytics",
        "Consumption pattern analysis",
        "Efficiency opportunity identification",
        "Automated reporting and alerts",
      ],
    },
  ]

  return (
    <section id="services" className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              Our Expertise
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Comprehensive Energy Solutions
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Transform your energy strategy with our expert consulting services designed to optimize costs, reduce
              risks, and advance your sustainability goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-0 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group bg-white"
              >
                <CardHeader className="pb-6 pt-8 px-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
                    <service.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <CardTitle className="font-serif text-2xl lg:text-3xl text-gray-900 leading-tight">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8 space-y-6">
                  <p className="text-gray-600 leading-relaxed text-base lg:text-lg">{service.description}</p>

                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 text-gray-700">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2.5 flex-shrink-0"></div>
                        <span className="text-sm lg:text-base leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={`/services/${service.slug}`}>
                    <Button
                      variant="ghost"
                      className="w-full justify-between text-primary hover:text-white hover:bg-primary mt-8 py-3 text-base font-medium transition-all duration-300"
                    >
                      Learn More
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16 lg:mt-20">
            <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
              <h3 className="text-2xl lg:text-3xl font-serif font-bold text-gray-900 mb-4">
                Ready to Optimize Your Energy Strategy?
              </h3>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                Schedule a free consultation to discuss your energy needs and discover how we can help reduce costs.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-8 py-4 text-lg font-medium">
                  Schedule a Consultation
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
