import { Layout } from "@/components/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Users, 
  Plus, 
  Search, 
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  Activity
} from "lucide-react"
import { useState } from "react"
import { useLoading } from "@/contexts/loading-context"

// Mock client data
const mockClients = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    company: "Tech Solutions Inc",
    status: "Active",
    registered: "2024-01-15",
    lastLogin: "2024-12-15",
    totalSpent: 2450.00,
    activeServices: 3,
    phone: "+1-555-0123",
    country: "United States"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@smithtech.com",
    company: "Smith Technologies",
    status: "Active",
    registered: "2024-02-20",
    lastLogin: "2024-12-14",
    totalSpent: 1850.00,
    activeServices: 2,
    phone: "+1-555-0456",
    country: "Canada"
  },
  {
    id: 3,
    name: "Acme Corporation",
    email: "billing@acmecorp.com",
    company: "Acme Corp",
    status: "Active",
    registered: "2024-03-10",
    lastLogin: "2024-12-16",
    totalSpent: 5670.00,
    activeServices: 8,
    phone: "+1-555-0789",
    country: "United Kingdom"
  },
  {
    id: 4,
    name: "Bob Wilson",
    email: "bob@wilsondev.com",
    company: "Wilson Development",
    status: "Inactive",
    registered: "2024-04-05",
    lastLogin: "2024-11-30",
    totalSpent: 980.00,
    activeServices: 1,
    phone: "+1-555-0321",
    country: "Australia"
  },
  {
    id: 5,
    name: "Sarah Johnson",
    email: "sarah@designstudio.com", 
    company: "Creative Design Studio",
    status: "Active",
    registered: "2024-05-12",
    lastLogin: "2024-12-16",
    totalSpent: 3200.00,
    activeServices: 4,
    phone: "+1-555-0654",
    country: "Germany"
  }
]

export default function Clients() {
  const { startLoading } = useLoading()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredClients = mockClients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || client.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const handleAction = (action: string, clientId?: number) => {
    console.log(`Client action: ${action}`, clientId)
    startLoading()
  }

  const totalClients = mockClients.length
  const activeClients = mockClients.filter(c => c.status === "Active").length
  const totalRevenue = mockClients.reduce((sum, c) => sum + c.totalSpent, 0)
  const averageValue = totalRevenue / totalClients

  return (
    <Layout title="WHMCS Clients">
      <div className="space-y-6 py-6 max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Client Management
            </h1>
            <p className="text-muted-foreground">
              Manage your WHMCS client accounts and relationships
            </p>
          </div>
          <Button onClick={() => handleAction("add-client")} className="w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Add New Client
          </Button>
        </div>

        {/* Client Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalClients}</div>
              <p className="text-xs text-muted-foreground">
                {activeClients} active clients
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Across all clients
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Value</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${averageValue.toFixed(0)}</div>
              <p className="text-xs text-muted-foreground">
                Per client lifetime value
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+12%</div>
              <p className="text-xs text-muted-foreground">
                Monthly client growth
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all-clients" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all-clients">All Clients</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="inactive">Inactive</TabsTrigger>
            <TabsTrigger value="recent">Recently Added</TabsTrigger>
          </TabsList>

          <TabsContent value="all-clients" className="space-y-4">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search clients by name, email, or company..."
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
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      More Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Client List */}
            <Card>
              <CardHeader>
                <CardTitle>Client Directory</CardTitle>
                <CardDescription>
                  Showing {filteredClients.length} of {totalClients} clients
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredClients.map((client) => (
                    <div key={client.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                          {client.name.charAt(0)}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{client.name}</h3>
                            <Badge variant={client.status === 'Active' ? 'default' : 'secondary'}>
                              {client.status}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {client.email}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {client.phone}
                            </span>
                          </div>
                          <div className="text-sm font-medium">{client.company}</div>
                          <div className="text-xs text-muted-foreground">
                            {client.country} • Registered {client.registered}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right space-y-1">
                        <div className="text-lg font-bold">${client.totalSpent.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">
                          {client.activeServices} active services
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Last login: {client.lastLogin}
                        </div>
                        <div className="flex gap-1">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleAction("view-client", client.id)}
                          >
                            View
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleAction("edit-client", client.id)}
                          >
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="active">
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Active Clients</h3>
                  <p className="text-muted-foreground mb-4">
                    View and manage your {activeClients} active clients
                  </p>
                  <Button onClick={() => handleAction("filter-active")}>
                    Show Active Clients Only
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inactive">
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Inactive Clients</h3>
                  <p className="text-muted-foreground mb-4">
                    Clients who haven't been active recently
                  </p>
                  <Button onClick={() => handleAction("reactivate-campaign")}>
                    Launch Reactivation Campaign
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recent">
            <Card>
              <CardContent className="p-6">
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Recently Added</h3>
                  <p className="text-muted-foreground mb-4">
                    Clients who joined in the last 30 days
                  </p>
                  <Button onClick={() => handleAction("onboarding-status")}>
                    Check Onboarding Status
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