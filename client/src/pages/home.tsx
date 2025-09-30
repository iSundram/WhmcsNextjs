import { useState } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserAvatar } from "@/components/user-avatar"
import { DashboardContent } from "@/components/dashboard-content"
import { ProgressBar } from "@/components/progress-bar"

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)

  const handleButtonClick = (action: string) => {
    console.log(`Action triggered: ${action}`)
    setIsLoading(true)
    
    // Simulate loading for 3 seconds
    setTimeout(() => {
      setIsLoading(false)
      console.log(`Action completed: ${action}`)
    }, 3000)
  }

  // Custom sidebar width for dashboard application
  const style = {
    "--sidebar-width": "14rem",       // 224px - reduced from 20rem for less width
    "--sidebar-width-icon": "4rem",   // default icon width
  }

  return (
    <>
      <ProgressBar isLoading={isLoading} />
      <SidebarProvider style={style as React.CSSProperties}>
        <div className="flex h-screen w-full">
          <AppSidebar />
          <div className="flex flex-col flex-1">
            <header 
              className="flex items-center justify-between p-4 border-b bg-background"
              data-testid="header-main"
            >
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <UserAvatar />
              </div>
            </header>
            <main className="flex-1 overflow-auto bg-background">
              <DashboardContent onButtonClick={handleButtonClick} />
            </main>
          </div>
        </div>
      </SidebarProvider>
    </>
  )
}