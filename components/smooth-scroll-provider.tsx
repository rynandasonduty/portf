"use client"

import React from "react"
import { useEffect, useRef } from "react"
import Lenis from "lenis"

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Stop lenis from interfering with horizontal scroll containers
    const containers = document.querySelectorAll("[data-lenis-prevent]")
    containers.forEach((el) => {
      el.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true })
    })

    return () => {
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
