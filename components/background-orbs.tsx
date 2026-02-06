"use client"

import { motion } from "framer-motion"

const orbs = [
  { size: 350, x: "8%", y: "15%", delay: 0, color: "rgba(212,175,55,0.025)" },
  { size: 300, x: "85%", y: "35%", delay: 3, color: "rgba(212,175,55,0.02)" },
  { size: 200, x: "45%", y: "65%", delay: 6, color: "rgba(212,175,55,0.02)" },
  { size: 280, x: "20%", y: "85%", delay: 9, color: "rgba(212,175,55,0.015)" },
  { size: 220, x: "75%", y: "75%", delay: 12, color: "rgba(212,175,55,0.02)" },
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
            filter: "blur(80px)",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            x: [0, 40, -30, 10, 0],
            y: [0, -50, 30, -20, 0],
            scale: [1, 1.15, 0.9, 1.05, 1],
          }}
          transition={{
            duration: 25,
            delay: orb.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
