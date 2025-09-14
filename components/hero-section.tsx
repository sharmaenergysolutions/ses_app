import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Zap, TrendingUp, Shield, Leaf } from "@/components/icons"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-primary via-primary/95 to-primary/90 overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.1)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(212,175,55,0.08)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-8 mt-30">
            <div className="inline-flex items-center px-4 py-2 bg-secondary/20 backdrop-blur-sm rounded-full text-secondary font-semibold text-sm mb-6 border border-secondary">
              <Zap className="w-4 h-4 mr-2" />
              Leading Energy Consulting Experts
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white mb-6 text-balance leading-tight">
              Empowering Businesses with{" "}
              <span className="text-secondary bg-gradient-to-r from-secondary to-secondary/80 bg-clip-text text-transparent">
                Smarter Energy Solutions
              </span>
            </h1>
          </div>

          <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-12 max-w-5xl mx-auto text-pretty font-light leading-relaxed">
            Transform your energy strategy with our expert consulting services. From procurement to renewable
            integration, we deliver sustainable solutions that reduce costs and environmental impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
            <Button
              size="lg"
              variant="secondary"
              className="bg-secondary text-primary hover:bg-secondary/90 text-xl px-12 py-4 h-auto rounded-full font-semibold shadow-2xl hover:shadow-secondary/25 transition-all duration-300 hover:scale-105 border-2 border-secondary"
            >
              Get a Consultation
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 text-xl px-12 py-4 h-auto bg-white/5 backdrop-blur-sm rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              <Play className="mr-3 h-6 w-6" />
              Explore Services
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-t border-white/20">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-full mb-4 group-hover:bg-secondary/30 transition-colors duration-300">
                <TrendingUp className="w-8 h-8 text-secondary" />
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-secondary mb-2 font-serif">500+</div>
              <div className="text-white/80 text-lg font-medium">Projects Completed</div>
            </div>
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-full mb-4 group-hover:bg-secondary/30 transition-colors duration-300">
                <span className="text-secondary font-bold text-2xl">$</span>
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-secondary mb-2 font-serif">$50M+</div>
              <div className="text-white/80 text-lg font-medium">Cost Savings</div>
            </div>
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-full mb-4 group-hover:bg-secondary/30 transition-colors duration-300">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-secondary mb-2 font-serif">15+</div>
              <div className="text-white/80 text-lg font-medium">Years Experience</div>
            </div>
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-full mb-4 group-hover:bg-secondary/30 transition-colors duration-300">
                <Leaf className="w-8 h-8 text-secondary" />
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-secondary mb-2 font-serif">98%</div>
              <div className="text-white/80 text-lg font-medium">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-20 left-10 w-2 h-2 bg-secondary rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-3 h-3 bg-secondary/50 rounded-full opacity-40 animate-pulse delay-1000"></div>
      <div className="absolute bottom-40 left-20 w-1 h-1 bg-secondary rounded-full opacity-80 animate-pulse delay-500"></div>
    </section>
  )
}
