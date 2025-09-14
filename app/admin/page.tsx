import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, FileText, Briefcase, MessageSquare, Users, Star } from "lucide-react"

export default function AdminDashboard() {
  // In a real app, these would come from the database
  const stats = [
    {
      title: "Total Inquiries",
      value: "127",
      change: "+12%",
      icon: MessageSquare,
      color: "text-blue-600",
    },
    {
      title: "Blog Posts",
      value: "24",
      change: "+3",
      icon: FileText,
      color: "text-green-600",
    },
    {
      title: "Projects",
      value: "18",
      change: "+2",
      icon: Briefcase,
      color: "text-purple-600",
    },
    {
      title: "Services",
      value: "6",
      change: "0",
      icon: BarChart3,
      color: "text-orange-600",
    },
    {
      title: "Partners",
      value: "12",
      change: "+1",
      icon: Users,
      color: "text-indigo-600",
    },
    {
      title: "Testimonials",
      value: "31",
      change: "+5",
      icon: Star,
      color: "text-yellow-600",
    },
  ]

  const recentInquiries = [
    {
      name: "John Smith",
      email: "john@techcorp.com",
      company: "TechCorp Industries",
      message: "Interested in solar energy solutions for our manufacturing facility...",
      date: "2024-01-15",
      status: "new",
    },
    {
      name: "Sarah Johnson",
      email: "sarah@greentech.com",
      company: "GreenTech Solutions",
      message: "Looking for energy procurement consulting for multiple locations...",
      date: "2024-01-14",
      status: "contacted",
    },
    {
      name: "Michael Chen",
      email: "m.chen@hospital.org",
      company: "Regional Medical Center",
      message: "Need help with decarbonisation strategy and implementation...",
      date: "2024-01-13",
      status: "qualified",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to the Sharma Energy Solutions admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.change.startsWith("+") ? "text-green-600" : "text-gray-600"}>{stat.change}</span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-serif">Recent Inquiries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInquiries.map((inquiry, index) => (
                <div key={index} className="flex items-start justify-between p-4 border border-border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground">{inquiry.name}</h4>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          inquiry.status === "new"
                            ? "bg-blue-100 text-blue-800"
                            : inquiry.status === "contacted"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {inquiry.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{inquiry.company}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{inquiry.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{inquiry.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-serif">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="/admin/blog/new"
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors text-center"
              >
                <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="font-medium text-foreground">New Blog Post</p>
              </a>
              <a
                href="/admin/projects/new"
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors text-center"
              >
                <Briefcase className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="font-medium text-foreground">Add Project</p>
              </a>
              <a
                href="/admin/services"
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors text-center"
              >
                <BarChart3 className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="font-medium text-foreground">Manage Services</p>
              </a>
              <a
                href="/admin/inquiries"
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors text-center"
              >
                <MessageSquare className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="font-medium text-foreground">View Inquiries</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
