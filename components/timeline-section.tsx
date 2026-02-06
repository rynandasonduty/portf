"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { ImageIcon } from "lucide-react"

const timelineData = [
  {
    year: "2024",
    title: "Principal Creative Engineer",
    company: "Studio Luminary",
    description:
      "Leading the creative technology division. Shipped award-winning experiences for global brands.",
    achievements: [
      "Awwwards SOTD x3",
      "Led team of 8 engineers",
      "Revenue +200%",
    ],
  },
  {
    year: "2022",
    title: "Senior Frontend Developer",
    company: "Digital Collective",
    description:
      "Built immersive web experiences using WebGL, Three.js, and advanced CSS animations.",
    achievements: [
      "FWA Winner",
      "60+ fps animations",
      "Core architecture redesign",
    ],
  },
  {
    year: "2020",
    title: "Creative Developer",
    company: "Pixel & Co",
    description:
      "Crafted interactive storytelling platforms and e-commerce experiences with a focus on performance.",
    achievements: ["CSS Design Awards", "200ms load time", "15M+ page views"],
  },
  {
    year: "2018",
    title: "Frontend Developer",
    company: "Startup Labs",
    description:
      "Built and shipped MVPs from zero to one. Learned to move fast without breaking quality.",
    achievements: [
      "3 product launches",
      "React + Next.js stack",
      "Series A achieved",
    ],
  },
  {
    year: "2016",
    title: "Junior Developer",
    company: "Code Academy",
    description:
      "Where the obsession began. Self-taught, hungry, and building every night after hours.",
    achievements: ["First open source contribution", "Built 20+ side projects"],
  },
]

function TimelineNode({
  item,
  index,
}: {
  item: (typeof timelineData)[0]
  index: number
}) {
  const nodeRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const { scrollYProgress } = useScroll({
    target: nodeRef,
    offset: ["start end", "center center"],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1])
  const dotScale = useTransform(scrollYProgress, [0, 1], [0.5, 1])
  const x = useTransform(scrollYProgress, [0, 1], [-20, 0])

  return (
    <motion.div
      ref={nodeRef}
      style={{ opacity, x }}
      className="relative flex gap-8 pb-16 last:pb-0 md:gap-12"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Timeline line & dot */}
      <div className="relative flex flex-col items-center">
        <motion.div
          style={{ scale: dotScale }}
          className="relative z-10 flex h-4 w-4 items-center justify-center"
        >
          <div className="h-3 w-3 rounded-full border border-gold/60 bg-background" />
          <motion.div
            className="absolute h-3 w-3 rounded-full bg-gold"
            animate={{ scale: isHovered ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          />
          {/* Glow pulse on active */}
          <motion.div
            className="absolute h-6 w-6 rounded-full bg-gold/20"
            animate={{
              scale: isHovered ? [1, 1.8, 1] : 0,
              opacity: isHovered ? [0.5, 0, 0.5] : 0,
            }}
            transition={{
              repeat: isHovered ? Number.POSITIVE_INFINITY : 0,
              duration: 2,
            }}
          />
        </motion.div>
        {index < timelineData.length - 1 && (
          <div className="w-px flex-1 bg-[rgba(255,255,255,0.08)]" />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 items-start justify-between gap-6 pb-4">
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <span className="font-serif text-2xl tracking-tight text-gold md:text-3xl">
              {item.year}
            </span>
          </div>

          <h3 className="mt-2 font-sans text-lg text-foreground">
            {item.title}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{item.company}</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>

          {/* Hover achievements */}
          <motion.div
            initial={false}
            animate={{
              height: isHovered ? "auto" : 0,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-lg border border-[rgba(255,255,255,0.08)] bg-card/80 px-4 py-3 backdrop-blur-xl">
              <div className="flex flex-wrap gap-2">
                {item.achievements.map((achievement) => (
                  <span
                    key={achievement}
                    className="rounded-full border border-gold/20 bg-gold/5 px-3 py-1 text-xs text-gold"
                  >
                    {achievement}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Activity photo placeholder - rectangular/landscape */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="hidden flex-shrink-0 md:block"
        >
          <div className="relative h-28 w-44 overflow-hidden rounded-lg border border-[rgba(255,255,255,0.08)] bg-card transition-all duration-300 group">
            <div className="flex h-full w-full items-center justify-center">
              <ImageIcon className="h-8 w-8 text-muted-foreground/20" />
            </div>
            {/* Gold border on hover */}
            <motion.div
              className="absolute inset-0 rounded-lg border-2"
              animate={{
                borderColor: isHovered
                  ? "rgba(212,175,55,0.4)"
                  : "rgba(212,175,55,0)",
              }}
              transition={{ duration: 0.3 }}
            />
            {/* Subtle overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/40 to-transparent opacity-0 transition-opacity duration-300" style={{ opacity: isHovered ? 1 : 0 }} />
          </div>
          <p className="mt-2 text-center text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
            Activity
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function TimelineSection() {
  return (
    <section id="experience" className="relative px-4 py-32 md:px-8 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Experience
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-6 h-px w-16 origin-left bg-gold/40"
          />
          <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl lg:text-6xl">
            The <span className="italic text-gold">Timeline</span>
          </h2>
        </motion.div>

        <div className="ml-4">
          {timelineData.map((item, index) => (
            <TimelineNode key={item.year} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
