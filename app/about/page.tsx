import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { generateSEO } from "@/lib/seo"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Users, Award, Target } from "@/components/icons"

export const metadata = generateSEO({
  title: "About Us - Leading Energy Consulting Experts",
  description:
    "Learn about Sharma Energy Solutions' mission, values, and expert team. Over 15 years of experience in energy consulting, renewable integration, and sustainability solutions.",
  keywords: [
    "energy consulting company",
    "renewable energy experts",
    "sustainability consultants",
    "energy management team",
  ],
  url: "/about",
})

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We deliver exceptional results through innovative solutions and meticulous attention to detail.",
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "We build lasting relationships with our clients, working as trusted advisors and strategic partners.",
    },
    {
      icon: CheckCircle,
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical practices in all our business relationships.",
    },
    {
      icon: Award,
      title: "Innovation",
      description: "We stay at the forefront of energy technology and market trends to provide cutting-edge solutions.",
    },
  ]

  const team = [
    {
      name: "Dr. Rajesh Sharma",
      position: "Founder & CEO",
      image: "/professional-man-ceo-portrait.jpg",
      bio: "With over 20 years in energy consulting, Dr. Sharma leads our strategic vision and client relationships.",
    },
    {
      name: "Sarah Johnson",
      position: "Director of Operations",
      image: "/professional-woman-operations-director.jpg",
      bio: "Sarah oversees project delivery and ensures our solutions meet the highest quality standards.",
    },
    {
      name: "Michael Chen",
      position: "Head of Renewable Energy",
      image: "/renewable-energy-engineer-portrait.jpg",
      bio: "Michael leads our renewable energy initiatives and technology integration projects.",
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
                Empowering Energy Excellence Since 2008
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/90 leading-relaxed text-pretty">
                We are a leading energy consulting firm dedicated to helping businesses optimize their energy
                strategies, reduce costs, and achieve sustainability goals through innovative solutions and expert
                guidance.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  To transform how businesses approach energy management by providing strategic consulting services that
                  deliver measurable results in cost reduction, operational efficiency, and environmental impact.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe that smart energy decisions today create sustainable competitive advantages for tomorrow.
                </p>
              </div>
              <div className="bg-muted/30 p-8 rounded-lg">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted energy consulting partner, recognized for our expertise, innovation, and
                  commitment to creating a sustainable energy future for businesses worldwide.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">Our Values</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
                These core values guide every decision we make and every solution we deliver.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="text-center border-border">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">Leadership Team</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
                Meet the experts who drive our mission forward with decades of combined experience in energy consulting.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {team.map((member, index) => (
                <Card key={index} className="text-center border-border">
                  <CardContent className="p-6">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                    />
                    <h3 className="text-xl font-serif font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-secondary font-medium mb-3">{member.position}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 text-balance">
              Ready to Transform Your Energy Strategy?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-pretty">
              Let's discuss how our expertise can help you achieve your energy and sustainability goals.
            </p>
            <Button size="lg" variant="secondary" className="bg-secondary text-primary hover:bg-secondary/90">
              Schedule a Consultation
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
