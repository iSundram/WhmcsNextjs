import { useEffect } from "react"
import { useLoading } from "@/contexts/loading-context"

export function GlobalClickHandler() {
  const { startLoading } = useLoading()

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      // Get the clicked element
      const target = event.target as HTMLElement
      
      // Check if it's a clickable element (button, link, etc.)
      const isClickable = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.role === 'button' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('[data-clickable]')

      // Only trigger loading for clickable elements
      if (isClickable) {
        startLoading()
      }
    }

    // Add event listener to document
    document.addEventListener('click', handleClick, true)

    // Cleanup
    return () => {
      document.removeEventListener('click', handleClick, true)
    }
  }, [startLoading])

  return null // This component doesn't render anything
}