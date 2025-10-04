import { Layout } from "@/components/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Globe, Search, Filter, Settings, Calendar, Shield, RefreshCw } from "lucide-react"

const myDomains = [
  {
    id: 1,
    domain: "mycompany.com",
    status: "Active",
    expires: "2025-03-15",
    autoRenew: true,
    daysLeft: 85,
    registrar: "Namecheap",
    privacy: true,
    nameservers: ["ns1.example.com", "ns2.example.com"]
  },
  {
    id: 2,
    domain: "mycompany.net",
    status: "Active",
    expires: "2024-12-28",
    autoRenew: false,
    daysLeft: 9,
    registrar: "GoDaddy",
    privacy: false,
    nameservers: ["ns1.example.com", "ns2.example.com"]
  },
  {
    id: 3,
    domain: "mycompany.org",
    status: "Active", 
    expires: "2025-06-10",
    autoRenew: true,
    daysLeft: 172,
    registrar: "Namecheap",
    privacy: true,
    nameservers: ["ns1.example.com", "ns2.example.com"]
  },
  {
    id: 4,
    domain: "blog.mycompany.com",
    status: "Active",
    expires: "2025-03-15",
    autoRenew: true,
    daysLeft: 85,
    registrar: "Subdomain",
    privacy: false,
    nameservers: ["ns1.example.com", "ns2.example.com"]
  },
  {
    id: 5,
    domain: "api.mycompany.com",
    status: "Active",
    expires: "2025-03-15",
    autoRenew: true,
    daysLeft: 85,
    registrar: "Subdomain",
    privacy: false,
    nameservers: ["ns1.example.com", "ns2.example.com"]
  }
]

export default function Domains() {
  return (
    <Layout title="Domain Management">
      <div className="space-y-6 py-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Domain Management</h1>
            <p className="text-muted-foreground">Manage your domain names, DNS, and renewals</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Globe className="mr-2 h-4 w-4" />
              Register Domain
            </Button>
            <Button>
              <RefreshCw className="mr-2 h-4 w-4" />
              Bulk Renew
            </Button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search domains..."
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter by Status
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">5</div>
              <p className="text-sm text-muted-foreground">Total Domains</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">1</div>
              <p className="text-sm text-muted-foreground">Expiring Soon</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">3</div>
              <p className="text-sm text-muted-foreground">Auto-Renew On</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">2</div>
              <p className="text-sm text-muted-foreground">Privacy Protected</p>
            </CardContent>
          </Card>
        </div>

        {/* Domains Grid */}
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {myDomains.map((domain) => (
            <Card key={domain.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <Globe className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{domain.domain}</CardTitle>
                      <CardDescription>Expires: {domain.expires}</CardDescription>
                    </div>
                  </div>
                  <Badge 
                    variant={domain.daysLeft < 30 ? "destructive" : "default"}
                  >
                    {domain.daysLeft} days
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Status</div>
                    <div className="font-medium">{domain.status}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Registrar</div>
                    <div className="font-medium">{domain.registrar}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Auto-Renew</div>
                    <div className="font-medium">{domain.autoRenew ? "Enabled" : "Disabled"}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Privacy</div>
                    <div className="font-medium">{domain.privacy ? "Protected" : "Not Protected"}</div>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-2">Nameservers</div>
                  <div className="text-sm space-y-1">
                    {domain.nameservers.map((ns, index) => (
                      <div key={index} className="font-mono">{ns}</div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-2">
                    {domain.privacy && (
                      <Badge variant="outline">
                        <Shield className="w-3 h-3 mr-1" />
                        Private
                      </Badge>
                    )}
                    {domain.autoRenew && (
                      <Badge variant="outline">
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Auto-Renew
                      </Badge>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    {domain.daysLeft < 30 && (
                      <Button size="sm">
                        <Calendar className="mr-2 h-4 w-4" />
                        Renew Now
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