"use client"

import { motion } from "framer-motion"

// Kurangi jumlah orb jika perlu (misal dari 5 jadi 3)
const orbs = [
  { size: 400, x: "10%", y: "20%", delay: 0, color: "rgba(212,175,55,0.03)" }, // Opacity sedikit dinaikkan kompensasi blur
  { size: 300, x: "85%", y: "35%", delay: 3, color: "rgba(212,175,55,0.02)" },
  { size: 250, x: "50%", y: "70%", delay: 6, color: "rgba(212,175,55,0.02)" },
]

export function BackgroundOrbs() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(60px)", // Kurangi dari 80px ke 60px
            transform: "translate(-50%, -50%)",
            willChange: "transform", // OPTIMASI PENTING: Pindahkan ke GPU layer
          }}
          animate={{
            x: [0, 30, -20, 10, 0], // Kurangi jarak gerakan agar repaint area lebih kecil
            y: [0, -30, 20, -10, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 20, // Perlambat durasi agar kalkulasi per frame lebih sedikit
            delay: orb.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear", // Ease linear lebih ringan kalkulasinya dibanding easeInOut
          }}
        />
      ))}
    </div>
  )
}