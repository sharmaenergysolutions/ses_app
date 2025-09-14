import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, User } from "lucide-react"
import Link from "next/link"
import { generateSEO } from "@/lib/seo"

export const metadata = generateSEO({
  title: "Blog - Energy Industry Insights",
  description:
    "Stay informed with the latest energy industry insights, trends, and best practices from Sharma Energy Solutions. Expert analysis on renewable energy, procurement strategies, and sustainability.",
  keywords: [
    "energy blog",
    "energy industry insights",
    "renewable energy trends",
    "energy procurement strategies",
    "sustainability best practices",
    "decarbonisation insights",
    "energy market analysis",
    "clean energy news",
  ],
  url: "/blog",
})

export default function BlogPage() {
  // Mock blog posts - in real app, fetch from database
  const blogPosts = [
    {
      id: "1",
      title: "The Future of Renewable Energy in Manufacturing",
      slug: "future-renewable-energy-manufacturing",
      excerpt:
        "Exploring how manufacturing companies can leverage renewable energy technologies to reduce costs and environmental impact while maintaining operational excellence.",
      author: "Dr. Rajesh Sharma",
      category: "Renewable Energy",
      publishedAt: "2024-01-15",
      readTime: "8 min read",
      featuredImage: "/blog-renewable-energy-manufacturing.jpg",
    },
    {
      id: "2",
      title: "Energy Procurement Strategies for 2024",
      slug: "energy-procurement-strategies-2024",
      excerpt:
        "Key strategies and market trends that will shape energy procurement decisions in the coming year. Learn how to optimize your energy contracts and reduce costs.",
      author: "Sarah Johnson",
      category: "Energy Procurement",
      publishedAt: "2024-01-12",
      readTime: "6 min read",
      featuredImage: "/blog-energy-procurement-strategies.jpg",
    },
    {
      id: "3",
      title: "Decarbonisation Roadmap for Healthcare Facilities",
      slug: "decarbonisation-roadmap-healthcare",
      excerpt:
        "A comprehensive guide to reducing carbon emissions in healthcare facilities while maintaining operational excellence and patient care standards.",
      author: "Dr. Rajesh Sharma",
      category: "Decarbonisation",
      publishedAt: "2024-01-10",
      readTime: "10 min read",
      featuredImage: "/blog-healthcare-decarbonisation.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">Energy Industry Insights</h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Stay informed with the latest trends, strategies, and best practices in energy consulting and
              sustainability.
            </p>
          </div>

          <div className="grid gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="border-border hover:shadow-lg transition-shadow duration-300">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={post.featuredImage || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                    />
                  </div>
                  <div className="md:w-2/3">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{post.category}</Badge>
                        <span className="text-sm text-muted-foreground">{post.readTime}</span>
                      </div>
                      <CardTitle className="font-serif text-xl hover:text-primary transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(post.publishedAt).toLocaleDateString()}
                          </div>
                        </div>
                        <Button variant="ghost" className="text-primary hover:text-secondary" asChild>
                          <Link href={`/blog/${post.slug}`}>
                            Read More
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
