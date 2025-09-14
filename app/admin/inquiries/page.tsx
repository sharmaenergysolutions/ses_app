import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Eye, MessageSquare, Filter } from "lucide-react"

export default function InquiriesPage() {
  // Mock data - in real app, fetch from database
  const inquiries = [
    {
      id: "1",
      firstName: "John",
      lastName: "Smith",
      email: "john@techcorp.com",
      phone: "+1 (555) 123-4567",
      company: "TechCorp Industries",
      message:
        "We're interested in exploring solar energy solutions for our manufacturing facility. We have a 50,000 sq ft facility and are looking to reduce our energy costs while improving our sustainability profile.",
      source: "website",
      status: "new",
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "2",
      firstName: "Sarah",
      lastName: "Johnson",
      email: "sarah@greentech.com",
      phone: "+1 (555) 987-6543",
      company: "GreenTech Solutions",
      message:
        "Looking for energy procurement consulting for our 25 retail locations across the state. We need help with contract negotiation and risk management strategies.",
      source: "website",
      status: "contacted",
      createdAt: "2024-01-14T14:15:00Z",
      updatedAt: "2024-01-14T16:45:00Z",
    },
    {
      id: "3",
      firstName: "Michael",
      lastName: "Chen",
      email: "m.chen@hospital.org",
      phone: "+1 (555) 456-7890",
      company: "Regional Medical Center",
      message:
        "Our hospital is committed to achieving net-zero emissions by 2030. We need comprehensive decarbonisation strategy and implementation support.",
      source: "website",
      status: "qualified",
      createdAt: "2024-01-13T09:20:00Z",
      updatedAt: "2024-01-13T11:30:00Z",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800"
      case "contacted":
        return "bg-yellow-100 text-yellow-800"
      case "qualified":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Inquiries</h1>
          <p className="text-muted-foreground">Manage contact form submissions</p>
        </div>
        <Button
          variant="outline"
          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
        >
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-border">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Input placeholder="Search inquiries..." className="max-w-sm" />
            </div>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="qualified">Qualified</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Inquiries List */}
      <div className="grid gap-6">
        {inquiries.map((inquiry) => (
          <Card key={inquiry.id} className="border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="font-serif">
                      {inquiry.firstName} {inquiry.lastName}
                    </CardTitle>
                    <Badge className={getStatusColor(inquiry.status)}>{inquiry.status}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>
                      {inquiry.email} • {inquiry.phone}
                    </p>
                    <p>{inquiry.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Message:</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{inquiry.message}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Received: {new Date(inquiry.createdAt).toLocaleDateString()}</span>
                  <span>Source: {inquiry.source}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
