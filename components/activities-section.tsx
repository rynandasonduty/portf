"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useState, useRef, useCallback, useEffect } from "react"
import {
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Award,
  Users,
  Trophy,
} from "lucide-react"

const activities = [
  {
    title: "Youth Leadership Summit 2024",
    category: "Volunteer",
    description:
      "Led a workshop on digital innovation for 200+ young leaders. Facilitated design thinking sessions that resulted in 12 community project proposals.",
    date: "Mar 2024",
    icon: Users,
  },
  {
    title: "National Hackathon Winner",
    category: "Achievement",
    description:
      "First place in the national-level hackathon. Built an AI-powered solution for accessible education in under 48 hours with a team of four.",
    date: "Jan 2024",
    icon: Trophy,
  },
  {
    title: "Open Source Contributor of the Year",
    category: "Achievement",
    description:
      "Recognized for significant contributions to open source projects, with 500+ commits across 15 repositories in the JavaScript ecosystem.",
    date: "Dec 2023",
    icon: Award,
  },
  {
    title: "Community Tech Education",
    category: "Volunteer",
    description:
      "Taught web development fundamentals to underserved communities. Mentored 50+ students through a 3-month bootcamp program.",
    date: "Sep 2023",
    icon: Users,
  },
  {
    title: "Best Paper Award - IEEE Conference",
    category: "Achievement",
    description:
      "Received the best paper award for research on human-computer interaction and adaptive user interfaces at IEEE ICHCI 2023.",
    date: "Jul 2023",
    icon: Trophy,
  },
  {
    title: "Environmental Tech Volunteer",
    category: "Volunteer",
    description:
      "Developed a waste management tracking application for local government. The system now serves 10,000+ households in the region.",
    date: "Apr 2023",
    icon: Users,
  },
]

const categoryStyles: Record<string, string> = {
  Volunteer: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  Achievement: "border-gold/30 bg-gold/10 text-gold",
}

function ActivityCard({ item }: { item: (typeof activities)[0] }) {
  const [hovered, setHovered] = useState(false)
  const Icon = item.icon

  return (
    <div
      className="w-[85vw] flex-shrink-0 snap-center sm:w-[380px] lg:w-[400px]"
    >
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-card transition-colors duration-300 hover:border-gold/20"
      >
        {/* Image placeholder */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
          <div className="flex h-full w-full items-center justify-center">
            <ImageIcon className="h-10 w-10 text-muted-foreground/20" />
          </div>
          {/* Gradient overlay on hover */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 to-transparent transition-opacity duration-300"
            style={{ opacity: hovered ? 1 : 0 }}
          />
          {/* Category badge */}
          <div className="absolute left-3 top-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.1em] backdrop-blur-md ${categoryStyles[item.category]}`}
            >
              <Icon className="h-3 w-3" />
              {item.category}
            </span>
          </div>
          {/* Date */}
          <div className="absolute bottom-3 right-3">
            <span className="rounded-full bg-[#050505]/60 px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-foreground/70 backdrop-blur-md">
              {item.date}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-sans text-base font-medium leading-snug text-foreground transition-colors group-hover:text-gold">
            {item.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        </div>

        {/* Gold accent line */}
        <div
          className="h-[2px] bg-gold transition-transform duration-500 origin-left"
          style={{ transform: hovered ? "scaleX(1)" : "scaleX(0)" }}
        />
      </motion.div>
    </div>
  )
}

export function ActivitiesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 0.5])

  const updateScrollState = useCallback(() => {
    const el = scrollContainerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)

    // Determine active card based on center position
    const cards = el.querySelectorAll("[data-card]")
    const containerCenter = el.scrollLeft + el.clientWidth / 2
    let closestIdx = 0
    let closestDist = Infinity
    cards.forEach((card, i) => {
      const el2 = card as HTMLElement
      const cardCenter = el2.offsetLeft + el2.offsetWidth / 2
      const dist = Math.abs(containerCenter - cardCenter)
      if (dist < closestDist) {
        closestDist = dist
        closestIdx = i
      }
    })
    setActiveIndex(closestIdx)
  }, [])

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    el.addEventListener("scroll", updateScrollState, { passive: true })
    updateScrollState()
    return () => el.removeEventListener("scroll", updateScrollState)
  }, [updateScrollState])

  const scrollToIndex = (idx: number) => {
    const el = scrollContainerRef.current
    if (!el) return
    const cards = el.querySelectorAll("[data-card]")
    const target = cards[idx] as HTMLElement | undefined
    if (!target) return
    const targetCenter = target.offsetLeft + target.offsetWidth / 2
    const scrollTarget = targetCenter - el.clientWidth / 2
    el.scrollTo({ left: scrollTarget, behavior: "smooth" })
  }

  const scrollPrev = () => scrollToIndex(Math.max(0, activeIndex - 1))
  const scrollNext = () =>
    scrollToIndex(Math.min(activities.length - 1, activeIndex + 1))

  return (
    <section id="activities" ref={sectionRef} className="relative py-32">
      {/* Background glow */}
      <motion.div
        className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-gold/[0.03] blur-[150px]"
        style={{ opacity: glowOpacity }}
      />

      <div className="mx-auto max-w-6xl px-4 md:px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-4"
        >
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Beyond Work
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-6 h-px w-16 origin-left bg-gold/40"
          />
          <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Activities &{" "}
            <span className="italic text-gold">Achievements</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-12 max-w-xl text-base leading-relaxed text-muted-foreground"
        >
          A curated collection of volunteer experiences, competitions, and
          milestones that have shaped my journey beyond the workplace.
        </motion.p>

        {/* Navigation arrows */}
        <div className="mb-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollLeft}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.08)] bg-card text-foreground transition-all hover:border-gold/30 hover:text-gold disabled:opacity-30"
            aria-label="Previous slide"
            data-cursor="pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollRight}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.08)] bg-card text-foreground transition-all hover:border-gold/30 hover:text-gold disabled:opacity-30"
            aria-label="Next slide"
            data-cursor="pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Scroll container - native scroll-snap for buttery smoothness */}
      <div
        ref={scrollContainerRef}
        data-lenis-prevent
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:px-8 lg:px-16"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
          scrollPaddingInline: "1rem",
        }}
      >
        {/* Left spacer */}
        <div
          className="hidden flex-shrink-0 lg:block"
          style={{ width: "max(0px, calc((100vw - 1152px) / 2))" }}
        />
        {activities.map((item) => (
          <div key={item.title} data-card>
            <ActivityCard item={item} />
          </div>
        ))}
        {/* Right spacer */}
        <div
          className="hidden flex-shrink-0 lg:block"
          style={{ width: "max(0px, calc((100vw - 1152px) / 2))" }}
        />
      </div>

      {/* Dot indicators */}
      <div className="mx-auto mt-8 flex max-w-6xl items-center justify-center gap-2 px-4 md:px-8 lg:px-16">
        {activities.map((item, i) => (
          <button
            type="button"
            key={item.title}
            onClick={() => scrollToIndex(i)}
            className="flex h-6 items-center justify-center"
            aria-label={`Go to slide ${i + 1}`}
            data-cursor="pointer"
          >
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: i === activeIndex ? 24 : 6,
                height: 6,
                backgroundColor:
                  i === activeIndex
                    ? "rgba(212,175,55,0.8)"
                    : "rgba(255,255,255,0.2)",
              }}
            />
          </button>
        ))}
      </div>
    </section>
  )
}
