import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Users, 
  DollarSign, 
  CreditCard, 
  Server, 
  Mail, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  ShoppingCart,
  FileText,
  Settings,
  HelpCircle,
  Globe,
  Shield,
  Activity,
  TrendingUp,
  TrendingDown,
  Download,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  ExternalLink,
  Calendar,
  Database,
  Zap,
  BarChart3
} from "lucide-react"
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

// Enhanced WHMCS Dashboard mock data with comprehensive stats
const whmcsStats = {
  totalClients: 2847,
  activeClients: 2689,
  inactiveClients: 158,
  activeServices: 4231,
  suspendedServices: 87,
  terminatedServices: 195,
  monthlyRevenue: 125650.50,
  annualRevenue: 1507806.00,
  pendingOrders: 23,
  activeTickets: 12,
  overdueInvoices: 8,
  paidInvoices: 1237,
  serverUptime: 99.97,
  totalInvoices: 1245,
  totalDomains: 1456,
  activeDomains: 1398,
  expiringSoon: 23,
  sslCertificates: 234,
  avgResponseTime: "2.3 hours",
  clientSatisfaction: 94.2
}

const revenueData = [
  { month: "Jan", revenue: 98000, orders: 245, clients: 320, mrrGrowth: 8.2, churnRate: 2.1 },
  { month: "Feb", revenue: 105000, orders: 267, clients: 345, mrrGrowth: 9.1, churnRate: 1.8 },
  { month: "Mar", revenue: 112000, orders: 289, clients: 378, mrrGrowth: 10.5, churnRate: 2.3 },
  { month: "Apr", revenue: 118000, orders: 301, clients: 402, mrrGrowth: 11.2, churnRate: 1.9 },
  { month: "May", revenue: 125650, orders: 324, clients: 438, mrrGrowth: 12.8, churnRate: 1.5 },
  { month: "Jun", revenue: 132000, orders: 345, clients: 465, mrrGrowth: 13.5, churnRate: 1.7 },
]

const serviceDistribution = [
  { name: "Shared Hosting", value: 45, clients: 1280, revenue: 56425.5, color: "hsl(var(--chart-1))" },
  { name: "VPS Hosting", value: 25, clients: 712, revenue: 38950.25, color: "hsl(var(--chart-2))" },
  { name: "Dedicated Servers", value: 15, clients: 427, revenue: 21240.75, color: "hsl(var(--chart-3))" },
  { name: "Domain Services", value: 10, clients: 286, revenue: 5534.0, color: "hsl(var(--chart-4))" },
  { name: "SSL & Security", value: 5, clients: 142, revenue: 3500.0, color: "hsl(var(--chart-5))" },
]

const ticketStats = [
  { department: "Technical", open: 15, inProgress: 8, resolved: 127, priority: { high: 3, medium: 12, low: 8 } },
  { department: "Billing", open: 7, inProgress: 4, resolved: 89, priority: { high: 1, medium: 6, low: 4 } },
  { department: "Sales", open: 4, inProgress: 2, resolved: 56, priority: { high: 0, medium: 3, low: 3 } },
  { department: "General", open: 8, inProgress: 3, resolved: 95, priority: { high: 2, medium: 5, low: 4 } },
]

const recentClients = [
  { 
    id: 1, 
    name: "John Doe", 
    email: "john.doe@example.com", 
    company: "Tech Solutions Ltd",
    status: "Active", 
    joined: "2 hours ago", 
    value: "$299/mo",
    services: 3,
    lastLogin: "1 hour ago",
    country: "United States"
  },
  { 
    id: 2, 
    name: "Sarah Johnson", 
    email: "billing@acmecorp.com", 
    company: "Acme Corporation",
    status: "Active", 
    joined: "5 hours ago", 
    value: "$1,299/mo",
    services: 8,
    lastLogin: "30 minutes ago",
    country: "Canada"
  },
  { 
    id: 3, 
    name: "Mike Chen", 
    email: "mike@smithtech.com", 
    company: "Smith Technologies",
    status: "Pending", 
    joined: "1 day ago", 
    value: "$99/mo",
    services: 1,
    lastLogin: "Never",
    country: "Australia"
  },
  { 
    id: 4, 
    name: "Emily Rodriguez", 
    email: "admin@techstart.io", 
    company: "TechStart Inc",
    status: "Active", 
    joined: "2 days ago", 
    value: "$599/mo",
    services: 5,
    lastLogin: "2 hours ago",
    country: "United Kingdom"
  },
]

