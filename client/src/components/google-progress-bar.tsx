import { motion } from "framer-motion"
import { useLoading } from "@/contexts/loading-context"

export function GoogleProgressBar() {
  const { isLoading } = useLoading()

  if (!isLoading) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-transparent">
      {/* Background bar - subtle */}
      <div className="absolute inset-0 bg-blue-100/20" />
      
      {/* Primary moving bar - Blue only */}
      <motion.div
        className="absolute top-0 h-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, #3b82f6 30%, #1d4ed8 70%, transparent 100%)",
          width: "30%",
        }}
        initial={{ x: "-100%" }}
        animate={{ x: "400%" }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />
      
      {/* Secondary trailing bar - Lighter blue */}
      <motion.div
        className="absolute top-0 h-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, #60a5fa 40%, #3b82f6 80%, transparent 100%)",
          width: "20%",
        }}
        initial={{ x: "-50%" }}
        animate={{ x: "550%" }}
        transition={{
          duration: 2.3,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
          delay: 0.4,
        }}
      />
      
      {/* Third subtle bar - Dark blue */}
      <motion.div
        className="absolute top-0 h-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, #1e40af 50%, #3b82f6 80%, transparent 100%)",
          width: "15%",
        }}
        initial={{ x: "-30%" }}
        animate={{ x: "450%" }}
        transition={{
          duration: 1.8,
          ease: "easeInOut", 
          repeat: Infinity,
          repeatType: "loop",
          delay: 0.7,
        }}
      />
    </div>
  )
}