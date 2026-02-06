"use client"

import React from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import {
  Music,
  Play,
  BookOpen,
  Quote,
  Film,
  FileText,
  ExternalLink,
} from "lucide-react"

// --- Spotify Card ---
function SpotifyCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group col-span-1 row-span-2 flex flex-col justify-between rounded-xl border border-[rgba(255,255,255,0.08)] bg-card p-6 transition-all duration-300 hover:border-gold/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.04)]"
    >
      <div>
        <div className="flex items-center gap-2">
          <Music className="h-4 w-4 text-[#1DB954]" />
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Now Playing
          </span>
        </div>

        <div className="mt-6">
          <div className="flex h-32 w-full items-center justify-center rounded-lg bg-secondary/50">
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gold/10">
              <Music className="h-8 w-8 text-gold/40" />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <h4 className="font-sans text-sm text-foreground">Midnight City</h4>
          <p className="text-xs text-muted-foreground">
            M83 -- Hurry Up, We{"'"}re Dreaming
          </p>
        </div>
      </div>

      {/* Equalizer bars */}
      <div className="mt-4 flex items-end gap-1">
        <div className="w-1 animate-eq-1 rounded-full bg-[#1DB954]" />
        <div className="w-1 animate-eq-2 rounded-full bg-[#1DB954]" />
        <div className="w-1 animate-eq-3 rounded-full bg-[#1DB954]" />
        <div className="w-1 animate-eq-4 rounded-full bg-[#1DB954]" />
        <div
          className="w-1 animate-eq-1 rounded-full bg-[#1DB954]"
          style={{ animationDelay: "0.3s" }}
        />
        <div
          className="w-1 animate-eq-2 rounded-full bg-[#1DB954]"
          style={{ animationDelay: "0.5s" }}
        />
      </div>
    </motion.div>
  )
}

// --- YouTube Card ---
function YouTubeCard() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group col-span-1 row-span-1 overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-card transition-all duration-300 hover:border-gold/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.04)] md:col-span-2"
      data-cursor="pointer"
    >
      <div className="relative flex aspect-video w-full items-center justify-center bg-secondary/30">
        <motion.div
          className="absolute inset-0 bg-gold/5"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-foreground/10 backdrop-blur-sm"
        >
          <Play className="h-6 w-6 text-foreground" />
        </motion.div>
      </div>
      <div className="p-4">
        <h4 className="font-sans text-sm text-foreground transition-colors group-hover:text-gold">
          Building a 60fps WebGL Portfolio in 2024
        </h4>
        <p className="mt-1 text-xs text-muted-foreground">
          24K views -- 2 weeks ago
        </p>
      </div>
    </motion.div>
  )
}

// --- Book Card with 3D tilt ---
function BookCard() {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), {
    stiffness: 300,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group col-span-1 row-span-1 rounded-xl border border-[rgba(255,255,255,0.08)] bg-card p-6 transition-all duration-300 hover:border-gold/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.04)]"
    >
      <div className="flex items-center gap-2">
        <BookOpen className="h-4 w-4 text-gold/60" />
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Currently Reading
        </span>
      </div>

      <div
        className="mt-6 flex items-center gap-4"
        style={{ transform: "translateZ(20px)" }}
      >
        <div className="flex h-32 w-24 flex-shrink-0 items-center justify-center rounded bg-gold/10">
          <BookOpen className="h-8 w-8 text-gold/30" />
        </div>
        <div>
          <h4 className="font-serif text-lg tracking-tight text-foreground">
            The Design of Everyday Things
          </h4>
          <p className="mt-1 text-xs text-muted-foreground">Don Norman</p>
          <div className="mt-3 h-1 w-full rounded-full bg-secondary">
            <div className="h-1 w-3/4 rounded-full bg-gold/60" />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">75% complete</p>
        </div>
      </div>
    </motion.div>
  )
}

// --- Quote Card ---
function QuoteCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
      className="col-span-1 row-span-1 flex flex-col justify-center rounded-xl bg-gold p-6"
    >
      <Quote className="mb-4 h-6 w-6 text-[#050505]/40" />
      <p className="font-serif text-lg leading-relaxed tracking-tight text-[#050505]">
        {'"'}Simplicity is the ultimate sophistication.{'"'}
      </p>
      <cite className="mt-4 block text-xs uppercase tracking-[0.2em] text-[#050505]/60 not-italic">
        -- Leonardo da Vinci
      </cite>
    </motion.div>
  )
}

