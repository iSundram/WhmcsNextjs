import { ThemeProvider } from '../theme-provider'
import { ThemeToggle } from '../theme-toggle'

export default function ThemeProviderExample() {
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="p-4 bg-background text-foreground">
        <h3 className="text-lg font-semibold mb-2">Theme Provider Example</h3>
        <p className="text-muted-foreground mb-4">Click the button to toggle between dark and light themes</p>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  )
}