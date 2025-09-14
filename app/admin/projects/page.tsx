import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, Star } from "lucide-react"

export default function ProjectsPage() {
  // Mock data - in real app, fetch from database
  const projects = [
    {
      id: "1",
      title: "Manufacturing Plant Solar Integration",
      client: "TechCorp Industries",
      category: "Solar & Storage",
      image: "/industrial-solar-panel-installation-manufacturing.jpg",
      published: true,
      featured: true,
      completionDate: "2023-12-15",
      createdAt: "2024-01-10",
    },
    {
      id: "2",
      title: "Multi-Site Energy Procurement Strategy",
      client: "Retail Chain Corp",
      category: "Energy Procurement",
      image: "/retail-store-energy-management-system.jpg",
      published: true,
      featured: false,
      completionDate: "2023-11-30",
      createdAt: "2024-01-08",
    },
    {
      id: "3",
      title: "Hospital Decarbonisation Program",
      client: "Regional Medical Center",
      category: "Decarbonisation",
      image: "/hospital-sustainable-energy-systems-medical-facili.jpg",
      published: false,
      featured: false,
      completionDate: "2024-02-28",
      createdAt: "2024-01-05",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground">Manage your project case studies</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="border-border overflow-hidden">
            <div className="relative">
              <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full h-48 object-cover" />
              <div className="absolute top-2 left-2 flex gap-2">
                <Badge variant={project.published ? "default" : "secondary"}>
                  {project.published ? "Published" : "Draft"}
                </Badge>
                {project.featured && (
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <Star className="mr-1 h-3 w-3" />
                    Featured
                  </Badge>
                )}
              </div>
              <div className="absolute top-2 right-2 flex gap-1">
                <Button variant="secondary" size="icon" className="h-8 w-8">
                  <Eye className="h-3 w-3" />
                </Button>
                <Button variant="secondary" size="icon" className="h-8 w-8">
                  <Edit className="h-3 w-3" />
                </Button>
                <Button variant="secondary" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="font-serif text-lg line-clamp-2">{project.title}</CardTitle>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{project.client}</span>
                <Badge variant="outline">{project.category}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Completed: {project.completionDate}</p>
                <p>Created: {project.createdAt}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
