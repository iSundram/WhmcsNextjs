import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DemoButtons } from "@/components/demo-buttons"
import { ArrowUpRight, Users, DollarSign, TrendingUp, Download, Activity, Clock, Target, Zap, AlertCircle, CheckCircle, TrendingDown, FileText, BarChart3, Settings } from "lucide-react"
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

// Enhanced mock data for a more comprehensive dashboard
const mockMetrics = [
  {
    title: "Total Users",
    value: "12,534",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    description: "Active registered users"
  },
  {
    title: "Revenue",
    value: "$45,678",
    change: "+8.2%", 
    trend: "up",
    icon: DollarSign,
    description: "Monthly recurring revenue"
  },
  {
    title: "Growth Rate",
    value: "23.1%",
    change: "+4.3%",
    trend: "up",
    icon: TrendingUp,
    description: "Year-over-year growth"
  },
  {
    title: "Active Sessions",
    value: "1,892",
    change: "+15.7%",
    trend: "up",
    icon: Activity,
    description: "Current active sessions"
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-0.8%",
    trend: "down",
    icon: Target,
    description: "Lead to customer conversion"
  },
  {
    title: "Page Load Time",
    value: "1.2s",
    change: "-0.3s",
    trend: "up",
    icon: Zap,
    description: "Average page load time"
  },
]

const mockChartData = [
  { name: "Jan", users: 4000, revenue: 24000, growth: 12, conversion: 2.4 },
  { name: "Feb", users: 3000, revenue: 13980, growth: 15, conversion: 2.8 },
  { name: "Mar", users: 5000, revenue: 29800, growth: 18, conversion: 3.1 },
  { name: "Apr", users: 4780, revenue: 39080, growth: 22, conversion: 3.5 },
  { name: "May", users: 6890, revenue: 48000, growth: 25, conversion: 3.2 },
  { name: "Jun", users: 7390, revenue: 38000, growth: 28, conversion: 3.8 },
  { name: "Jul", users: 8200, revenue: 52000, growth: 32, conversion: 4.1 },
]

const mockPieData = [
  { name: "Desktop", value: 45, color: "hsl(var(--chart-1))" },
  { name: "Mobile", value: 35, color: "hsl(var(--chart-2))" },
  { name: "Tablet", value: 20, color: "hsl(var(--chart-3))" },
]

const mockRecentActivity = [
  { id: 1, action: "New user registration", user: "john.doe@email.com", time: "2 minutes ago", type: "success" },
  { id: 2, action: "Payment processed", user: "jane.smith@email.com", time: "5 minutes ago", type: "success" },
  { id: 3, action: "Failed login attempt", user: "suspicious.user@email.com", time: "10 minutes ago", type: "warning" },
  { id: 4, action: "Data export completed", user: "admin@company.com", time: "15 minutes ago", type: "info" },
  { id: 5, action: "System backup started", user: "System", time: "30 minutes ago", type: "info" },
]

const mockGoals = [
  { name: "Monthly Revenue Target", current: 45678, target: 50000, percentage: 91 },
  { name: "New User Acquisitions", current: 1234, target: 1500, percentage: 82 },
  { name: "Customer Satisfaction", current: 4.6, target: 5.0, percentage: 92 },
]

interface DashboardContentProps {
  onButtonClick: (action: string) => void
}

