import { Layout } from "@/components/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HelpCircle, MessageSquare, BookOpen, Search, Plus, Clock, CheckCircle, AlertCircle } from "lucide-react"

const myTickets = [
  {
    id: "TKT-2024-089",
    subject: "Email setup assistance needed",
    status: "Open",
    priority: "Medium",
    created: "2 hours ago",
    lastUpdate: "1 hour ago",
    department: "Technical Support"
  },
  {
    id: "TKT-2024-087",
    subject: "SSL certificate installation help",
    status: "Waiting for Reply",
    priority: "Low", 
    created: "1 day ago",
    lastUpdate: "4 hours ago",
    department: "Technical Support"
  },
  {
    id: "TKT-2024-085",
    subject: "Billing inquiry about invoice",
    status: "Closed",
    priority: "High",
    created: "3 days ago",
    lastUpdate: "2 days ago",
    department: "Billing Support"
  }
]

const knowledgeBase = [
  {
    id: 1,
    category: "Getting Started",
    title: "How to set up email accounts",
    description: "Complete guide to setting up email accounts in cPanel",
    views: 1250,
    helpful: 45
  },
  {
    id: 2,
    category: "Domains",
    title: "How to point your domain to our nameservers",
    description: "Step-by-step instructions for updating DNS settings",
    views: 890,
    helpful: 32
  },
  {
    id: 3,
    category: "WordPress",
    title: "Installing WordPress via Softaculous",
    description: "Quick WordPress installation using auto-installer",
    views: 2340,
    helpful: 78
  },
  {
    id: 4,
    category: "SSL Certificates",
    title: "Free SSL certificate installation",
    description: "How to install and configure SSL certificates",
    views: 670,
    helpful: 28
  }
]

export default function Support() {
  return (
    <Layout title="Support Center">
      <div className="space-y-6 py-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Support Center</h1>
            <p className="text-muted-foreground">Get help with your services and find answers to common questions</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create New Ticket
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-2xl font-bold">2</div>
                  <p className="text-sm text-muted-foreground">Active Tickets</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-orange-500" />
                <div>
                  <div className="text-2xl font-bold">2.3 hrs</div>
                  <p className="text-sm text-muted-foreground">Avg Response Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-green-500" />
                <div>
                  <div className="text-2xl font-bold">24/7</div>
                  <p className="text-sm text-muted-foreground">Support Available</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="tickets" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tickets">My Tickets</TabsTrigger>
            <TabsTrigger value="knowledge-base">Knowledge Base</TabsTrigger>
            <TabsTrigger value="contact">Contact Support</TabsTrigger>
          </TabsList>

          <TabsContent value="tickets" className="space-y-6">
            {/* Tickets List */}
            <div className="space-y-4">
              {myTickets.map((ticket) => (
                <Card key={ticket.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          {ticket.status === "Open" && <AlertCircle className="h-5 w-5 text-red-500" />}
                          {ticket.status === "Waiting for Reply" && <Clock className="h-5 w-5 text-yellow-500" />}
                          {ticket.status === "Closed" && <CheckCircle className="h-5 w-5 text-green-500" />}
                        </div>
                        <div>
                          <div className="font-medium text-lg">{ticket.id}</div>
                          <div className="text-sm text-muted-foreground">{ticket.subject}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {ticket.department} • Created: {ticket.created} • Updated: {ticket.lastUpdate}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={
                            ticket.status === "Open" ? "destructive" : 
                            ticket.status === "Waiting for Reply" ? "secondary" : "default"
                          }
                        >
                          {ticket.status}
                        </Badge>
                        <div className="text-xs text-muted-foreground mt-1">
                          {ticket.priority} Priority
                        </div>
                        <div className="flex space-x-2 mt-2">
                          <Button size="sm" variant="outline">
                            View
                          </Button>
                          {ticket.status !== "Closed" && (
                            <Button size="sm">
                              Reply
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {myTickets.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No support tickets</h3>
                  <p className="text-muted-foreground mb-4">
                    You don't have any support tickets yet. Create one if you need help.
                  </p>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Your First Ticket
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="knowledge-base" className="space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search knowledge base..."
                className="pl-10"
              />
            </div>

            {/* Knowledge Base Articles */}
            <div className="grid gap-4 md:grid-cols-2">
              {knowledgeBase.map((article) => (
                <Card key={article.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{article.category}</Badge>
                      <div className="text-xs text-muted-foreground">
                        {article.views} views
                      </div>
                    </div>
                    <CardTitle className="text-lg">{article.title}</CardTitle>
                    <CardDescription>{article.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        {article.helpful} found this helpful
                      </div>
                      <Button size="sm" variant="outline">
                        Read Article
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button variant="outline">
                View All Articles
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="contact" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="mr-2 h-5 w-5" />
                    Open Support Ticket
                  </CardTitle>
                  <CardDescription>
                    Get technical support from our expert team
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Average response time: 2.3 hours
                  </p>
                  <Button className="w-full">
                    Create New Ticket
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <HelpCircle className="mr-2 h-5 w-5" />
                    Live Chat
                  </CardTitle>
                  <CardDescription>
                    Chat with our support team in real-time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Available 24/7 for urgent issues
                  </p>
                  <Button className="w-full" variant="outline">
                    Start Live Chat
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>Other ways to reach our support team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="font-medium">Email Support</div>
                  <div className="text-sm text-muted-foreground">support@example.com</div>
                </div>
                <div>
                  <div className="font-medium">Emergency Contact</div>
                  <div className="text-sm text-muted-foreground">+1 (555) 123-4567</div>
                </div>
                <div>
                  <div className="font-medium">Office Hours</div>
                  <div className="text-sm text-muted-foreground">24/7 Support Available</div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}