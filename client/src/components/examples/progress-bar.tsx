import { useState } from 'react'
import { ProgressBar } from '../progress-bar'
import { Button } from '@/components/ui/button'

export default function ProgressBarExample() {
  const [isLoading, setIsLoading] = useState(false)

  const simulateLoading = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 5000)
  }

  return (
    <div className="p-4">
      <ProgressBar isLoading={isLoading} />
      <h3 className="text-lg font-semibold mb-2">Progress Bar Example</h3>
      <p className="text-muted-foreground mb-4">Click to simulate loading state</p>
      <Button onClick={simulateLoading} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Start Loading'}
      </Button>
    </div>
  )
}