import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye } from "lucide-react"

export default function ServicesPage() {
  // Mock data - in real app, fetch from database
  const services = [
    {
      id: "1",
      title: "Energy Procurement",
      shortDescription: "Strategic sourcing and contract negotiation to secure optimal energy rates.",
      published: true,
      createdAt: "2024-01-10",
      updatedAt: "2024-01-15",
    },
    {
      id: "2",
      title: "Risk Management",
      shortDescription: "Comprehensive risk assessment and hedging strategies.",
      published: true,
      createdAt: "2024-01-08",
      updatedAt: "2024-01-12",
    },
    {
      id: "3",
      title: "Renewable Energy",
      shortDescription: "End-to-end renewable energy solutions from feasibility to implementation.",
      published: false,
      createdAt: "2024-01-05",
      updatedAt: "2024-01-14",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Services</h1>
          <p className="text-muted-foreground">Manage your service offerings</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Add Service
        </Button>
      </div>

      <div className="grid gap-6">
        {services.map((service) => (
          <Card key={service.id} className="border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="font-serif">{service.title}</CardTitle>
                    <Badge variant={service.published ? "default" : "secondary"}>
                      {service.published ? "Published" : "Draft"}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{service.shortDescription}</p>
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
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Created: {service.createdAt}</span>
                <span>Updated: {service.updatedAt}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
