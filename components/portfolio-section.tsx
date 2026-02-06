"use client"

import React from "react"
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "Nebula Commerce",
    category: "E-Commerce / WebGL",
    year: "2024",
    color: "#D4AF37",
    description:
      "A next-gen 3D shopping experience with real-time product visualization, immersive transitions, and AI-driven recommendations.",
  },
  {
    title: "Aether Dashboard",
    category: "SaaS / Data Visualization",
    year: "2024",
    color: "#3B82F6",
    description:
      "Enterprise analytics dashboard with live data streaming, custom chart builders, and team collaboration tools.",
  },
  {
    title: "Resonance Festival",
    category: "Culture / Immersive Web",
    year: "2023",
    color: "#D4AF37",
    description:
      "An interactive web experience for a music festival featuring WebGL stages, artist profiles, and real-time schedule updates.",
  },
  {
    title: "Vertex Architecture",
    category: "3D / Portfolio",
    year: "2023",
    color: "#3B82F6",
    description:
      "A portfolio for an architecture firm with interactive 3D walkthroughs, before/after sliders, and cinematic project showcases.",
  },
  {
    title: "Synthwave Records",
    category: "Music / Interactive",
    year: "2022",
    color: "#D4AF37",
    description:
      "A retro-futuristic music label website with audio-reactive visuals, vinyl player UI, and artist collaboration portals.",
  },
]

function ProjectRow({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!rowRef.current) return
    const rect = rowRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - 160)
    mouseY.set(e.clientY - rect.top - 110)
  }

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative border-b border-[rgba(255,255,255,0.08)] py-6 md:py-8"
      data-cursor="pointer"
    >
      {/* Hover preview card with description */}
      <motion.div
        className="pointer-events-none absolute z-10 hidden overflow-hidden rounded-lg md:block"
        style={{ x: springX, y: springY }}
        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.9 }}
        transition={{ duration: 0.2 }}
      >
        <div
          className="flex h-52 w-80 flex-col justify-between rounded-lg border border-[rgba(255,255,255,0.08)] p-5 backdrop-blur-xl"
          style={{ backgroundColor: `${project.color}08` }}
        >
          <div
            className="h-12 w-12 rounded-full opacity-30"
            style={{ backgroundColor: project.color }}
          />
          <div>
            <p className="text-sm leading-relaxed text-foreground/80">
              {project.description}
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-gold">
              <span>View Project</span>
              <ArrowUpRight className="h-3 w-3" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hover glow bar */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          background: isHovered
            ? `linear-gradient(90deg, ${project.color}06 0%, transparent 100%)`
            : "transparent",
        }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative z-20 flex items-center justify-between">
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-8">
          <span className="font-sans text-sm text-muted-foreground md:w-12">
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* Title with hover magnify */}
          <motion.h3
            animate={{ letterSpacing: isHovered ? "0.02em" : "0em" }}
            transition={{ duration: 0.3 }}
            className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-gold md:text-3xl lg:text-4xl"
          >
            {project.title}
          </motion.h3>
          <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-muted-foreground md:block">
            {project.year}
          </span>
          <motion.div
            animate={{ rotate: isHovered ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-gold" />
          </motion.div>
        </div>
      </div>

      {/* Mobile description on hover */}
      <motion.div
        className="overflow-hidden md:hidden"
        initial={false}
        animate={{
          height: isHovered ? "auto" : 0,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
      </motion.div>
    </motion.div>
  )
}

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 0.5])

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative px-4 py-32 md:px-8 lg:px-16"
    >
      {/* Background glow */}
      <motion.div
        className="pointer-events-none absolute right-1/4 top-1/3 h-80 w-80 rounded-full bg-gold/5 blur-[100px]"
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
            Portfolio
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-6 h-px w-16 origin-left bg-gold/40"
          />
          <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Selected <span className="italic text-gold">Work</span>
          </h2>
        </motion.div>

        <div className="border-t border-[rgba(255,255,255,0.08)]">
          {projects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
