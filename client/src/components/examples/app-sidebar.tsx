import { AppSidebar } from '../app-sidebar'
import { SidebarProvider } from '@/components/ui/sidebar'

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  }

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-96 w-full border rounded-md overflow-hidden">
        <AppSidebar />
        <div className="flex-1 p-4 bg-background">
          <h3 className="text-lg font-semibold mb-2">Sidebar Example</h3>
          <p className="text-muted-foreground">The sidebar can be collapsed/expanded using the toggle button</p>
        </div>
      </div>
    </SidebarProvider>
  )
}