// --- Letterboxd Card (full width) ---
function LetterboxdCard() {
  const films = [
    { title: "Oppenheimer", year: "2023", rating: 4.5 },
    { title: "Poor Things", year: "2023", rating: 4 },
    { title: "Past Lives", year: "2023", rating: 4.5 },
    { title: "The Holdovers", year: "2023", rating: 4 },
    { title: "Killers of the Flower Moon", year: "2023", rating: 4.5 },
    { title: "Anatomy of a Fall", year: "2023", rating: 4 },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      viewport={{ once: true }}
      className="group col-span-1 row-span-1 rounded-xl border border-[rgba(255,255,255,0.08)] bg-card p-6 transition-all duration-300 hover:border-gold/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.04)] md:col-span-3"
    >
      <div className="flex items-center gap-2">
        <Film className="h-4 w-4 text-[#00E054]" />
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Letterboxd
        </span>
        <span className="ml-auto text-xs text-muted-foreground">
          Recent Watches
        </span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-6">
        {films.map((film) => (
          <div
            key={film.title}
            className="group/film flex flex-col items-center gap-2"
          >
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-secondary/50 transition-transform duration-300 group-hover/film:scale-[1.03]">
              <div className="flex h-full flex-col items-center justify-center gap-1">
                <Film className="h-6 w-6 text-muted-foreground/30" />
                <span className="text-[10px] text-muted-foreground/40">
                  Poster
                </span>
              </div>
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#050505]/80 to-transparent p-2 opacity-0 transition-opacity duration-300 group-hover/film:opacity-100">
                <div>
                  <p className="text-xs font-medium text-foreground">
                    {film.title}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {film.year}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <div
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full ${
                    i < Math.floor(film.rating)
                      ? "bg-[#00E054]"
                      : i < film.rating
                        ? "bg-[#00E054]/50"
                        : "bg-secondary"
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[rgba(255,255,255,0.06)] pt-4">
        <span className="text-xs text-muted-foreground">
          {"120 films watched this year"}
        </span>
        <a
          href="#"
          className="flex items-center gap-1 text-xs text-[#00E054] transition-colors hover:text-[#40FF7A]"
          data-cursor="pointer"
        >
          <span>View Profile</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </motion.div>
  )
}

// --- Research & Journal Card (full width) ---
function ResearchCard() {
  const papers = [
    {
      title: "Human-Computer Interaction in the Age of AI",
      journal: "Elsevier - Computers in Human Behavior",
      year: "2024",
      type: "Journal",
      color: "#FF6C00",
    },
    {
      title: "Responsive Design Patterns for Cognitive Load Reduction",
      journal: "Scopus - International Journal of HCI",
      year: "2024",
      type: "Conference",
      color: "#E9711C",
    },
    {
      title: "The Future of Creative Coding in Education",
      journal: "Medium",
      year: "2025",
      type: "Article",
      color: "#ffffff",
    },
    {
      title: "Accessibility-First Design Systems at Scale",
      journal: "Springer - Universal Access in HCI",
      year: "2024",
      type: "Journal",
      color: "#2196F3",
    },
    {
      title: "Machine Learning for Adaptive UI Personalization",
      journal: "IEEE - Transactions on Software Engineering",
      year: "2023",
      type: "Conference",
      color: "#00629B",
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      viewport={{ once: true }}
      className="group col-span-1 row-span-1 rounded-xl border border-[rgba(255,255,255,0.08)] bg-card p-6 transition-all duration-300 hover:border-gold/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.04)] md:col-span-3"
    >
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-gold/60" />
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Research & Recommended Reading
        </span>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {papers.map((paper) => (
          <a
            key={paper.title}
            href="#"
            data-cursor="pointer"
            className="group/paper flex gap-3 rounded-lg border border-[rgba(255,255,255,0.04)] bg-secondary/30 p-3 transition-all duration-300 hover:border-gold/15 hover:bg-secondary/50"
          >
            {/* Icon */}
            <div
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md transition-transform duration-300 group-hover/paper:scale-110"
              style={{ backgroundColor: `${paper.color}15` }}
            >
              <FileText className="h-4 w-4" style={{ color: paper.color }} />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="line-clamp-2 text-xs font-medium text-foreground transition-colors duration-200 group-hover/paper:text-gold">
                {paper.title}
              </h4>
              <div className="mt-1 flex items-center gap-2">
                <span className="truncate text-[10px] text-muted-foreground">
                  {paper.journal}
                </span>
                <span className="flex-shrink-0 rounded-full bg-secondary px-1.5 py-0.5 text-[9px] text-muted-foreground">
                  {paper.type}
                </span>
              </div>
            </div>
            <ExternalLink className="mt-1 h-3 w-3 flex-shrink-0 text-muted-foreground/30 transition-colors group-hover/paper:text-gold/50" />
          </a>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[rgba(255,255,255,0.06)] pt-3">
        <span className="text-[10px] text-muted-foreground">
          Scopus, Elsevier, IEEE, Springer, Medium
        </span>
        <a
          href="#"
          className="flex items-center gap-1 text-xs text-gold/60 transition-colors hover:text-gold"
          data-cursor="pointer"
        >
          <span>See All</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </motion.div>
  )
}

// --- Bento Grid Assembly ---
export function BentoGrid() {
  return (
    <section id="curated" className="relative px-4 py-32 md:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Curated Inputs
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-6 h-px w-16 origin-left bg-gold/40"
          />
          <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl lg:text-6xl">
            What I{"'"}m{" "}
            <span className="italic text-gold">Into</span>
          </h2>
        </motion.div>

        {/* Top row: Spotify + YouTube + Book + Quote in a 3-col grid */}
        <div className="grid auto-rows-min grid-cols-1 gap-4 md:grid-cols-3">
          <SpotifyCard />
          <YouTubeCard />
          <BookCard />
          <QuoteCard />
        </div>

        {/* Full-width Letterboxd */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <LetterboxdCard />
        </div>

        {/* Full-width Research */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <ResearchCard />
        </div>
      </div>
    </section>
  )
}
