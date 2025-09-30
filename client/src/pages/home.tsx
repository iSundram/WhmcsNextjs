import { DashboardContent } from "@/components/dashboard-content"
import { Layout } from "@/components/layout"
import { useLoading } from "@/contexts/loading-context"

export default function Home() {
  const { startLoading } = useLoading()

  const handleButtonClick = (action: string) => {
    console.log(`Action triggered: ${action}`)
    startLoading()
  }

  return (
    <Layout title="Dashboard">
      <DashboardContent onButtonClick={handleButtonClick} />
    </Layout>
  )
}