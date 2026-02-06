"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { SplitText } from "@/components/split-text"
import { HeroScene } from "@/components/hero-scene"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const sceneOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.8], [0, -80])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 3D scene */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ opacity: sceneOpacity }}
      >
        <HeroScene />
      </motion.div>

      {/* Bottom gradient blend */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1] h-48 bg-gradient-to-t from-background to-transparent" />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-8 px-4 text-center"
        style={{ y: contentY }}
      >
        {/* Tagline reveal */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          Creative Developer & Thought Leader
        </motion.div>

        {/* Main heading */}
        <h1 className="font-serif text-5xl leading-[1.1] tracking-tight text-foreground md:text-7xl lg:text-8xl">
          <SplitText text="Crafting Digital" delay={0.5} />
          <br />
          <span className="text-gold">
            <SplitText text="Experiences" delay={0.9} />
          </span>
        </h1>

        {/* Subtitle with blur-in */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md font-sans text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Where code meets art. Building immersive, high-performance web
          experiences that push boundaries.
        </motion.p>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="mt-12 flex flex-col items-center gap-3 text-muted-foreground transition-colors hover:text-gold"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">
            Scroll to explore
          </span>
          {/* Animated line instead of arrow */}
          <motion.div className="relative h-10 w-px overflow-hidden bg-[rgba(255,255,255,0.1)]">
            <motion.div
              className="absolute left-0 top-0 h-4 w-full bg-gold"
              animate={{ y: ["-100%", "300%"] }}
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                duration: 1.8,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.a>
      </motion.div>
    </section>
  )
}
