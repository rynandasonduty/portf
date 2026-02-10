"use client"

import { useEffect, useRef, useCallback } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
}

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const requestRef = useRef<number>(0)
  // Hapus mouseRef jika tidak krusial, atau gunakan throttling

  const initParticles = useCallback((w: number, h: number) => {
    // PENGURANGAN BEBAN: Kurangi jumlah partikel drastis (dari 60 ke 25-30)
    const count = Math.min(30, Math.floor((w * h) / 35000))
    const particles: Particle[] = []
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2, // Sedikit lebih cepat tapi smooth
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 2 + 1, // Sedikit lebih besar agar tetap terlihat walau jumlah sedikit
        opacity: Math.random() * 0.2 + 0.05,
      })
    }
    return particles
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true }) // Alpha true penting untuk compositing
    if (!ctx) return

    let w = 0
    let h = 0

    const resize = () => {
      w = window.innerWidth
      h = document.documentElement.scrollHeight
      const dpr = window.devicePixelRatio || 1
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.scale(dpr, dpr)
      particlesRef.current = initParticles(w, h)
    }

    resize()

    const draw = () => {
      // Hapus canvas tanpa mereset state yang berat
      ctx.clearRect(0, 0, w, h)
      
      // Update & Draw
      particlesRef.current.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        // Wrap around screen
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})` // Warna Gold
        ctx.fill()
      })
      
      // PENGURANGAN BEBAN: Hapus logika garis (line drawing) yang berat
      // Jika Anda sangat butuh garis, batasi kalkulasinya.
      
      requestRef.current = requestAnimationFrame(draw)
    }

    requestRef.current = requestAnimationFrame(draw)
    window.addEventListener("resize", resize, { passive: true })

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [initParticles])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-60" // Kurangi opacity lewat CSS
      aria-hidden="true"
    />
  )
}