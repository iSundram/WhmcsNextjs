import {
  FileText,
  Home,
  Settings,
  Users,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useLocation } from "wouter"
import { useLoading } from "@/contexts/loading-context"

const menuItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Reports",
    url: "/reports",
    icon: FileText,
  },
  {
    title: "Users",
    url: "/users",
    icon: Users,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
  {
    title: "Help",
    url: "/help",
    icon: HelpCircle,
  },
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
                "flex flex-col items-center justify-center p-2 rounded-lg transition-colors min-w-0 flex-1",
                "hover:bg-accent hover:text-accent-foreground",
                isActive 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground"
              )}
              data-testid={`mobile-nav-${item.title.toLowerCase()}`}
              data-clickable="true"
            >
              <Icon className="h-5 w-5 mb-1" />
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