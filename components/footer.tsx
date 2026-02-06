"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const socialLinks = [
  { label: "Twitter / X", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
]

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  })
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 0.4])
  const headingY = useTransform(scrollYProgress, [0, 0.6], [60, 0])
  const headingOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1])

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-[rgba(255,255,255,0.08)] px-4 py-24 md:px-8 lg:px-16"
    >
      {/* Background glow on scroll */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/5 blur-[80px]"
        style={{ opacity: glowOpacity }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-10 text-center">
          <motion.h2
            style={{ y: headingY, opacity: headingOpacity }}
            className="font-serif text-3xl tracking-tight text-foreground md:text-5xl lg:text-6xl"
          >
            Let{"'"}s create something{" "}
            <span className="italic text-gold">extraordinary</span>
          </motion.h2>

          <motion.a
            href="mailto:hello@example.com"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group rounded-full border border-gold/30 bg-gold/5 px-8 py-3.5 text-sm tracking-[0.1em] text-gold transition-all hover:bg-gold hover:text-[#050505] hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
            data-cursor="pointer"
          >
            Get In Touch
          </motion.a>

          <div className="mt-4 flex items-center gap-6">
            {socialLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -2, color: "#D4AF37" }}
                className="text-xs uppercase tracking-[0.15em] text-muted-foreground transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px w-24 bg-[rgba(255,255,255,0.06)]" />

          <p className="text-xs text-muted-foreground">
            {"\u00A9"} {new Date().getFullYear()}. Designed & built with
            obsessive attention to detail.
          </p>
        </div>
      </div>
    </footer>
  )
}
