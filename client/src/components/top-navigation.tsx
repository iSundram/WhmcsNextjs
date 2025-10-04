import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Search, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  CreditCard,
  HelpCircle,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react"
import { useLoading } from "@/contexts/loading-context"

const notifications = [
  {
    id: 1,
    type: "warning",
    title: "Domain Expiring Soon",
    message: "mycompany.net expires in 9 days",
    time: "2 hours ago",
    icon: Calendar
  },
  {
    id: 2,
    type: "success",
    title: "Invoice Paid",
    message: "Payment received for INV-2024-156",
    time: "1 day ago", 
    icon: CheckCircle
  },
  {
    id: 3,
    type: "info",
    title: "Service Renewed",
    message: "VPS Cloud Server renewed successfully",
    time: "3 days ago",
    icon: CheckCircle
  },
  {
    id: 4,
    type: "urgent",
    title: "Support Ticket Update",
    message: "Response received for TKT-2024-089",
    time: "1 hour ago",
    icon: HelpCircle
  }
]

interface TopNavigationProps {
  onMenuAction: (action: string) => void
}

export function TopNavigation({ onMenuAction }: TopNavigationProps) {
  const { startLoading } = useLoading()
  
  const handleAction = (action: string) => {
    startLoading()
    onMenuAction(action)
  }

  const unreadCount = notifications.filter(n => n.type === 'urgent' || n.type === 'warning').length

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        {/* Search Bar */}
        <div className="flex flex-1 items-center space-x-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search services, domains, invoices..."
              className="w-full pl-9"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleAction('search')
                }
              }}
            />
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs"
                  >
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80" align="end">
              <DropdownMenuLabel className="flex items-center justify-between">
                Notifications
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {unreadCount} new
                  </Badge>
                )}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <DropdownMenuItem 
                    key={notification.id} 
                    className="flex items-start space-x-3 p-3 cursor-pointer"
                    onClick={() => handleAction(`notification-${notification.id}`)}
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {notification.type === 'success' && (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      )}
                      {notification.type === 'warning' && (
                        <AlertCircle className="h-4 w-4 text-yellow-500" />
                      )}
                      {notification.type === 'urgent' && (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                      {notification.type === 'info' && (
                        <Clock className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium">{notification.title}</div>
                      <div className="text-xs text-muted-foreground line-clamp-2">
                        {notification.message}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {notification.time}
                      </div>
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-center justify-center"
                onClick={() => handleAction('view-all-notifications')}
              >
                View all notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/avatars/01.png" alt="@johndoe" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">John Doe</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    john.doe@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleAction('view-profile')}>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAction('billing-settings')}>
                <CreditCard className="mr-2 h-4 w-4" />
                <span>Billing</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAction('account-settings')}>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAction('support-center')}>
                <HelpCircle className="mr-2 h-4 w-4" />
                <span>Support</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={() => handleAction('logout')}
                className="text-red-600 focus:text-red-600"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}