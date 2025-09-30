import { motion } from "framer-motion"

interface ProgressBarProps {
  isLoading: boolean
}

export function ProgressBar({ isLoading }: ProgressBarProps) {
  if (!isLoading) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-200">
      <motion.div
        className="h-full bg-blue-500"
        initial={{ x: "-100%", width: "30%" }}
        animate={{
          x: ["100%", "-100%"],
        }}
        transition={{
          duration: 1.5,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
        style={{
          background: "linear-gradient(90deg, transparent, #3b82f6, transparent)",
          width: "40%",
        }}
      />
    </div>
  )
}