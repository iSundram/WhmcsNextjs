import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Server, 
  Globe, 
  CreditCard, 
  HelpCircle,
  Calendar,
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Eye,
  Download,
  RefreshCw,
  ArrowRight,
  ExternalLink,
  Zap,
  Shield,
  Activity
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

// WHMCS Client Dashboard Data
const clientStats = {
  activeServices: 5,
  totalDomains: 8,
  activeTickets: 2,
  pendingInvoices: 1,
  totalSpent: 2450.75,
  nextPayment: "Dec 25, 2024",
  accountCreated: "Jan 15, 2023"
}

const serviceUsageData = [
  { month: "Jul", usage: 65 },
  { month: "Aug", usage: 72 },
  { month: "Sep", usage: 68 },
  { month: "Oct", usage: 85 },
  { month: "Nov", usage: 78 },
  { month: "Dec", usage: 82 },
]

const servicesBreakdown = [
  { name: "Shared Hosting", count: 2, color: "hsl(var(--chart-1))" },
  { name: "VPS", count: 2, color: "hsl(var(--chart-2))" },
  { name: "Dedicated", count: 1, color: "hsl(var(--chart-3))" },
]

const myServices = [
  {
    id: 1,
    name: "Business Hosting Pro",
    domain: "mycompany.com",
    status: "Active",
    nextDue: "2024-12-25",
    price: "$29.99/mo",
    type: "Shared Hosting"
  },
  {
    id: 2,
    name: "VPS Cloud Server",
    domain: "api.mycompany.com",
    status: "Active", 
    nextDue: "2025-01-15",
    price: "$79.99/mo",
    type: "VPS"
  },
  {
    id: 3,
    name: "WordPress Hosting",
    domain: "blog.mycompany.com",
    status: "Active",
    nextDue: "2024-12-30",
    price: "$19.99/mo",
    type: "Shared Hosting"
  }
]

const myDomains = [
  {
    id: 1,
    domain: "mycompany.com",
    status: "Active",
    expires: "2025-03-15",
    autoRenew: true,
    daysLeft: 85
  },
  {
    id: 2,
    domain: "mycompany.net",
    status: "Active",
    expires: "2024-12-28",
    autoRenew: false,
    daysLeft: 9
  },
  {
    id: 3,
    domain: "mycompany.org",
    status: "Active", 
    expires: "2025-06-10",
    autoRenew: true,
    daysLeft: 172
  }
]

const recentInvoices = [
  {
    id: "INV-2024-156",
    description: "VPS Cloud Server - Monthly",
    amount: 79.99,
    status: "Paid",
    date: "2024-12-01",
    dueDate: "2024-12-15"
  },
  {
    id: "INV-2024-155", 
    description: "Business Hosting Pro - Monthly",
    amount: 29.99,
    status: "Paid",
    date: "2024-11-25",
    dueDate: "2024-12-10"
  },
  {
    id: "INV-2024-154",
    description: "Domain Renewal - mycompany.net",
    amount: 15.99,
    status: "Pending",
    date: "2024-12-18",
    dueDate: "2024-12-25"
  }
]

const supportTickets = [
  {
    id: "TKT-2024-089",
    subject: "Email setup assistance",
    status: "Open",
    priority: "Medium",
    created: "2 hours ago",
    lastUpdate: "1 hour ago"
  },
  {
    id: "TKT-2024-087",
    subject: "SSL certificate installation",
    status: "Waiting for Reply",
    priority: "Low", 
    created: "1 day ago",
    lastUpdate: "4 hours ago"
  }
]

interface WHMCSClientDashboardProps {
  onButtonClick: (action: string) => void
}