export function DashboardContent({ onButtonClick }: DashboardContentProps) {
  return (
    <div className="space-y-6 py-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground" data-testid="text-dashboard-title">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
            Monitor your application's performance and user engagement in real-time
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button 
            variant="outline"
            onClick={() => onButtonClick("refresh-data")}
            data-testid="button-refresh-data"
            data-clickable="true"
            className="w-full sm:w-auto"
          >
            <Activity className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button 
            onClick={() => onButtonClick("export-data")}
            data-testid="button-export-data"
            data-clickable="true"
            className="w-full sm:w-auto"
          >
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {mockMetrics.map((metric) => (
          <Card key={metric.title} className="hover:shadow-md transition-shadow duration-200" data-testid={`card-metric-${metric.title.toLowerCase().replace(/\s+/g, '-')}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium truncate">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1" data-testid={`text-metric-value-${metric.title.toLowerCase().replace(/\s+/g, '-')}`}>
                {metric.value}
              </div>
              <div className="flex items-center justify-between">
                <Badge 
                  variant={metric.trend === 'up' ? 'default' : 'secondary'}
                  className={`text-xs ${metric.trend === 'up' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' : 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'}`}
                >
                  {metric.trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {metric.change}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-2" title={metric.description}>
                {metric.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Charts Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card data-testid="card-users-chart">
              <CardHeader>
                <CardTitle>User Growth</CardTitle>
                <CardDescription>Monthly active users over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="users"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card data-testid="card-revenue-chart">
              <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>Monthly revenue performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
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
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2" data-testid="card-growth-chart">
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
                <CardDescription>Multi-metric comparison across time periods</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="growth"
                      fill="hsl(var(--chart-3))"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="conversion"
                      fill="hsl(var(--chart-4))"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card data-testid="card-device-chart">
              <CardHeader>
                <CardTitle>Device Usage</CardTitle>
                <CardDescription>Traffic distribution by device type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={mockPieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {mockPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {mockPieData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Conversion Funnel</CardTitle>
                <CardDescription>User journey through conversion stages</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="conversion"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Server Uptime</span>
                    <span className="font-medium">99.9%</span>
                  </div>
                  <Progress value={99.9} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>API Response Time</span>
                    <span className="font-medium">145ms</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Error Rate</span>
                    <span className="font-medium">0.1%</span>
                  </div>
                  <Progress value={5} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card data-testid="card-recent-activity">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Live feed of system events and user actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg border">
                    <div className="flex-shrink-0">
                      {activity.type === 'success' && <CheckCircle className="h-5 w-5 text-green-500" />}
                      {activity.type === 'warning' && <AlertCircle className="h-5 w-5 text-yellow-500" />}
                      {activity.type === 'info' && <Activity className="h-5 w-5 text-blue-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{activity.action}</p>
                      <p className="text-sm text-muted-foreground truncate">{activity.user}</p>
                    </div>
                    <div className="flex-shrink-0">
                      <p className="text-xs text-muted-foreground flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          <Card data-testid="card-goals">
            <CardHeader>
              <CardTitle>Goal Progress</CardTitle>
              <CardDescription>Track progress towards monthly objectives</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {mockGoals.map((goal, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{goal.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {typeof goal.current === 'number' && goal.current > 100 ? goal.current.toLocaleString() : goal.current} / {typeof goal.target === 'number' && goal.target > 100 ? goal.target.toLocaleString() : goal.target}
                    </span>
                  </div>
                  <Progress value={goal.percentage} className="h-3" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{goal.percentage}% complete</span>
                    <span>{100 - goal.percentage}% remaining</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card data-testid="card-quick-actions">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used dashboard functions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button 
              variant="outline" 
              onClick={() => onButtonClick("generate-report")}
              data-testid="button-generate-report"
              className="h-12"
            >
              <div className="flex flex-col items-center gap-1">
                <FileText className="h-4 w-4" />
                <span className="text-xs">Generate Report</span>
              </div>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("view-analytics")}
              data-testid="button-view-analytics"
              className="h-12"
            >
              <div className="flex flex-col items-center gap-1">
                <BarChart3 className="h-4 w-4" />
                <span className="text-xs">View Analytics</span>
              </div>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("manage-users")}
              data-testid="button-manage-users"
              className="h-12"
            >
              <div className="flex flex-col items-center gap-1">
                <Users className="h-4 w-4" />
                <span className="text-xs">Manage Users</span>
              </div>
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("system-settings")}
              data-testid="button-system-settings"
              className="h-12"
            >
              <div className="flex flex-col items-center gap-1">
                <Settings className="h-4 w-4" />
                <span className="text-xs">System Settings</span>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Loading Bar Demo Section */}
      <div className="mt-8">
        <DemoButtons />
      </div>
    </div>
  )
}