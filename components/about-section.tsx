"use client"

import React from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Download, ImageIcon } from "lucide-react"

const stats = [
  { label: "Years Experience", value: 8, suffix: "+" },
  { label: "Projects Shipped", value: 50, suffix: "+" },
  { label: "Awards Won", value: 12, suffix: "" },
  { label: "Happy Clients", value: 30, suffix: "+" },
]

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number
  suffix: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1600
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * value)
      setDisplay(current)
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

function MagneticText({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [transform, setTransform] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setTransform({
      x: (e.clientX - cx) * 0.12,
      y: (e.clientY - cy) * 0.12,
    })
  }

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTransform({ x: 0, y: 0 })}
      animate={transform}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={className}
      style={{ display: "inline-block" }}
    >
      {children}
    </motion.span>
  )
}

function SectionRevealLine() {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="mb-6 h-px w-16 origin-left bg-gold/40"
    />
  )
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.04])
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -30])
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 0.6])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative px-4 py-32 md:px-8 lg:px-16"
    >
      {/* Scroll-triggered background glow */}
      <motion.div
        className="pointer-events-none absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-gold/5 blur-[120px]"
        style={{ opacity: glowOpacity }}
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">
            About
          </span>
          <SectionRevealLine />
          <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl lg:text-6xl">
            <MagneticText>Philosophy &</MagneticText>{" "}
            <MagneticText className="italic text-gold">Approach</MagneticText>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
          {/* Image */}
          <motion.div
            className="relative w-full overflow-hidden rounded-lg lg:w-1/2"
            style={{ scale: imageScale, y: imageY }}
          >
            <div className="aspect-[4/5] w-full rounded-lg border border-[rgba(255,255,255,0.08)] bg-card">
              <div className="flex h-full flex-col items-center justify-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/10">
                  <ImageIcon className="h-10 w-10 text-gold/30" />
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Your Photo Here
                </span>
              </div>
            </div>
            {/* Shimmer border on scroll */}
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-lg border border-gold/0"
              whileInView={{ borderColor: "rgba(212,175,55,0.15)" }}
              transition={{ duration: 1.5, delay: 0.3 }}
              viewport={{ once: true }}
            />
          </motion.div>

          {/* Text */}
          <div className="flex w-full flex-col justify-center lg:w-1/2">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-sans text-lg leading-relaxed text-foreground"
            >
              I believe in the intersection of technology and artistry. Every
              pixel matters, every interaction tells a story, and every detail
              contributes to an experience that resonates.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-6 font-sans text-base leading-relaxed text-muted-foreground"
            >
              My work sits at the crossroads of design engineering, creative
              direction, and performance optimization. I craft digital
              experiences that feel alive -- where code becomes the medium for
              storytelling and brands find their voice through interaction
              design.
            </motion.p>

            {/* Download Resume Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <a
                href="/resume.pdf"
                download
                className="group inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/5 px-6 py-3 text-sm tracking-[0.1em] text-gold transition-all hover:bg-gold hover:text-[#050505] hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
                data-cursor="pointer"
              >
                <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Animated Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-12 grid grid-cols-2 gap-8"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-default"
                >
                  <div className="font-serif text-3xl tracking-tight text-gold md:text-4xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
