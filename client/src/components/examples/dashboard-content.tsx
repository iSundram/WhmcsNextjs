import { useState } from 'react'
import { DashboardContent } from '../dashboard-content'

export default function DashboardContentExample() {
  const [lastAction, setLastAction] = useState<string | null>(null)

  const handleButtonClick = (action: string) => {
    setLastAction(action)
  }

  return (
    <div className="w-full">
      <DashboardContent onButtonClick={handleButtonClick} />
      {lastAction && (
        <div className="fixed bottom-4 right-4 p-4 bg-primary text-primary-foreground rounded-md shadow-lg">
          Last action: {lastAction}
        </div>
      )}
    </div>
  )
}