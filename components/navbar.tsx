"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Activities", href: "#activities" },
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "Curated", href: "#curated" },
]

export function Navbar() {
  const [visible, setVisible] = useState(true)
  const [activeSection, setActiveSection] = useState("")
  const lastScrollYRef = useRef(0)
  const ticking = useRef(false)

  const handleScroll = useCallback(() => {
    if (ticking.current) return
    ticking.current = true
    requestAnimationFrame(() => {
      const currentScrollY = window.scrollY
      if (currentScrollY < 100) {
        setVisible(true)
      } else if (currentScrollY > lastScrollYRef.current + 5) {
        setVisible(false)
      } else if (currentScrollY < lastScrollYRef.current - 5) {
        setVisible(true)
      }
      lastScrollYRef.current = currentScrollY
      ticking.current = false
    })
  }, [])

  useEffect(() => {
    // Intersection observer for active section
    const sections = navLinks.map((l) => document.querySelector(l.href))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px" }
    )
    for (const s of sections) {
      if (s) observer.observe(s)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [handleScroll])

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed top-4 left-0 right-0 z-[100] flex justify-center"
        >
          <nav className="flex items-center gap-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[#0A0A0A]/80 px-2 py-2 backdrop-blur-xl">
            <a
              href="#hero"
              className="mr-2 px-3 py-1.5 font-serif text-sm tracking-tight text-foreground transition-colors hover:text-gold"
            >
              Portfolio
            </a>
            <div className="mr-2 h-4 w-px bg-[rgba(255,255,255,0.08)]" />
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-full px-3 py-1.5 text-xs transition-colors"
              >
                {/* Active indicator pill */}
                {activeSection === link.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-gold/15"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {/* Hover gold glow behind text */}
                <span className="absolute inset-0 rounded-full bg-gold/0 transition-all duration-300 group-hover:bg-gold/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.15)]" />
                <span
                  className={`relative z-10 transition-colors duration-200 group-hover:text-foreground ${
                    activeSection === link.href
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </span>
              </a>
            ))}
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  )
}
