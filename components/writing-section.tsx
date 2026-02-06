"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight, ArrowRight } from "lucide-react"

const articles = [
  {
    title: "The Death of Static Design",
    excerpt:
      "Why the future belongs to developers who think in motion, not mockups.",
    date: "Jan 2024",
    readTime: "8 min read",
  },
  {
    title: "Performance Is a Feature",
    excerpt:
      "How I achieved sub-100ms interactions on a WebGL-heavy portfolio site.",
    date: "Nov 2023",
    readTime: "12 min read",
  },
  {
    title: "The Art of Micro-Interactions",
    excerpt:
      "Small moments of delight that separate good interfaces from great ones.",
    date: "Sep 2023",
    readTime: "6 min read",
  },
]

const pullQuote = {
  text: "Design is not just what it looks like. Design is how it works -- and how it feels.",
  author: "Personal Manifesto",
}

function QuoteParallax() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [80, -80])
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0, 1, 1, 0]
  )
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95])

  return (
    <motion.div ref={ref} style={{ y, opacity, scale }} className="py-16 md:py-24">
      <blockquote className="mx-auto max-w-4xl text-center">
        <p className="font-serif text-2xl leading-relaxed tracking-tight text-foreground md:text-4xl lg:text-5xl">
          {'"'}
          {pullQuote.text}
          {'"'}
        </p>
        <cite className="mt-6 block text-xs uppercase tracking-[0.3em] text-muted-foreground not-italic">
          -- {pullQuote.author}
        </cite>
      </blockquote>
    </motion.div>
  )
}

export function WritingSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 0.5])

  return (
    <section
      id="writing"
      ref={sectionRef}
      className="relative px-4 py-32 md:px-8 lg:px-16"
    >
      {/* Background glow */}
      <motion.div
        className="pointer-events-none absolute left-1/3 top-1/4 h-80 w-80 rounded-full bg-gold/5 blur-[100px]"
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
            Writing
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mb-6 h-px w-16 origin-left bg-gold/40"
          />
          <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl lg:text-6xl">
            The <span className="italic text-gold">Brain</span>
          </h2>
        </motion.div>

        <QuoteParallax />

        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="group relative overflow-hidden rounded-lg border border-[rgba(255,255,255,0.08)] bg-card p-6 transition-all hover:border-gold/20 hover:shadow-[0_0_40px_rgba(212,175,55,0.04)]"
              data-cursor="pointer"
            >
              {/* Hover shimmer */}
              <motion.div
                className="absolute inset-0 -z-10 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,55,0.03) 0%, transparent 50%, rgba(212,175,55,0.03) 100%)",
                }}
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {article.date}
                </span>
                <span className="text-xs text-muted-foreground">
                  {article.readTime}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl tracking-tight text-foreground transition-colors group-hover:text-gold">
                {article.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground transition-colors group-hover:text-gold">
                <span>Read</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Explore More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/5 px-8 py-3.5 text-sm tracking-[0.1em] text-gold transition-all hover:bg-gold hover:text-[#050505] hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
            data-cursor="pointer"
          >
            <span>Explore More Writing</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
