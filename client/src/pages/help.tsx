import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserAvatar } from "@/components/user-avatar"
import { 
  HelpCircle, 
  Search, 
  BookOpen, 
  MessageCircle, 
  Mail, 
  ExternalLink,
  ChevronRight,
  FileText,
  Video,
  Headphones
} from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
  {
    id: "1",
    question: "How do I reset my password?",
    answer: "You can reset your password by clicking on the 'Forgot Password' link on the login page. Enter your email address and you'll receive a password reset link.",
    category: "Account"
  },
  {
    id: "2", 
    question: "How do I change my notification settings?",
    answer: "Go to Settings > Notifications in your account dashboard. From there you can customize which notifications you want to receive and how you want to receive them.",
    category: "Settings"
  },
  {
    id: "3",
    question: "Can I export my data?",
    answer: "Yes, you can export your data by going to the Reports section and clicking 'Export Data'. You can choose from various formats including CSV, PDF, and Excel.",
    category: "Data"
  },
  {
    id: "4",
    question: "How do I invite team members?", 
    answer: "Navigate to the Users section in your dashboard and click 'Add User'. Enter their email address and select their role to send an invitation.",
    category: "Team"
  },
  {
    id: "5",
    question: "What are the system requirements?",
    answer: "Our application works on modern browsers including Chrome, Firefox, Safari, and Edge. We recommend keeping your browser updated for the best experience.",
    category: "Technical"
  },
  {
    id: "6",
    question: "How do I contact support?",
    answer: "You can contact our support team through the contact form below, send an email to support@dashvault.com, or use the live chat feature during business hours.",
    category: "Support"
  }
]

const helpCategories = [
  {
    name: "Getting Started",
    icon: BookOpen,
    articles: 12,
    description: "Learn the basics and get up to speed quickly"
  },
  {
    name: "User Management", 
    icon: FileText,
    articles: 8,
    description: "Managing users, roles, and permissions"
  },
  {
    name: "Reports & Analytics",
    icon: FileText, 
    articles: 15,
    description: "Creating reports and understanding analytics"
  },
  {
    name: "Troubleshooting",
    icon: HelpCircle,
    articles: 6,
    description: "Common issues and solutions"
  }
]

