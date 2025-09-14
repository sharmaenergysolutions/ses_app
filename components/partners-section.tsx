import { Button } from "@/components/ui/button"
export function PartnersSection() {
  const partners = [
    {
      name: "SolarTech Solutions",
      logo: "/solar-technology-company-logo.jpg",
      category: "Solar Technology",
    },
    {
      name: "GreenGrid Energy",
      logo: "/green-energy-grid-company-logo.jpg",
      category: "Grid Solutions",
    },
    {
      name: "EcoStorage Systems",
      logo: "/energy-storage-systems-company-logo.jpg",
      category: "Energy Storage",
    },
    {
      name: "WindPower Dynamics",
      logo: "/wind-power-company-logo.jpg",
      category: "Wind Energy",
    },
    {
      name: "SmartMeter Analytics",
      logo: "/placeholder.svg?height=60&width=120",
      category: "Data Analytics",
    },
    {
      name: "CleanTech Innovations",
      logo: "/placeholder.svg?height=60&width=120",
      category: "Clean Technology",
    },
    {
      name: "EnergyFlow Management",
      logo: "/placeholder.svg?height=60&width=120",
      category: "Energy Management",
    },
    {
      name: "Sustainable Solutions Inc",
      logo: "/placeholder.svg?height=60&width=120",
      category: "Sustainability",
    },
  ]

  return (
    <section id="partners" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
              Our Trusted Partners
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              We collaborate with industry-leading technology providers and solution partners to deliver comprehensive
              energy solutions for our clients.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-6 rounded-lg border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  className="h-12 w-auto object-contain mb-4 grayscale group-hover:grayscale-0 transition-all duration-300"
                />
                <h3 className="font-medium text-foreground text-center text-sm mb-1">{partner.name}</h3>
                <p className="text-xs text-muted-foreground text-center">{partner.category}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-6">Interested in becoming a partner?</p>
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Partner With Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
