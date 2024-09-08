import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Users, DollarSign, TrendingUp, Download } from "lucide-react"
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

// todo: remove mock functionality - replace with real dashboard data
const mockMetrics = [
  {
    title: "Total Users",
    value: "12,534",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Revenue",
    value: "$45,678",
    change: "+8.2%", 
    icon: DollarSign,
  },
  {
    title: "Growth Rate",
    value: "23.1%",
    change: "+4.3%",
    icon: TrendingUp,
  },
  {
    title: "Active Sessions",
    value: "1,892",
    change: "+15.7%",
    icon: ArrowUpRight,
  },
]

const mockChartData = [
  { name: "Jan", users: 4000, revenue: 24000, growth: 12 },
  { name: "Feb", users: 3000, revenue: 13980, growth: 15 },
  { name: "Mar", users: 5000, revenue: 29800, growth: 18 },
  { name: "Apr", users: 4780, revenue: 39080, growth: 22 },
  { name: "May", users: 6890, revenue: 48000, growth: 25 },
  { name: "Jun", users: 7390, revenue: 38000, growth: 28 },
]

interface DashboardContentProps {
  onButtonClick: (action: string) => void
}

export function DashboardContent({ onButtonClick }: DashboardContentProps) {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground" data-testid="text-dashboard-title">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
            Monitor your application's performance and user engagement
          </p>
        </div>
        <Button 
          onClick={() => onButtonClick("export-data")}
          data-testid="button-export-data"
        >
          <Download className="mr-2 h-4 w-4" />
          Export Data
        </Button>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockMetrics.map((metric) => (
          <Card key={metric.title} data-testid={`card-metric-${metric.title.toLowerCase().replace(' ', '-')}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`text-metric-value-${metric.title.toLowerCase().replace(' ', '-')}`}>
                {metric.value}
              </div>
              <p className="text-xs text-primary" data-testid={`text-metric-change-${metric.title.toLowerCase().replace(' ', '-')}`}>
                {metric.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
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
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="md:col-span-2" data-testid="card-growth-chart">
          <CardHeader>
            <CardTitle>Growth Rate Analysis</CardTitle>
            <CardDescription>Quarterly growth percentage comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="growth"
                  fill="hsl(var(--chart-3))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card data-testid="card-quick-actions">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used dashboard functions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button 
              variant="outline" 
              onClick={() => onButtonClick("generate-report")}
              data-testid="button-generate-report"
            >
              Generate Report
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("refresh-data")}
              data-testid="button-refresh-data"
            >
              Refresh Data
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("view-analytics")}
              data-testid="button-view-analytics"
            >
              View Analytics
            </Button>
            <Button 
              variant="outline"
              onClick={() => onButtonClick("manage-users")}
              data-testid="button-manage-users"
            >
              Manage Users
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}