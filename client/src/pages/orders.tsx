import { Layout } from "@/components/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Filter,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  DollarSign,
  Package,
  TrendingUp,
  Calendar,
  Eye,
  Edit3,
  MoreHorizontal
} from "lucide-react"
import { useState } from "react"
import { useLoading } from "@/contexts/loading-context"

// Mock orders data
const mockOrders = [
  {
    id: "ORD-2024-001",
    clientName: "John Doe",
    clientEmail: "john.doe@example.com",
    product: "Business Hosting Package",
    amount: 299.99,
    status: "Completed",
    date: "2024-12-16",
    paymentMethod: "Credit Card",
    invoiceId: "INV-2024-156",
    domain: "johndoe.com"
  },
  {
    id: "ORD-2024-002", 
    clientName: "Acme Corporation",
    clientEmail: "billing@acmecorp.com",
    product: "VPS Enterprise Plan",
    amount: 1299.99,
    status: "Active",
    date: "2024-12-15",
    paymentMethod: "Bank Transfer",
    invoiceId: "INV-2024-155",
    domain: "acmecorp.com"
  },
  {
    id: "ORD-2024-003",
    clientName: "Jane Smith", 
    clientEmail: "jane@smithtech.com",
    product: "Starter Hosting",
    amount: 99.99,
    status: "Pending",
    date: "2024-12-16",
    paymentMethod: "PayPal",
    invoiceId: "INV-2024-157",
    domain: "smithtech.com"
  },
  {
    id: "ORD-2024-004",
    clientName: "Tech Solutions Inc",
    clientEmail: "admin@techsolutions.com", 
    product: "SSL Certificate",
    amount: 59.99,
    status: "Completed",
    date: "2024-12-14",
    paymentMethod: "Credit Card",
    invoiceId: "INV-2024-154",
    domain: "techsolutions.com"
  },
  {
    id: "ORD-2024-005",
    clientName: "Bob Wilson",
    clientEmail: "bob@wilsondev.com",
    product: "Domain Registration",
    amount: 15.99,
    status: "Failed",
    date: "2024-12-13",
    paymentMethod: "Credit Card",
    invoiceId: "INV-2024-153",
    domain: "wilsondev.com"
  },
  {
    id: "ORD-2024-006",
    clientName: "Creative Studio",
    clientEmail: "hello@creativestudio.com",
    product: "Professional Hosting",
    amount: 199.99,
    status: "Cancelled",
    date: "2024-12-12",
    paymentMethod: "PayPal",
    invoiceId: "INV-2024-152",
    domain: "creativestudio.com"
  }
]

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'completed': return 'default'
    case 'active': return 'default'
    case 'pending': return 'secondary'
    case 'failed': return 'destructive'
    case 'cancelled': return 'outline'
    default: return 'secondary'
  }
}

const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case 'completed': return CheckCircle
    case 'active': return CheckCircle
    case 'pending': return Clock
    case 'failed': return XCircle
    case 'cancelled': return AlertTriangle
    default: return Clock
  }
}

export default function Orders() {
  const { startLoading } = useLoading()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.domain.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const handleAction = (action: string, orderId?: string) => {
    console.log(`Order action: ${action}`, orderId)
    startLoading()
  }

  const totalOrders = mockOrders.length
  const completedOrders = mockOrders.filter(o => o.status === "Completed").length
  const pendingOrders = mockOrders.filter(o => o.status === "Pending").length
  const totalRevenue = mockOrders.filter(o => o.status === "Completed" || o.status === "Active").reduce((sum, o) => sum + o.amount, 0)

  return (
    <Layout title="WHMCS Orders">
      <div className="space-y-6 py-6 max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Order Management
            </h1>
            <p className="text-muted-foreground">
              Track and manage customer orders and transactions
            </p>
          </div>
          <Button onClick={() => handleAction("create-order")} className="w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Create New Order
          </Button>
        </div>

        {/* Order Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                All time orders
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                From completed orders
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedOrders}</div>
              <p className="text-xs text-muted-foreground">
                Successfully processed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingOrders}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting processing
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all-orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all-orders">All Orders</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="failed">Failed</TabsTrigger>
          </TabsList>

          <TabsContent value="all-orders" className="space-y-4">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search orders by ID, client, product, or domain..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="failed">Failed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={dateFilter} onValueChange={setDateFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Dates</SelectItem>
                        <SelectItem value="today">Today</SelectItem>
                        <SelectItem value="week">This Week</SelectItem>
                        <SelectItem value="month">This Month</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Orders List */}
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
                <CardDescription>
                  Showing {filteredOrders.length} of {totalOrders} orders
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredOrders.map((order) => {
                    const StatusIcon = getStatusIcon(order.status)
                    return (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white">
                            <Package className="h-6 w-6" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{order.id}</h3>
                              <Badge variant={getStatusColor(order.status)}>
                                <StatusIcon className="w-3 h-3 mr-1" />
                                {order.status}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {order.clientName} • {order.clientEmail}
                            </div>
                            <div className="text-sm font-medium">{order.product}</div>
                            <div className="text-xs text-muted-foreground flex gap-4">
                              <span>Domain: {order.domain}</span>
                              <span>Payment: {order.paymentMethod}</span>
                              <span>Invoice: {order.invoiceId}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right space-y-1">
                          <div className="text-lg font-bold">${order.amount}</div>
                          <div className="text-sm text-muted-foreground">
                            {order.date}
                          </div>
                          <div className="flex gap-1">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleAction("view-order", order.id)}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleAction("edit-order", order.id)}
                            >
                              <Edit3 className="h-3 w-3 mr-1" />
                              Edit
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending">
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Pending Orders</h3>
                  <p className="text-muted-foreground mb-4">
                    {pendingOrders} orders are pending processing
                  </p>
                  <Button onClick={() => handleAction("process-pending")}>
                    Process All Pending
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed">
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Completed Orders</h3>
                  <p className="text-muted-foreground mb-4">
                    {completedOrders} orders successfully processed
                  </p>
                  <div className="flex justify-center gap-2">
                    <Button onClick={() => handleAction("export-completed")}>
                      Export Report
                    </Button>
                    <Button variant="outline" onClick={() => handleAction("view-analytics")}>
                      View Analytics
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="failed">
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Failed Orders</h3>
                  <p className="text-muted-foreground mb-4">
                    Orders that failed payment or processing
                  </p>
                  <Button onClick={() => handleAction("retry-failed")}>
                    Retry Failed Orders
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}