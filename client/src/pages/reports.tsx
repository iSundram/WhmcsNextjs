import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserAvatar } from "@/components/user-avatar"
import { FileText, Download, Calendar, Users, DollarSign, TrendingUp, Filter } from "lucide-react"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const mockReports = [
  {
    id: 1,
    title: "Monthly Revenue Report",
    description: "Comprehensive revenue analysis for the current month",
    date: "2024-01-15",
    status: "completed",
    size: "2.4 MB",
    type: "financial"
  },
  {
    id: 2,
    title: "User Engagement Analytics",
    description: "User behavior and engagement patterns",
    date: "2024-01-14",
    status: "completed",
    size: "1.8 MB",
    type: "analytics"
  },
  {
    id: 3,
    title: "System Performance Report",
    description: "Infrastructure and system performance metrics",
    date: "2024-01-13",
    status: "processing",
    size: "3.1 MB",
    type: "technical"
  },
  {
    id: 4,
    title: "Customer Satisfaction Survey",
    description: "Customer feedback and satisfaction analysis",
    date: "2024-01-12",
    status: "completed",
    size: "0.9 MB",
    type: "feedback"
  }
]

const reportChartData = [
  { month: "Jan", reports: 24, downloads: 189 },
  { month: "Feb", reports: 28, downloads: 221 },
  { month: "Mar", reports: 32, downloads: 267 },
  { month: "Apr", reports: 29, downloads: 234 },
  { month: "May", reports: 35, downloads: 298 },
  { month: "Jun", reports: 31, downloads: 256 },
]

export default function Reports() {
  const style = {
    "--sidebar-width": "14rem",
    "--sidebar-width-icon": "4rem",
  }

  const handleGenerateReport = () => {
    console.log("Generating new report...")
  }

  const handleDownloadReport = (reportId: number) => {
    console.log(`Downloading report ${reportId}...`)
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
            <div className="space-y-6 p-6 max-w-7xl mx-auto">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Reports</h1>
                  <p className="text-muted-foreground">
                    Generate, view, and download comprehensive business reports
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                  <Button onClick={handleGenerateReport}>
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                </div>
              </div>

              {/* Report Statistics */}
              <div className="grid gap-4 md:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">179</div>
                    <p className="text-xs text-muted-foreground">+12% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Downloads</CardTitle>
                    <Download className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1,465</div>
                    <p className="text-xs text-muted-foreground">+8% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg. Size</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">2.1 MB</div>
                    <p className="text-xs text-muted-foreground">-5% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">98.2%</div>
                    <p className="text-xs text-muted-foreground">+0.3% from last month</p>
                  </CardContent>
                </Card>
              </div>

              <Tabs defaultValue="reports" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="reports">All Reports</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
                </TabsList>

                <TabsContent value="reports" className="space-y-6">
                  {/* Reports List */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Reports</CardTitle>
                      <CardDescription>Your latest generated reports and analytics</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockReports.map((report) => (
                          <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center space-x-4">
                              <FileText className="h-8 w-8 text-primary" />
                              <div>
                                <h3 className="font-semibold">{report.title}</h3>
                                <p className="text-sm text-muted-foreground">{report.description}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant={report.status === 'completed' ? 'default' : 'secondary'}>
                                    {report.status}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">{report.size}</span>
                                  <span className="text-xs text-muted-foreground">•</span>
                                  <span className="text-xs text-muted-foreground">{report.date}</span>
                                </div>
                              </div>
                            </div>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleDownloadReport(report.id)}
                              disabled={report.status !== 'completed'}
                            >
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="analytics" className="space-y-6">
                  <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Report Generation Trends</CardTitle>
                        <CardDescription>Monthly report generation statistics</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart data={reportChartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="reports" fill="hsl(var(--primary))" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Download Activity</CardTitle>
                        <CardDescription>Report download patterns over time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <LineChart data={reportChartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line 
                              type="monotone" 
                              dataKey="downloads" 
                              stroke="hsl(var(--chart-2))" 
                              strokeWidth={3}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="scheduled" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Scheduled Reports</CardTitle>
                      <CardDescription>Automatically generated reports and their schedules</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8">
                        <Calendar className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No Scheduled Reports</h3>
                        <p className="text-muted-foreground mb-4">
                          Set up automated report generation to save time
                        </p>
                        <Button>
                          Schedule Report
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}