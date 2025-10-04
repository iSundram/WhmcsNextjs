import { ReactNode } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { TopNavigation } from "@/components/top-navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import { MobileBottomNav } from "@/components/mobile-bottom-nav"
import { useIsMobile } from "@/hooks/use-mobile"
import { useLocation } from "wouter"
import { useLoading } from "@/contexts/loading-context"

interface LayoutProps {
  children: ReactNode
  title?: string
}

export function Layout({ children, title = "WHMCS Client Portal" }: LayoutProps) {
  const isMobile = useIsMobile()
  const [, navigate] = useLocation()
  const { startLoading } = useLoading()

  const handleMenuAction = (action: string) => {
    console.log(`Menu action: ${action}`)
    startLoading()
    // Handle various menu actions
    switch (action) {
      case 'logout':
        console.log('Logging out...')
        break
      case 'view-profile':
        navigate('/settings')
        break
      case 'billing-settings':
        navigate('/billing')
        break
      default:
        console.log(`Unhandled action: ${action}`)
    }
  }

  // Custom sidebar width for dashboard application
  const style = {
    "--sidebar-width": "12rem",       // 192px - further reduced for less width
    "--sidebar-width-icon": "3rem",   // reduced icon width
  }

  // Mobile layout
  if (isMobile) {
    return (
      <div className="flex flex-col h-screen w-full">
        <header className="shrink-0">
          <TopNavigation onMenuAction={handleMenuAction} />
        </header>
        <main className="flex-1 overflow-auto bg-background pb-20 px-4 sm:px-6 lg:px-8">
          {children}
        </main>
        <MobileBottomNav />
      </div>
    )
  }

  // Desktop layout
  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <header className="shrink-0 flex items-center justify-between p-4 border-b bg-background">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <h1 className="text-lg font-semibold hidden sm:block">{title}</h1>
            </div>
            <div className="flex items-center gap-4">
              <TopNavigation onMenuAction={handleMenuAction} />
              <ThemeToggle />
            </div>
          </header>
          <main className="flex-1 overflow-auto bg-background px-4 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}