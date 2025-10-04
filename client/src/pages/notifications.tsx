import { Layout } from "@/components/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, CheckCircle, AlertCircle, Calendar, HelpCircle, CreditCard, Server } from "lucide-react"

const notifications = [
  {
    id: 1,
    type: "warning",
    title: "Domain Expiring Soon",
    message: "Your domain mycompany.net will expire in 9 days. Renew now to avoid service interruption.",
    time: "2 hours ago",
    read: false,
    icon: Calendar,
    action: "Renew Domain"
  },
  {
    id: 2,
    type: "success",
    title: "Invoice Paid Successfully",
    message: "Payment received for Invoice INV-2024-156 ($79.99). Your VPS Cloud Server is active.",
    time: "1 day ago", 
    read: false,
    icon: CheckCircle,
    action: "View Invoice"
  },
  {
    id: 3,
    type: "info",
    title: "Service Renewed",
    message: "Your Business Hosting Pro service has been renewed successfully for another month.",
    time: "3 days ago",
    read: true,
    icon: Server,
    action: "View Service"
  },
  {
    id: 4,
    type: "urgent",
    title: "Support Ticket Response",
    message: "Our technical team has responded to your ticket TKT-2024-089 regarding email setup assistance.",
    time: "1 hour ago",
    read: false,
    icon: HelpCircle,
    action: "View Ticket"
  },
  {
    id: 5,
    type: "info",
    title: "Scheduled Maintenance",
    message: "Scheduled maintenance on Server-US-1 will occur on Sunday, Dec 22 from 2:00-4:00 AM UTC.",
    time: "2 days ago",
    read: true,
    icon: Server,
    action: null
  },
  {
    id: 6,
    type: "warning",
    title: "Payment Method Expiring",
    message: "Your credit card ending in 1234 expires in 2 months. Update your payment information.",
    time: "1 week ago",
    read: true,
    icon: CreditCard,
    action: "Update Payment"
  }
]

export default function Notifications() {
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <Layout title="Notifications">
      <div className="space-y-6 py-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Notifications</h1>
            <p className="text-muted-foreground">Stay updated with your account activities and important alerts</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              Mark All Read
            </Button>
            <Button>
              <Bell className="mr-2 h-4 w-4" />
              Notification Settings
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{unreadCount}</div>
              <p className="text-sm text-muted-foreground">Unread Notifications</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{notifications.filter(n => n.type === 'urgent').length}</div>
              <p className="text-sm text-muted-foreground">Urgent Alerts</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{notifications.filter(n => n.type === 'warning').length}</div>
              <p className="text-sm text-muted-foreground">Warnings</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold">{notifications.length}</div>
              <p className="text-sm text-muted-foreground">Total This Month</p>
            </CardContent>
          </Card>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.map((notification) => (
            <Card 
              key={notification.id} 
              className={`hover:shadow-md transition-shadow ${!notification.read ? 'border-l-4 border-l-primary' : ''}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      {notification.type === 'success' && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                      {notification.type === 'warning' && (
                        <AlertCircle className="h-5 w-5 text-yellow-500" />
                      )}
                      {notification.type === 'urgent' && (
                        <AlertCircle className="h-5 w-5 text-red-500" />
                      )}
                      {notification.type === 'info' && (
                        <notification.icon className="h-5 w-5 text-blue-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-lg">{notification.title}</h3>
                        {!notification.read && (
                          <Badge variant="secondary" className="text-xs">New</Badge>
                        )}
                        <Badge 
                          variant={
                            notification.type === 'urgent' ? 'destructive' :
                            notification.type === 'warning' ? 'secondary' :
                            'outline'
                          }
                          className="text-xs"
                        >
                          {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-2">{notification.message}</p>
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    {notification.action && (
                      <Button size="sm" variant="outline">
                        {notification.action}
                      </Button>
                    )}
                    {!notification.read && (
                      <Button size="sm" variant="ghost" className="text-xs">
                        Mark as Read
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline">
            Load More Notifications
          </Button>
        </div>
      </div>
    </Layout>
  )
}