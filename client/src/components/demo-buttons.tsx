import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLoading } from "@/contexts/loading-context"

export function DemoButtons() {
  const { startLoading } = useLoading()

  const handleDemoClick = (actionName: string) => {
    console.log(`Demo action: ${actionName}`)
    startLoading()
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Loading Bar Demo</CardTitle>
        <CardDescription>
          Click any button to see the Google-like loading animation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          onClick={() => handleDemoClick('Primary Action')}
          className="w-full"
          data-clickable="true"
        >
          Primary Button
        </Button>
        
        <Button 
          variant="outline"
          onClick={() => handleDemoClick('Secondary Action')}
          className="w-full"
          data-clickable="true"
        >
          Secondary Button
        </Button>
        
        <Button 
          variant="destructive"
          onClick={() => handleDemoClick('Destructive Action')}
          className="w-full"
          data-clickable="true"
        >
          Destructive Button
        </Button>
        
        <div className="text-sm text-muted-foreground text-center mt-4">
          <p>✨ The loading bar appears at the top of the screen</p>
          <p>🎨 Multiple colored gradients for authentic Google feel</p>
          <p>🔄 Continuous looping animation</p>
        </div>
      </CardContent>
    </Card>
  )
}