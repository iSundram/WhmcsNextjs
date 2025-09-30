import { useState } from "react"
import { DashboardContent } from "@/components/dashboard-content"
import { ProgressBar } from "@/components/progress-bar"
import { Layout } from "@/components/layout"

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

  return (
    <>
      <ProgressBar isLoading={isLoading} />
      <Layout title="Dashboard">
        <DashboardContent onButtonClick={handleButtonClick} />
      </Layout>
    </>
  )
}