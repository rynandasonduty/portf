import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import './globals.css'
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider'
import { CustomCursor } from '@/components/custom-cursor'
import { Navbar } from '@/components/navbar'
import { BackgroundOrbs } from '@/components/background-orbs'
import { FloatingSocials } from '@/components/floating-socials'
import { ScrollProgress } from '@/components/scroll-progress'
import { BackToTop } from '@/components/back-to-top'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Andiar Rinanda Agastya | Innovative Developer & Thought Leader',
  description:
    'A high-performance personal branding site built with cinematic minimalism. Code meets art.',
}

export const viewport: Viewport = {
  themeColor: '#050505',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScrollProvider>
          <ScrollProgress />
          <BackgroundOrbs />
          <Navbar />
          {children}
          <FloatingSocials />
          <BackToTop />
          <div className="noise-overlay" aria-hidden="true" />
          <CustomCursor />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