const recentOrders = [
  { 
    id: "ORD-2024-001", 
    client: "john.doe@example.com", 
    product: "Business Hosting Pro", 
    amount: 299.99, 
    status: "Completed",
    date: "2024-12-19",
    billingCycle: "Monthly",
    paymentMethod: "Credit Card"
  },
  { 
    id: "ORD-2024-002", 
    client: "billing@acmecorp.com", 
    product: "VPS Enterprise", 
    amount: 1299.99, 
    status: "Active",
    date: "2024-12-18",
    billingCycle: "Annually",
    paymentMethod: "Bank Transfer"
  },
  { 
    id: "ORD-2024-003", 
    client: "mike@smithtech.com", 
    product: "Starter Hosting", 
    amount: 99.99, 
    status: "Pending Payment",
    date: "2024-12-17",
    billingCycle: "Monthly",
    paymentMethod: "PayPal"
  },
  { 
    id: "ORD-2024-004", 
    client: "admin@techstart.io", 
    product: "SSL Certificate Wildcard", 
    amount: 159.99, 
    status: "Processing",
    date: "2024-12-16",
    billingCycle: "Annually",
    paymentMethod: "Credit Card"
  },
]

const recentTickets = [
  { 
    id: "TKT-2024-156", 
    client: "john.doe@example.com", 
    clientName: "John Doe",
    subject: "Email configuration issues", 
    priority: "High", 
    status: "Open", 
    updated: "30 mins ago",
    department: "Technical Support",
    assignedTo: "Alex Johnson"
  },
  { 
    id: "TKT-2024-155", 
    client: "billing@acmecorp.com", 
    clientName: "Sarah Johnson",
    subject: "Bandwidth upgrade request", 
    priority: "Medium", 
    status: "In Progress", 
    updated: "2 hours ago",
    department: "Sales",
    assignedTo: "Maria Garcia"
  },
  { 
    id: "TKT-2024-154", 
    client: "mike@smithtech.com", 
    clientName: "Mike Chen",
    subject: "Domain transfer assistance", 
    priority: "Low", 
    status: "Awaiting Reply", 
    updated: "1 day ago",
    department: "Technical Support",
    assignedTo: "David Wilson"
  },
]

const recentInvoices = [
  {
    id: "INV-2024-789",
    client: "john.doe@example.com",
    clientName: "John Doe",
    amount: 299.99,
    status: "Paid",
    dueDate: "2024-12-25",
    dateCreated: "2024-12-18",
    paymentMethod: "Credit Card"
  },
  {
    id: "INV-2024-788",
    client: "billing@acmecorp.com",
    clientName: "Sarah Johnson", 
    amount: 1299.99,
    status: "Paid",
    dueDate: "2024-12-20",
    dateCreated: "2024-12-15",
    paymentMethod: "Bank Transfer"
  },
  {
    id: "INV-2024-787",
    client: "mike@smithtech.com",
    clientName: "Mike Chen",
    amount: 99.99,
    status: "Overdue",
    dueDate: "2024-12-15",
    dateCreated: "2024-12-10",
    paymentMethod: "PayPal"
  },
]

