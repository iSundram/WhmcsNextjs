import { ReactNode } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserAvatar } from "@/components/user-avatar"
import { MobileBottomNav } from "@/components/mobile-bottom-nav"
import { useIsMobile } from "@/hooks/use-mobile"

interface LayoutProps {
  children: ReactNode
  title?: string
}

export function Layout({ children, title = "DashVault" }: LayoutProps) {
  const isMobile = useIsMobile()

  // Custom sidebar width for dashboard application
  const style = {
    "--sidebar-width": "12rem",       // 192px - further reduced for less width
    "--sidebar-width-icon": "3rem",   // reduced icon width
  }

  // Mobile layout
  if (isMobile) {
    return (
      <div className="flex flex-col h-screen w-full">
        <header 
          className="flex items-center justify-between p-4 border-b bg-background"
          data-testid="header-main"
        >
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold">{title}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div data-clickable="true">
              <ThemeToggle />
            </div>
            <div data-clickable="true">
              <UserAvatar />
            </div>
          </div>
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
          <header 
            className="flex items-center justify-between p-4 border-b bg-background"
            data-testid="header-main"
          >
            <div data-clickable="true">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
            </div>
            <div className="flex items-center gap-4">
              <div data-clickable="true">
                <ThemeToggle />
              </div>
              <div data-clickable="true">
                <UserAvatar />
              </div>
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