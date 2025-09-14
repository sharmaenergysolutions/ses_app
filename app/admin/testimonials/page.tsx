import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, Star } from "lucide-react"

export default function TestimonialsPage() {
  // Mock data - in real app, fetch from database
  const testimonials = [
    {
      id: "1",
      name: "Sarah Johnson",
      position: "Chief Operations Officer",
      company: "TechCorp Industries",
      content:
        "Sharma Energy Solutions transformed our energy strategy completely. Their solar integration project not only reduced our costs by 35% but also helped us achieve carbon neutrality ahead of schedule.",
      rating: 5,
      image: "/professional-woman-executive.png",
      published: true,
      featured: true,
      createdAt: "2024-01-10",
    },
    {
      id: "2",
      name: "Michael Chen",
      position: "Facilities Director",
      company: "Regional Medical Center",
      content:
        "The decarbonisation program designed by Sharma Energy Solutions exceeded all our expectations. We're now on track to achieve net-zero emissions by 2030 while saving $1.8M annually.",
      rating: 5,
      image: "/professional-man-facilities-director-portrait.jpg",
      published: true,
      featured: false,
      createdAt: "2024-01-08",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      position: "Sustainability Manager",
      company: "State University",
      content:
        "Working with Sharma Energy Solutions on our campus microgrid project was a game-changer. They delivered energy independence and 40% renewable energy integration while maintaining our budget.",
      rating: 5,
      image: "/sustainability-manager-portrait.png",
      published: false,
      featured: false,
      createdAt: "2024-01-05",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Testimonials</h1>
          <p className="text-muted-foreground">Manage client testimonials and reviews</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Add Testimonial
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id} className="border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="font-serif text-lg">{testimonial.name}</CardTitle>
                      <Badge variant={testimonial.published ? "default" : "secondary"}>
                        {testimonial.published ? "Published" : "Draft"}
                      </Badge>
                      {testimonial.featured && (
                        <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                          <Star className="mr-1 h-3 w-3" />
                          Featured
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                    <p className="text-sm font-medium text-secondary">{testimonial.company}</p>
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <blockquote className="text-muted-foreground text-sm leading-relaxed italic">
                  "{testimonial.content}"
                </blockquote>
                <div className="text-xs text-muted-foreground">Created: {testimonial.createdAt}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
