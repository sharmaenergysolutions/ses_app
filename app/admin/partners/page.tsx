import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, Star } from "lucide-react"

export default function PartnersPage() {
  // Mock data - in real app, fetch from database
  const partners = [
    {
      id: "1",
      name: "SolarTech Solutions",
      logo: "/solar-technology-company-logo.jpg",
      website: "https://solartech.com",
      description: "Leading provider of solar panel technology and installation services.",
      category: "Solar Technology",
      published: true,
      featured: true,
      createdAt: "2024-01-10",
    },
    {
      id: "2",
      name: "GreenGrid Energy",
      logo: "/green-energy-grid-company-logo.jpg",
      website: "https://greengrid.com",
      description: "Smart grid solutions and energy management systems.",
      category: "Grid Solutions",
      published: true,
      featured: false,
      createdAt: "2024-01-08",
    },
    {
      id: "3",
      name: "EcoStorage Systems",
      logo: "/energy-storage-systems-company-logo.jpg",
      website: "https://ecostorage.com",
      description: "Advanced battery storage solutions for commercial and industrial applications.",
      category: "Energy Storage",
      published: false,
      featured: false,
      createdAt: "2024-01-05",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Partners</h1>
          <p className="text-muted-foreground">Manage your technology and solution partners</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Add Partner
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {partners.map((partner) => (
          <Card key={partner.id} className="border-border">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={partner.name}
                  className="h-16 w-auto object-contain"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <CardTitle className="font-serif text-lg">{partner.name}</CardTitle>
                  <Badge variant={partner.published ? "default" : "secondary"}>
                    {partner.published ? "Published" : "Draft"}
                  </Badge>
                  {partner.featured && (
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <Star className="mr-1 h-3 w-3" />
                      Featured
                    </Badge>
                  )}
                </div>
                <Badge variant="outline">{partner.category}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground text-sm text-center leading-relaxed">{partner.description}</p>
                {partner.website && (
                  <p className="text-xs text-center">
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-secondary transition-colors"
                    >
                      {partner.website}
                    </a>
                  </p>
                )}
                <div className="flex items-center justify-center gap-2 pt-2">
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
                <div className="text-xs text-muted-foreground text-center">Created: {partner.createdAt}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