export function WHMCSClientDashboard({ onButtonClick }: WHMCSClientDashboardProps) {
  return (
    <div className="space-y-6 py-6 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, John!
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your services and account
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button 
            variant="outline"
            onClick={() => onButtonClick("refresh-data")}
            className="w-full sm:w-auto"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button 
            onClick={() => onButtonClick("open-ticket")}
            className="w-full sm:w-auto"
          >
            <HelpCircle className="mr-2 h-4 w-4" />
            Get Support
          </Button>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clientStats.activeServices}</div>
            <p className="text-xs text-muted-foreground">
              All services running smoothly
            </p>
            <Badge className="mt-2 bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
              <CheckCircle className="w-3 h-3 mr-1" />
              Healthy
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Domains</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clientStats.totalDomains}</div>
            <p className="text-xs text-muted-foreground">
              1 expiring soon
            </p>
            <Badge className="mt-2 bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-100">
              <AlertTriangle className="w-3 h-3 mr-1" />
              Action Needed
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Billing</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clientStats.pendingInvoices}</div>
            <p className="text-xs text-muted-foreground">
              Next payment: {clientStats.nextPayment}
            </p>
            <Badge className="mt-2 bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100">
              <Clock className="w-3 h-3 mr-1" />
              Due Soon
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Support</CardTitle>
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clientStats.activeTickets}</div>
            <p className="text-xs text-muted-foreground">
              Open tickets needing attention
            </p>
            <Badge className="mt-2 bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100">
              <Activity className="w-3 h-3 mr-1" />
              In Progress
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Services Overview */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>My Services</CardTitle>
                <CardDescription>Your active hosting services and their status</CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onButtonClick("view-all-services")}
              >
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myServices.map((service) => (
                <div key={service.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Server className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium">{service.name}</div>
                      <div className="text-sm text-muted-foreground">{service.domain}</div>
                      <div className="text-xs text-muted-foreground">{service.type}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="default">{service.status}</Badge>
                    <div className="text-sm font-medium mt-1">{service.price}</div>
                    <div className="text-xs text-muted-foreground">Due: {service.nextDue}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Service Usage Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Usage Trend</CardTitle>
            <CardDescription>Resource usage over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={serviceUsageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="usage"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4">
              <div className="text-sm text-muted-foreground">Current month average</div>
              <div className="text-2xl font-bold">82%</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Domains and Billing Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Domains */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Domain Management</CardTitle>
                <CardDescription>Monitor and manage your domains</CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onButtonClick("manage-domains")}
              >
                Manage
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myDomains.slice(0, 3).map((domain) => (
                <div key={domain.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Globe className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium">{domain.domain}</div>
                      <div className="text-sm text-muted-foreground">
                        Expires: {domain.expires}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={domain.daysLeft < 30 ? "destructive" : "default"}
                    >
                      {domain.daysLeft} days
                    </Badge>
                    <div className="text-xs text-muted-foreground mt-1">
                      {domain.autoRenew ? "Auto-renew" : "Manual"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Invoices */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Billing</CardTitle>
                <CardDescription>Your latest invoices and payments</CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onButtonClick("view-billing")}
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentInvoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="font-medium">{invoice.id}</div>
                      <div className="text-sm text-muted-foreground">
                        {invoice.description}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">${invoice.amount}</div>
                    <Badge 
                      variant={invoice.status === "Paid" ? "default" : "destructive"}
                    >
                      {invoice.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Support Tickets */}
      {supportTickets.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Support Tickets</CardTitle>
                <CardDescription>Your active support requests</CardDescription>
              </div>
              <Button 
                onClick={() => onButtonClick("create-ticket")}
                size="sm"
              >
                New Ticket
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {supportTickets.map((ticket) => (
                <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <HelpCircle className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium">{ticket.id}</div>
                      <div className="text-sm text-muted-foreground">{ticket.subject}</div>
                      <div className="text-xs text-muted-foreground">
                        Created: {ticket.created} • Updated: {ticket.lastUpdate}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={ticket.status === "Open" ? "destructive" : "secondary"}
                    >
                      {ticket.status}
                    </Badge>
                    <div className="text-xs text-muted-foreground mt-1">
                      {ticket.priority} Priority
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <Button 
              variant="outline" 
              onClick={() => onButtonClick("renew-domain")}
              className="h-20 flex flex-col gap-2"
            >
              <Calendar className="h-5 w-5" />
              <span className="text-xs">Renew Domain</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("pay-invoice")}
              className="h-20 flex flex-col gap-2"
            >
              <CreditCard className="h-5 w-5" />
              <span className="text-xs">Pay Invoice</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("upgrade-service")}
              className="h-20 flex flex-col gap-2"
            >
              <Zap className="h-5 w-5" />
              <span className="text-xs">Upgrade Service</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("download-invoice")}
              className="h-20 flex flex-col gap-2"
            >
              <Download className="h-5 w-5" />
              <span className="text-xs">Download Invoice</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("manage-dns")}
              className="h-20 flex flex-col gap-2"
            >
              <Globe className="h-5 w-5" />
              <span className="text-xs">Manage DNS</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("security-settings")}
              className="h-20 flex flex-col gap-2"
            >
              <Shield className="h-5 w-5" />
              <span className="text-xs">Security</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}