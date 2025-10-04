import { Badge } from "@/components/ui/badge"
import { 
  Home, 
  Server, 
  Globe, 
  CreditCard, 
  HelpCircle
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useLocation } from "wouter"
import { useLoading } from "@/contexts/loading-context"

const menuItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
    badge: null
  },
  {
    title: "Services", 
    url: "/services",
    icon: Server,
    badge: null
  },
  {
    title: "Domains",
    url: "/domains", 
    icon: Globe,
    badge: 1 // Expiring soon
  },
  {
    title: "Billing",
    url: "/billing",
    icon: CreditCard,
    badge: 1 // Pending invoice
  },
  {
    title: "Support",
    url: "/support",
    icon: HelpCircle,
    badge: 2 // Open tickets
  }
]

export function MobileBottomNav() {
  const [location, navigate] = useLocation()
  const { startLoading } = useLoading()

  const handleNavigationClick = (item: typeof menuItems[0]) => {
    if (location !== item.url) {
      startLoading()
      navigate(item.url)
    }
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border md:hidden">
      <nav className="flex items-center justify-around px-2 py-2">
        {menuItems.map((item) => {
          const isActive = location === item.url
          const Icon = item.icon
          
          return (
            <button
              key={item.title}
              onClick={() => handleNavigationClick(item)}
              className={cn(
                "relative flex flex-col items-center justify-center p-2 rounded-lg transition-colors min-w-0 flex-1",
                "hover:bg-accent hover:text-accent-foreground",
                isActive 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground"
              )}
              data-testid={`mobile-nav-${item.title.toLowerCase()}`}
              data-clickable="true"
            >
              <div className="relative">
                <Icon className="h-5 w-5 mb-1" />
                {item.badge && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 text-xs"
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
              <span className="text-xs font-medium truncate leading-none">
                {item.title}
              </span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}