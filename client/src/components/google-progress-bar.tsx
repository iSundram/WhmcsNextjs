import { motion } from "framer-motion"
import { useLoading } from "@/contexts/loading-context"

export function GoogleProgressBar() {
  const { isLoading } = useLoading()

  if (!isLoading) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-transparent">
      {/* Background bar - subtle */}
      <div className="absolute inset-0 bg-blue-100/30" />
      
      {/* Primary moving bar */}
      <motion.div
        className="absolute top-0 h-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, #4285f4 40%, #34a853 70%, #4285f4 100%)",
          width: "25%",
        }}
        initial={{ x: "-100%" }}
        animate={{ x: "500%" }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />
      
      {/* Secondary trailing bar for Google-like effect */}
      <motion.div
        className="absolute top-0 h-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, #ea4335 20%, #fbbc05 50%, #34a853 80%, transparent 100%)",
          width: "15%",
        }}
        initial={{ x: "-50%" }}
        animate={{ x: "600%" }}
        transition={{
          duration: 2.2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
          delay: 0.3,
        }}
      />
      
      {/* Third subtle bar */}
      <motion.div
        className="absolute top-0 h-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, #4285f4 60%, transparent 100%)",
          width: "10%",
        }}
        initial={{ x: "-30%" }}
        animate={{ x: "450%" }}
        transition={{
          duration: 1.8,
          ease: "easeInOut", 
          repeat: Infinity,
          repeatType: "loop",
          delay: 0.6,
        }}
      />
    </div>
  )
}