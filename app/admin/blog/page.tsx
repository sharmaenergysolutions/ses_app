import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye, Star } from "lucide-react"

export default function BlogPage() {
  // Mock data - in real app, fetch from database
  const blogPosts = [
    {
      id: "1",
      title: "The Future of Renewable Energy in Manufacturing",
      slug: "future-renewable-energy-manufacturing",
      author: "Dr. Rajesh Sharma",
      category: "Renewable Energy",
      published: true,
      featured: true,
      publishedAt: "2024-01-15",
      createdAt: "2024-01-10",
      excerpt:
        "Exploring how manufacturing companies can leverage renewable energy technologies to reduce costs and environmental impact.",
    },
    {
      id: "2",
      title: "Energy Procurement Strategies for 2024",
      slug: "energy-procurement-strategies-2024",
      author: "Sarah Johnson",
      category: "Energy Procurement",
      published: true,
      featured: false,
      publishedAt: "2024-01-12",
      createdAt: "2024-01-08",
      excerpt: "Key strategies and market trends that will shape energy procurement decisions in the coming year.",
    },
    {
      id: "3",
      title: "Decarbonisation Roadmap for Healthcare Facilities",
      slug: "decarbonisation-roadmap-healthcare",
      author: "Dr. Rajesh Sharma",
      category: "Decarbonisation",
      published: false,
      featured: false,
      publishedAt: null,
      createdAt: "2024-01-05",
      excerpt:
        "A comprehensive guide to reducing carbon emissions in healthcare facilities while maintaining operational excellence.",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Blog Posts</h1>
          <p className="text-muted-foreground">Manage your blog content</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" />
          New Post
        </Button>
      </div>

      <div className="grid gap-6">
        {blogPosts.map((post) => (
          <Card key={post.id} className="border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <CardTitle className="font-serif">{post.title}</CardTitle>
                    <Badge variant={post.published ? "default" : "secondary"}>
                      {post.published ? "Published" : "Draft"}
                    </Badge>
                    {post.featured && (
                      <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                        <Star className="mr-1 h-3 w-3" />
                        Featured
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>By {post.author}</span>
                    <Badge variant="outline">{post.category}</Badge>
                    <span>/{post.slug}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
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
                <span>Created: {post.createdAt}</span>
                {post.publishedAt && <span>Published: {post.publishedAt}</span>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