const systemHealth = {
  servers: [
    { name: "Web Server 1", status: "Online", uptime: "99.98%", load: 65, location: "US-East" },
    { name: "Web Server 2", status: "Online", uptime: "99.95%", load: 72, location: "EU-West" },
    { name: "Database Server", status: "Online", uptime: "100%", load: 45, location: "US-Central" },
    { name: "Mail Server", status: "Maintenance", uptime: "98.2%", load: 28, location: "US-West" },
  ],
  services: [
    { name: "WHMCS API", status: "Operational", responseTime: "145ms" },
    { name: "Payment Gateway", status: "Operational", responseTime: "89ms" },
    { name: "Email Service", status: "Degraded", responseTime: "340ms" },
    { name: "Domain API", status: "Operational", responseTime: "125ms" },
  ]
}

interface WHMCSDashboardContentProps {
  onButtonClick: (action: string) => void
}

export function WHMCSDashboardContent({ onButtonClick }: WHMCSDashboardContentProps) {
  return (
    <div className="space-y-6 py-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground" data-testid="text-whmcs-dashboard-title">
            WHMCS Client Dashboard
          </h1>
          <p className="text-muted-foreground" data-testid="text-whmcs-dashboard-subtitle">
            Manage your clients, services, and billing operations
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button 
            variant="outline"
            onClick={() => onButtonClick("refresh-whmcs-data")}
            data-testid="button-refresh-whmcs"
            className="w-full sm:w-auto"
          >
            <Activity className="mr-2 h-4 w-4" />
            Refresh Data
          </Button>
          <Button 
            onClick={() => onButtonClick("add-client")}
            data-testid="button-add-client"
            className="w-full sm:w-auto"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Client
          </Button>
        </div>
      </div>

      {/* Enhanced WHMCS Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{whmcsStats.totalClients.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {whmcsStats.activeClients} active, {whmcsStats.inactiveClients} inactive
            </p>
            <Badge className="mt-2 bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12% Growth
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${whmcsStats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              ARR: ${whmcsStats.annualRevenue.toLocaleString()}
            </p>
            <Badge className="mt-2 bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
              <TrendingUp className="w-3 h-3 mr-1" />
              +8.5% MoM
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{whmcsStats.activeServices.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {whmcsStats.suspendedServices} suspended
            </p>
            <Badge className="mt-2 bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100">
              <CheckCircle className="w-3 h-3 mr-1" />
              Healthy
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Support Tickets</CardTitle>
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{whmcsStats.activeTickets}</div>
            <p className="text-xs text-muted-foreground">
              Avg. response: {whmcsStats.avgResponseTime}
            </p>
            <Badge className="mt-2 bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100">
              <Clock className="w-3 h-3 mr-1" />
              Needs Attention
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Domain Portfolio</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{whmcsStats.activeDomains.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {whmcsStats.expiringSoon} expiring soon
            </p>
            <Badge className="mt-2 bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-100">
              <Calendar className="w-3 h-3 mr-1" />
              Monitor Renewals
            </Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{whmcsStats.serverUptime}%</div>
            <p className="text-xs text-muted-foreground">
              All systems operational
            </p>
            <Badge className="mt-2 bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100">
              <CheckCircle className="w-3 h-3 mr-1" />
              Excellent
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced WHMCS Dashboard Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="clients">Clients</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="tickets">Support</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Revenue and Growth Charts */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly recurring revenue growth</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Service Distribution</CardTitle>
                <CardDescription>Breakdown by service type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={serviceDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {serviceDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {serviceDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span>{item.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{item.value}%</div>
                        <div className="text-xs text-muted-foreground">{item.clients} clients</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CreditCard className="h-8 w-8 text-blue-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Overdue Invoices</div>
                    <div className="text-2xl font-bold text-red-600">{whmcsStats.overdueInvoices}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Shield className="h-8 w-8 text-green-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Server Uptime</div>
                    <div className="text-2xl font-bold text-green-600">{whmcsStats.serverUptime}%</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="h-8 w-8 text-orange-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Pending Orders</div>
                    <div className="text-2xl font-bold text-orange-600">{whmcsStats.pendingOrders}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <FileText className="h-8 w-8 text-purple-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Total Invoices</div>
                    <div className="text-2xl font-bold text-purple-600">{whmcsStats.totalInvoices}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="clients" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search clients..."
                  className="pl-10"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onButtonClick("refresh-clients")}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
              <Button 
                size="sm"
                onClick={() => onButtonClick("add-client")}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Client
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Client Management</CardTitle>
                  <CardDescription>Manage your client base and view detailed information</CardDescription>
                </div>
                <Badge variant="outline">{whmcsStats.totalClients} Total Clients</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentClients.map((client) => (
                  <div key={client.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {client.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium">{client.name}</div>
                        <div className="text-sm text-muted-foreground">{client.email}</div>
                        <div className="text-sm text-muted-foreground">{client.company}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <Badge variant={client.status === 'Active' ? 'default' : 'secondary'}>
                          {client.status}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-1">{client.services} services</div>
                        <div className="text-sm font-medium">{client.value}</div>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        <div>Joined: {client.joined}</div>
                        <div>Last login: {client.lastLogin}</div>
                        <div>Country: {client.country}</div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => onButtonClick(`view-client-${client.id}`)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => onButtonClick(`edit-client-${client.id}`)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-center">
                <Button 
                  variant="outline"
                  onClick={() => onButtonClick("view-all-clients")}
                >
                  <Users className="mr-2 h-4 w-4" />
                  View All Clients ({whmcsStats.totalClients})
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders..."
                  className="pl-10"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Status Filter
              </Button>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onButtonClick("process-orders")}
              >
                <Zap className="mr-2 h-4 w-4" />
                Process Pending
              </Button>
              <Button 
                size="sm"
                onClick={() => onButtonClick("create-order")}
              >
                <Plus className="mr-2 h-4 w-4" />
                New Order
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="h-8 w-8 text-blue-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Pending Orders</div>
                    <div className="text-2xl font-bold text-blue-600">{whmcsStats.pendingOrders}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Completed Today</div>
                    <div className="text-2xl font-bold text-green-600">47</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-8 w-8 text-purple-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Revenue Today</div>
                    <div className="text-2xl font-bold text-purple-600">$12,450</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Activity className="h-8 w-8 text-orange-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Processing</div>
                    <div className="text-2xl font-bold text-orange-600">8</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest customer orders and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <ShoppingCart className="h-8 w-8 text-blue-500" />
                      <div>
                        <div className="font-medium">{order.id}</div>
                        <div className="text-sm text-muted-foreground">{order.client}</div>
                        <div className="text-sm font-medium">{order.product}</div>
                        <div className="text-xs text-muted-foreground">{order.paymentMethod} • {order.billingCycle}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <div className="font-bold text-lg">${order.amount}</div>
                        <div className="text-sm text-muted-foreground">{order.date}</div>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={
                            order.status === 'Completed' ? 'default' : 
                            order.status === 'Pending Payment' ? 'destructive' :
                            order.status === 'Processing' ? 'secondary' : 'outline'
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => onButtonClick(`view-order-${order.id}`)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => onButtonClick(`edit-order-${order.id}`)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tickets" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tickets..."
                  className="pl-10"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Priority Filter
              </Button>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onButtonClick("refresh-tickets")}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
              <Button 
                size="sm"
                onClick={() => onButtonClick("create-ticket")}
              >
                <Plus className="mr-2 h-4 w-4" />
                New Ticket
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {ticketStats.map((dept) => (
              <Card key={dept.department}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">{dept.department}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Open</span>
                    <span className="font-bold text-red-600">{dept.open}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">In Progress</span>
                    <span className="font-bold text-yellow-600">{dept.inProgress}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Resolved</span>
                    <span className="font-bold text-green-600">{dept.resolved}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="text-xs text-muted-foreground">Priority Breakdown:</div>
                    <div className="flex justify-between text-xs mt-1">
                      <span>High: {dept.priority.high}</span>
                      <span>Med: {dept.priority.medium}</span>
                      <span>Low: {dept.priority.low}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Active Support Tickets</CardTitle>
              <CardDescription>Customer support tickets requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTickets.map((ticket) => (
                  <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {ticket.priority === 'High' && <AlertCircle className="h-5 w-5 text-red-500" />}
                        {ticket.priority === 'Medium' && <Clock className="h-5 w-5 text-yellow-500" />}
                        {ticket.priority === 'Low' && <CheckCircle className="h-5 w-5 text-green-500" />}
                      </div>
                      <div>
                        <div className="font-medium">{ticket.id}</div>
                        <div className="text-sm text-muted-foreground">{ticket.clientName} ({ticket.client})</div>
                        <div className="text-sm font-medium">{ticket.subject}</div>
                        <div className="text-xs text-muted-foreground">{ticket.department} • Assigned to: {ticket.assignedTo}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <Badge 
                          variant={
                            ticket.status === 'Open' ? 'destructive' : 
                            ticket.status === 'In Progress' ? 'default' : 'secondary'
                          }
                        >
                          {ticket.status}
                        </Badge>
                        <div className="text-xs text-muted-foreground mt-1">{ticket.priority} Priority</div>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        <div>Updated: {ticket.updated}</div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => onButtonClick(`view-ticket-${ticket.id}`)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => onButtonClick(`reply-ticket-${ticket.id}`)}>
                          <Mail className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Performance</CardTitle>
                <CardDescription>Monthly revenue and growth trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Status</CardTitle>
                <CardDescription>Current payment and invoice status overview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Paid Invoices</span>
                    <span className="font-medium">94.2%</span>
                  </div>
                  <Progress value={94.2} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Collection Rate</span>
                    <span className="font-medium">89.5%</span>
                  </div>
                  <Progress value={89.5} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>On-time Payments</span>
                    <span className="font-medium">78.3%</span>
                  </div>
                  <Progress value={78.3} className="h-2" />
                </div>
                <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <span className="text-sm font-medium text-red-700 dark:text-red-300">
                      {whmcsStats.overdueInvoices} overdue invoices require attention
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>MRR Growth & Churn Analysis</CardTitle>
                <CardDescription>Monthly recurring revenue trends and customer churn rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="mrrGrowth"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={3}
                      name="MRR Growth %"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="churnRate"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={3}
                      name="Churn Rate %"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue by Service Type</CardTitle>
                <CardDescription>Revenue distribution across different hosting services</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={serviceDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Business Intelligence Dashboard</CardTitle>
              <CardDescription>Key performance indicators and business metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Customer Lifetime Value</span>
                      <span className="font-medium">$2,450</span>
                    </div>
                    <Progress value={82} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Customer Acquisition Cost</span>
                      <span className="font-medium">$145</span>
                    </div>
                    <Progress value={68} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Net Promoter Score</span>
                      <span className="font-medium">8.7/10</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Payment Success Rate</span>
                      <span className="font-medium">96.3%</span>
                    </div>
                    <Progress value={96.3} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Support Satisfaction</span>
                      <span className="font-medium">{whmcsStats.clientSatisfaction}%</span>
                    </div>
                    <Progress value={whmcsStats.clientSatisfaction} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Service Uptime</span>
                      <span className="font-medium">{whmcsStats.serverUptime}%</span>
                    </div>
                    <Progress value={whmcsStats.serverUptime} className="h-2" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-lg font-bold text-blue-700 dark:text-blue-300">
                      ${(whmcsStats.monthlyRevenue * 12).toLocaleString()}
                    </div>
                    <div className="text-sm text-blue-600 dark:text-blue-400">Annual Revenue Run Rate</div>
                  </div>
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-lg font-bold text-green-700 dark:text-green-300">
                      {Math.round(whmcsStats.activeServices / whmcsStats.activeClients * 10) / 10}
                    </div>
                    <div className="text-sm text-green-600 dark:text-green-400">Avg Services per Client</div>
                  </div>
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="text-lg font-bold text-purple-700 dark:text-purple-300">
                      {whmcsStats.sslCertificates}
                    </div>
                    <div className="text-sm text-purple-600 dark:text-purple-400">SSL Certificates Active</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Server Infrastructure</CardTitle>
                <CardDescription>Real-time server status and performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {systemHealth.servers.map((server, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center">
                          {server.status === 'Online' ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : server.status === 'Maintenance' ? (
                            <Clock className="h-5 w-5 text-yellow-500" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-red-500" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium">{server.name}</div>
                          <div className="text-sm text-muted-foreground">{server.location}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={server.status === 'Online' ? 'default' : 'secondary'}>
                          {server.status}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-1">
                          Uptime: {server.uptime}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Load: {server.load}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Services</CardTitle>
                <CardDescription>Core system services and API status monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {systemHealth.services.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center">
                          {service.status === 'Operational' ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : service.status === 'Degraded' ? (
                            <AlertCircle className="h-5 w-5 text-yellow-500" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-red-500" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium">{service.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Response time: {service.responseTime}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={
                            service.status === 'Operational' ? 'default' : 
                            service.status === 'Degraded' ? 'secondary' : 'destructive'
                          }
                        >
                          {service.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>System Monitoring & Alerts</CardTitle>
              <CardDescription>Real-time system alerts and monitoring dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Database className="h-6 w-6 text-blue-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Database</div>
                      <div className="text-lg font-bold">Healthy</div>
                      <div className="text-xs text-muted-foreground">Response: 45ms</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-6 w-6 text-green-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Security</div>
                      <div className="text-lg font-bold">Protected</div>
                      <div className="text-xs text-muted-foreground">0 threats detected</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Activity className="h-6 w-6 text-purple-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">API Calls</div>
                      <div className="text-lg font-bold">2,847</div>
                      <div className="text-xs text-muted-foreground">Last hour</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-6 w-6 text-orange-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Email Queue</div>
                      <div className="text-lg font-bold">12</div>
                      <div className="text-xs text-muted-foreground">Pending delivery</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-green-700 dark:text-green-300">
                    All systems operational - No active incidents
                  </span>
                </div>
                <div className="text-sm text-green-600 dark:text-green-400 mt-1">
                  Last system check: 2 minutes ago • Next scheduled maintenance: Sunday 2:00 AM UTC
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Enhanced WHMCS Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>WHMCS Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks and operations for efficient management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            <Button 
              variant="outline" 
              onClick={() => onButtonClick("add-client")}
              className="h-20 flex flex-col gap-2"
            >
              <Users className="h-5 w-5" />
              <span className="text-xs">Add Client</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("create-invoice")}
              className="h-20 flex flex-col gap-2"
            >
              <FileText className="h-5 w-5" />
              <span className="text-xs">Create Invoice</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("process-orders")}
              className="h-20 flex flex-col gap-2"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="text-xs">Process Orders</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("manage-domains")}
              className="h-20 flex flex-col gap-2"
            >
              <Globe className="h-5 w-5" />
              <span className="text-xs">Manage Domains</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("support-tickets")}
              className="h-20 flex flex-col gap-2"
            >
              <HelpCircle className="h-5 w-5" />
              <span className="text-xs">Support Center</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("generate-reports")}
              className="h-20 flex flex-col gap-2"
            >
              <BarChart3 className="h-5 w-5" />
              <span className="text-xs">Reports</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("backup-system")}
              className="h-20 flex flex-col gap-2"
            >
              <Database className="h-5 w-5" />
              <span className="text-xs">System Backup</span>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("system-settings")}
              className="h-20 flex flex-col gap-2"
            >
              <Settings className="h-5 w-5" />
              <span className="text-xs">Settings</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}