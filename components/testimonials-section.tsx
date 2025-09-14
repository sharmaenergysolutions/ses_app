"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star, Quote } from "@/components/icons"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "Chief Operations Officer",
      company: "TechCorp Industries",
      content:
        "Sharma Energy Solutions transformed our energy strategy completely. Their solar integration project not only reduced our costs by 35% but also helped us achieve carbon neutrality ahead of schedule. The team's expertise and professionalism were exceptional throughout the entire process.",
      rating: 5,
      image: "/professional-woman-executive.png",
    },
    {
      name: "Michael Chen",
      position: "Facilities Director",
      company: "Regional Medical Center",
      content:
        "The decarbonisation program designed by Sharma Energy Solutions exceeded all our expectations. We're now on track to achieve net-zero emissions by 2030 while saving $1.8M annually. Their comprehensive approach and attention to detail made all the difference.",
      rating: 5,
      image: "/professional-man-facilities-director-portrait.jpg",
    },
    {
      name: "Emily Rodriguez",
      position: "Sustainability Manager",
      company: "State University",
      content:
        "Working with Sharma Energy Solutions on our campus microgrid project was a game-changer. They delivered energy independence and 40% renewable energy integration while maintaining our budget. Their innovative solutions and project management were outstanding.",
      rating: 5,
      image: "/sustainability-manager-portrait.png",
    },
    {
      name: "David Thompson",
      position: "CFO",
      company: "Retail Chain Corp",
      content:
        "The energy procurement strategy developed by Sharma Energy Solutions saved us $2.3M annually across our 150+ locations. Their market analysis and contract negotiation skills are unmatched. We couldn't be happier with the results.",
      rating: 5,
      image: "/professional-man-cfo-executive-portrait.jpg",
    },
    {
      name: "Lisa Park",
      position: "VP of Operations",
      company: "CloudTech Solutions",
      content:
        "The energy optimization system implemented by Sharma Energy Solutions improved our data center efficiency by 33% while maintaining 99.9% uptime. Their use of AI analytics and predictive maintenance has been revolutionary for our operations.",
      rating: 5,
      image: "/professional-woman-vp-operations-portrait.jpg",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
              What Our Clients Say
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Don't just take our word for it. Here's what industry leaders say about working with Sharma Energy
              Solutions.
            </p>
          </div>

          <div className="relative">
            <Card className="border-border shadow-xl">
              <CardContent className="p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <img
                      src={testimonials[currentIndex].image || "/placeholder.svg"}
                      alt={testimonials[currentIndex].name}
                      className="w-20 h-20 lg:w-24 lg:h-24 rounded-full object-cover"
                    />
                  </div>

                  <div className="flex-1 text-center lg:text-left">
                    <Quote className="h-8 w-8 text-secondary mb-4 mx-auto lg:mx-0" />

                    <blockquote className="text-lg lg:text-xl text-foreground mb-6 leading-relaxed italic">
                      "{testimonials[currentIndex].content}"
                    </blockquote>

                    <div className="flex items-center justify-center lg:justify-start gap-1 mb-4">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                      ))}
                    </div>

                    <div>
                      <div className="font-serif font-bold text-foreground text-lg">
                        {testimonials[currentIndex].name}
                      </div>
                      <div className="text-muted-foreground">{testimonials[currentIndex].position}</div>
                      <div className="text-secondary font-medium">{testimonials[currentIndex].company}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                      index === currentIndex ? "bg-secondary" : "bg-border"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
