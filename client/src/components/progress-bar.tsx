import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface ProgressBarProps {
  isLoading: boolean
}

export function ProgressBar({ isLoading }: ProgressBarProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isLoading) {
      setProgress(0)
      return
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0
        return prev + 2
      })
    }, 50)

    return () => clearInterval(interval)
  }, [isLoading])

  if (!isLoading) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-background/10">
      <motion.div
        className="h-full bg-primary"
        style={{
          width: `${progress}%`,
        }}
        initial={{ width: 0 }}
        animate={{
          width: `${progress}%`,
        }}
        transition={{
          duration: 0.1,
          ease: "linear",
        }}
      />
    </div>
  )
}