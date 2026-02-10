"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { SplitText } from "@/components/split-text"
import dynamic from 'next/dynamic'

// Kita gunakan dynamic import sesuai optimasi sebelumnya agar performa tetap terjaga
const HeroScene = dynamic(() => import('@/components/hero-scene').then((mod) => mod.HeroScene), { 
  ssr: false,
  loading: () => <div className="absolute inset-0 z-0 bg-transparent" /> 
})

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
        className="relative z-10 flex flex-col items-center gap-6 px-4 text-center"
        style={{ y: contentY }}
      >
        {/* Main heading - CENTERED */}
        {/* PERBAIKAN: leading-[1.1] diubah jadi leading-[1.3] agar huruf 'g' aman */}
        {/* pb-2 ditambahkan untuk jaga-jaga agar bagian bawah font tidak kena overflow container */}
        <h1 className="font-serif text-5xl leading-[2] tracking-tight text-foreground md:text-7xl lg:text-8xl pb-2">
          <SplitText text="Crafting Digital" delay={0.2} />
          <br />
          <span className="text-gold">
            <SplitText text="Experiences" delay={0.5} />
          </span>
        </h1>

        {/* Subtitle - CENTERED */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md font-sans text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Where code meets art. Building immersive, high-performance web
          experiences that push boundaries.
        </motion.p>
      </motion.div>
    </section>
  )
}