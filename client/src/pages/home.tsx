import { WHMCSClientDashboard } from "@/components/whmcs-client-dashboard"
import { Layout } from "@/components/layout"
import { useLoading } from "@/contexts/loading-context"

export default function Home() {
  const { startLoading } = useLoading()

  const handleButtonClick = (action: string) => {
    console.log(`WHMCS Client Action triggered: ${action}`)
    startLoading()
    
    // Simulate API call based on action for client operations
    switch (action) {
      case "renew-domain":
        console.log("Opening domain renewal...")
        break
      case "pay-invoice":
        console.log("Processing payment...")
        break
      case "upgrade-service":
        console.log("Opening service upgrade options...")
        break
      case "open-ticket":
      case "create-ticket":
        console.log("Opening support ticket form...")
        break
      case "manage-domains":
        console.log("Opening domain management...")
        break
      case "view-billing":
        console.log("Opening billing history...")
        break
      case "refresh-data":
        console.log("Refreshing client data...")
        break
      case "view-all-services":
        console.log("Opening services list...")
        break
      case "manage-dns":
        console.log("Opening DNS management...")
        break
      case "security-settings":
        console.log("Opening security settings...")
        break
      case "download-invoice":
        console.log("Downloading invoice...")
        break
      default:
        console.log("Performing client action:", action)
    }
  }

  return (
    <Layout title="My Dashboard">
      <WHMCSClientDashboard onButtonClick={handleButtonClick} />
    </Layout>
  )
}