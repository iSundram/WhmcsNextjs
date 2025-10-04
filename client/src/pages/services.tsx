import { Layout } from "@/components/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Server, Search, Filter, Settings, Play, Pause, RotateCcw, ArrowUpCircle } from "lucide-react"

const myServices = [
  {
    id: 1,
    name: "Business Hosting Pro",
    domain: "mycompany.com",
    status: "Active",
    nextDue: "2024-12-25",
    price: "$29.99/mo",
    type: "Shared Hosting",
    server: "Server-US-1",
    diskUsage: "2.5GB / 10GB",
    bandwidth: "45GB / Unlimited"
  },
  {
    id: 2,
    name: "VPS Cloud Server",
    domain: "api.mycompany.com",
    status: "Active", 
    nextDue: "2025-01-15",
    price: "$79.99/mo",
    type: "VPS",
    server: "VPS-Cloud-3",
    diskUsage: "18GB / 50GB",
    bandwidth: "120GB / 1TB"
  },
  {
    id: 3,
    name: "WordPress Hosting",
    domain: "blog.mycompany.com",
    status: "Active",
    nextDue: "2024-12-30",
    price: "$19.99/mo",
    type: "Shared Hosting",
    server: "Server-US-2",
    diskUsage: "1.2GB / 5GB",
    bandwidth: "15GB / 100GB"
  },
  {
    id: 4,
    name: "Dedicated Server",
    domain: "secure.mycompany.com",
    status: "Suspended",
    nextDue: "2024-12-20",
    price: "$199.99/mo",
    type: "Dedicated",
    server: "Dedicated-1",
    diskUsage: "250GB / 1TB",
    bandwidth: "850GB / 10TB"
  }
]

export default function Services() {
  return (
    <Layout title="My Services">
      <div className="space-y-6 py-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Services</h1>
            <p className="text-muted-foreground">Manage your hosting services and server resources</p>
          </div>
          <Button>
            <ArrowUpCircle className="mr-2 h-4 w-4" />
            Upgrade Service
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search services..."
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter by Status
          </Button>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {myServices.map((service) => (
            <Card key={service.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Server className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                      <CardDescription>{service.domain}</CardDescription>
                    </div>
                  </div>
                  <Badge 
                    variant={
                      service.status === "Active" ? "default" : 
                      service.status === "Suspended" ? "destructive" : "secondary"
                    }
                  >
                    {service.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Type</div>
                    <div className="font-medium">{service.type}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Server</div>
                    <div className="font-medium">{service.server}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Disk Usage</div>
                    <div className="font-medium">{service.diskUsage}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Bandwidth</div>
                    <div className="font-medium">{service.bandwidth}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="text-sm text-muted-foreground">Next Due</div>
                    <div className="font-medium">{service.nextDue}</div>
                    <div className="text-lg font-bold text-primary">{service.price}</div>
                  </div>
                  <div className="flex space-x-2">
                    {service.status === "Active" && (
                      <>
                        <Button variant="outline" size="sm">
                          <Pause className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                    {service.status === "Suspended" && (
                      <Button variant="outline" size="sm">
                        <Play className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  )
}