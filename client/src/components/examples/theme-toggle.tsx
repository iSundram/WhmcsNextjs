import { ThemeToggle } from '../theme-toggle'
import { ThemeProvider } from '../theme-provider'

export default function ThemeToggleExample() {
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="p-4 bg-background text-foreground">
        <h3 className="text-lg font-semibold mb-2">Theme Toggle Example</h3>
        <p className="text-muted-foreground mb-4">Toggle between dark and light themes</p>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  )
}