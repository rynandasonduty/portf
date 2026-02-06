"use client"

import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { useState } from "react"
import { ArrowUp } from "lucide-react"

export function BackToTop() {
  const { scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setVisible(latest > 0.15)
  })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <motion.button
      onClick={scrollToTop}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.8,
        pointerEvents: visible ? "auto" : "none",
      }}
      transition={{ duration: 0.2 }}
      className="fixed bottom-6 left-6 z-[90] flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[#0A0A0A]/90 backdrop-blur-xl transition-colors hover:border-gold/30 hover:text-gold"
      aria-label="Back to top"
      data-cursor="pointer"
    >
      <ArrowUp className="h-4 w-4" />
    </motion.button>
  )
}
