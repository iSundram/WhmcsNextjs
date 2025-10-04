import {
  Home,
  Settings,
  HelpCircle,
  CreditCard,
  Globe,
  Server,
  Bell,
  User,
  Receipt,
  MessageCircle,
  BookOpen,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useLocation } from "wouter"
import { useLoading } from "@/contexts/loading-context"
import { cn } from "@/lib/utils"

// WHMCS Client Navigation Menu Items
const menuItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
    description: "Dashboard overview"
  },
  {
    title: "Services",
    url: "/services",
    icon: Server,
    description: "Hosting, VPS, Dedicated"
  },
  {
    title: "Domains",
    url: "/domains",
    icon: Globe,
    description: "Domain management"
  },
  {
    title: "Billing",
    url: "/billing",
    icon: CreditCard,
    description: "Invoices & payments"
  },
  {
    title: "Support",
    url: "/support",
    icon: HelpCircle,
    description: "Tickets & help"
  },
]

const secondaryMenuItems = [
  {
    title: "Notifications",
    url: "/notifications",
    icon: Bell,
  },
  {
    title: "Profile Settings",
    url: "/settings",
    icon: Settings,
  },
]

interface AppSidebarProps {
  collapsed?: boolean
}

export function AppSidebar({ collapsed = false }: AppSidebarProps) {
  const [location, navigate] = useLocation()
  const { startLoading } = useLoading()

  const handleNavigationClick = (item: typeof menuItems[0]) => {
    console.log(`Navigating to: ${item.title}`)
    if (location !== item.url) {
      startLoading()
      navigate(item.url)
    }
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>My Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location === item.url
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      onClick={() => handleNavigationClick(item)}
                      data-testid={`link-${item.title.toLowerCase()}`}
                      data-clickable="true"
                      className={cn(
                        isActive && "bg-sidebar-accent text-sidebar-accent-foreground"
                      )}
                      tooltip={item.description}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryMenuItems.map((item) => {
                const isActive = location === item.url
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      onClick={() => handleNavigationClick(item)}
                      data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                      data-clickable="true"
                      className={cn(
                        isActive && "bg-sidebar-accent text-sidebar-accent-foreground"
                      )}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}