const supportOptions = [
  {
    title: "Documentation",
    description: "Comprehensive guides and tutorials",
    icon: BookOpen,
    action: "Browse Docs",
    href: "#"
  },
  {
    title: "Video Tutorials", 
    description: "Step-by-step video walkthroughs",
    icon: Video,
    action: "Watch Videos",
    href: "#"
  },
  {
    title: "Live Chat",
    description: "Chat with our support team",
    icon: MessageCircle,
    action: "Start Chat",
    href: "#"
  },
  {
    title: "Contact Support",
    description: "Send us an email for assistance", 
    icon: Mail,
    action: "Send Email",
    href: "#"
  }
]

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })

  const style = {
    "--sidebar-width": "14rem",
    "--sidebar-width-icon": "4rem",
  }

  const filteredFAQ = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Submitting contact form:", contactForm)
    // Reset form
    setContactForm({ name: "", email: "", subject: "", message: "" })
  }

  const handleContactChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }))
  }

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b bg-background">
            <SidebarTrigger />
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <UserAvatar />
            </div>
          </header>
          <main className="flex-1 overflow-auto bg-background">
            <div className="space-y-6 p-6 max-w-6xl mx-auto">
              {/* Header */}
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <HelpCircle className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Help & Support</h1>
                  <p className="text-muted-foreground text-lg">
                    Find answers to your questions and get the help you need
                  </p>
                </div>
              </div>

              {/* Search */}
              <Card>
                <CardContent className="pt-6">
                  <div className="relative max-w-md mx-auto">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search for help..."
                      className="pl-10 h-12 text-base"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Tabs defaultValue="faq" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="faq">FAQ</TabsTrigger>
                  <TabsTrigger value="guides">Guides</TabsTrigger>
                  <TabsTrigger value="support">Support</TabsTrigger>
                  <TabsTrigger value="contact">Contact</TabsTrigger>
                </TabsList>

                <TabsContent value="faq" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Frequently Asked Questions</CardTitle>
                      <CardDescription>
                        Quick answers to common questions
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {filteredFAQ.length > 0 ? (
                        <Accordion type="single" collapsible className="space-y-2">
                          {filteredFAQ.map((item) => (
                            <AccordionItem key={item.id} value={item.id} className="border rounded-lg px-4">
                              <AccordionTrigger className="text-left hover:no-underline">
                                <div className="flex items-center gap-2">
                                  <span>{item.question}</span>
                                  <Badge variant="outline" className="ml-2">
                                    {item.category}
                                  </Badge>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent className="text-muted-foreground pb-4">
                                {item.answer}
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      ) : (
                        <div className="text-center py-8">
                          <Search className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                          <h3 className="text-lg font-semibold mb-2">No results found</h3>
                          <p className="text-muted-foreground">
                            Try adjusting your search terms or browse our guides
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="guides" className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    {helpCategories.map((category, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <category.icon className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <CardTitle className="text-lg">{category.name}</CardTitle>
                                <CardDescription>{category.description}</CardDescription>
                              </div>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              {category.articles} articles
                            </span>
                            <Button variant="ghost" size="sm">
                              Browse
                              <ExternalLink className="ml-2 h-3 w-3" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="support" className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    {supportOptions.map((option, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardHeader>
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-primary/10 rounded-lg">
                              <option.icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{option.title}</CardTitle>
                              <CardDescription>{option.description}</CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <Button className="w-full">
                            {option.action}
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>System Status</CardTitle>
                      <CardDescription>Current status of our services</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="font-medium">Dashboard Service</span>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
                          Operational
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="font-medium">API Service</span>
                        </div>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
                          Operational
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span className="font-medium">Report Generation</span>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100">
                          Degraded
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="contact" className="space-y-6">
                  <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Send us a Message</CardTitle>
                        <CardDescription>
                          Fill out the form below and we'll get back to you as soon as possible
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form onSubmit={handleContactSubmit} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label htmlFor="name" className="text-sm font-medium">
                                Name
                              </label>
                              <Input
                                id="name"
                                value={contactForm.name}
                                onChange={(e) => handleContactChange('name', e.target.value)}
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <label htmlFor="email" className="text-sm font-medium">
                                Email
                              </label>
                              <Input
                                id="email"
                                type="email"
                                value={contactForm.email}
                                onChange={(e) => handleContactChange('email', e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="subject" className="text-sm font-medium">
                              Subject
                            </label>
                            <Input
                              id="subject"
                              value={contactForm.subject}
                              onChange={(e) => handleContactChange('subject', e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium">
                              Message
                            </label>
                            <textarea
                              id="message"
                              className="w-full min-h-[120px] p-3 border border-input rounded-md bg-background text-sm"
                              value={contactForm.message}
                              onChange={(e) => handleContactChange('message', e.target.value)}
                              required
                            />
                          </div>
                          <Button type="submit" className="w-full">
                            <Mail className="mr-2 h-4 w-4" />
                            Send Message
                          </Button>
                        </form>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Other Ways to Reach Us</CardTitle>
                        <CardDescription>
                          Alternative contact methods and support hours
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Mail className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-medium">Email Support</div>
                              <div className="text-sm text-muted-foreground">support@dashvault.com</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                              <MessageCircle className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                              <div className="font-medium">Live Chat</div>
                              <div className="text-sm text-muted-foreground">Available 9 AM - 6 PM EST</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-100 rounded-lg">
                              <Headphones className="h-4 w-4 text-purple-600" />
                            </div>
                            <div>
                              <div className="font-medium">Phone Support</div>
                              <div className="text-sm text-muted-foreground">Enterprise customers only</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-muted rounded-lg">
                          <h4 className="font-medium mb-2">Response Times</h4>
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <div>• Email: Within 24 hours</div>
                            <div>• Live Chat: Usually immediate</div>
                            <div>• Critical Issues: Within 2 hours</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}