import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Target, Users, Zap } from "@/components/icons"

export function AboutSection() {
  const values = [
    {
      icon: Target,
      title: "Strategic Focus",
      description: "We align energy strategies with your business objectives for maximum impact.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our consultants bring decades of experience in energy markets and sustainability.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We leverage cutting-edge technology and data analytics for optimal solutions.",
    },
    {
      icon: CheckCircle,
      title: "Proven Results",
      description: "Track record of delivering measurable cost savings and efficiency improvements.",
    },
  ]

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-foreground mb-4 lg:mb-6 text-balance">
              About Sharma Energy Solutions
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed text-pretty">
              Founded on the principle that smart energy management drives business success, we partner with
              organizations to navigate the complex energy landscape and achieve sustainable growth.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center mb-12 lg:mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-foreground text-balance">
                Our Consulting Philosophy
              </h3>
              <div className="space-y-4 lg:space-y-6">
                <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
                  We believe that every business deserves access to clean, affordable, and reliable energy. Our approach
                  combines deep market knowledge with innovative thinking to deliver customized solutions that drive
                  both financial and environmental performance.
                </p>
                <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
                  From Fortune 500 companies to growing enterprises, we've helped organizations across industries reduce
                  energy costs by up to 30% while advancing their sustainability goals.
                </p>
              </div>

              <div className="space-y-3 lg:space-y-4 pt-4">
                <div className="flex items-center gap-3 lg:gap-4">
                  <CheckCircle className="h-5 w-5 lg:h-6 lg:w-6 text-secondary flex-shrink-0" />
                  <span className="text-foreground font-medium text-sm lg:text-base">
                    15+ years of industry expertise
                  </span>
                </div>
                <div className="flex items-center gap-3 lg:gap-4">
                  <CheckCircle className="h-5 w-5 lg:h-6 lg:w-6 text-secondary flex-shrink-0" />
                  <span className="text-foreground font-medium text-sm lg:text-base">
                    500+ successful project implementations
                  </span>
                </div>
                <div className="flex items-center gap-3 lg:gap-4">
                  <CheckCircle className="h-5 w-5 lg:h-6 lg:w-6 text-secondary flex-shrink-0" />
                  <span className="text-foreground font-medium text-sm lg:text-base">$50M+ in client cost savings</span>
                </div>
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <img
                src="/professional-energy-consulting-team-meeting.jpg"
                alt="Sharma Energy Solutions team"
                className="rounded-xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 bg-secondary text-secondary-foreground p-4 lg:p-6 rounded-xl shadow-xl">
                <div className="text-xl lg:text-2xl xl:text-3xl font-bold">98%</div>
                <div className="text-xs lg:text-sm font-medium">Client Retention</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                <CardContent className="p-4 lg:p-6 text-center">
                  <div className="w-12 h-12 lg:w-14 lg:h-14 bg-secondary/10 group-hover:bg-secondary/20 rounded-xl flex items-center justify-center mx-auto mb-3 lg:mb-4 transition-colors duration-300">
                    <value.icon className="h-6 w-6 lg:h-7 lg:w-7 text-secondary" />
                  </div>
                  <h4 className="font-serif font-bold text-foreground mb-2 text-base lg:text-lg text-balance">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground text-xs lg:text-sm leading-relaxed text-pretty">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
