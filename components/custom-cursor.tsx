"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  
  // Motion Values (Raw) - Posisi mouse asli
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  // Spring Config yang LEBIH CEPAT & RINGAN untuk Ring
  // Mass rendah = lebih ringan. Stiffness tinggi = lebih responsif.
  const ringSpringConfig = { damping: 20, stiffness: 400, mass: 0.1 }
  
  // Ring mengikuti mouse dengan sedikit delay (untuk efek cantik)
  const ringX = useSpring(cursorX, ringSpringConfig)
  const ringY = useSpring(cursorY, ringSpringConfig)

  useEffect(() => {
    // Deteksi jika device adalah touch device (HP/Tablet)
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches

    if (isTouchDevice) return // Jangan jalankan logic cursor di HP

    const moveCursor = (e: MouseEvent) => {
      // Update posisi RAW langsung (instan)
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      // Cek apakah elemen interaktif
      const isInteractive = 
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor='pointer']") || // Support custom data attribute
        window.getComputedStyle(target).cursor === "pointer"

      if (isInteractive) {
        setIsHovering(true)
      }
    }

    const handleMouseOut = () => {
      setIsHovering(false)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener("mousemove", moveCursor, { passive: true })
    document.addEventListener("mouseover", handleMouseOver, { passive: true })
    document.addEventListener("mouseout", handleMouseOut, { passive: true })
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)
    document.documentElement.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      document.removeEventListener("mouseover", handleMouseOver)
      document.removeEventListener("mouseout", handleMouseOut)
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [cursorX, cursorY, isVisible])

  // Jangan render apapun di server atau touch device (opsional, bisa dicek via CSS juga)
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null
  }

  return (
    <>
      <style jsx global>{`
        @media (pointer: fine) {
          body, a, button, [role="button"] {
            cursor: none !important; /* Sembunyikan cursor asli hanya di PC/Laptop */
          }
        }
      `}</style>

      {/* Main Dot - INSTANT (Tanpa Spring) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
        style={{
          x: cursorX, // Langsung binding ke posisi mouse
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="rounded-full bg-gold"
          animate={{
            width: isHovering ? 0 : 8, // Hilang saat hover (opsional, atau tetap ada)
            height: isHovering ? 0 : 8,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ duration: 0.1 }} // Animasi perubahan ukuran sangat cepat
        />
      </motion.div>

      {/* Ring - Mengikuti dengan delay halus */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden md:block"
        style={{
          x: ringX, // Menggunakan spring
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          className="rounded-full border border-gold/60"
          animate={{
            width: isHovering ? 60 : 24,
            height: isHovering ? 60 : 24,
            opacity: isVisible ? 1 : 0,
            backgroundColor: isHovering ? "rgba(212, 175, 55, 0.05)" : "transparent",
            borderColor: isHovering ? "rgba(212, 175, 55, 0.8)" : "rgba(212, 175, 55, 0.3)",
          }}
          transition={{ duration: 0.15, ease: "easeOut" }} // Transisi state cepat
        />
      </motion.div>
    </>
  )
}