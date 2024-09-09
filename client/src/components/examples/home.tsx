import Home from '../../pages/home'
import { ThemeProvider } from '../theme-provider'

export default function HomeExample() {
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="w-full h-screen">
        <Home />
      </div>
    </ThemeProvider>
  )
}