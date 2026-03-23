'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants = {
  hidden:  { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

export function CtaSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="relative px-8 lg:px-12 py-36 lg:py-48 text-center overflow-hidden"
    >
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 50%, rgba(200,169,110,0.055) 0%, transparent 70%)`,
        }}
      />

      {/* Top border */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-12 right-12 h-px bg-white/[0.07]"
        style={{ transformOrigin: 'left' }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="relative z-10 max-w-[900px] mx-auto"
      >
        {/* Eyebrow */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 mb-10">
          <span className="block w-10 h-px bg-studio-accent" />
          <span className="text-[10px] font-semibold tracking-[0.4em] uppercase text-studio-accent">
            Start a Project
          </span>
          <span className="block w-10 h-px bg-studio-accent" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={itemVariants}
          className="font-serif text-[clamp(52px,8vw,110px)] leading-[0.92] tracking-[-0.03em] text-studio-white mb-10"
        >
          Let&rsquo;s make<br />
          something <em className="italic text-studio-accent">real.</em>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="max-w-[420px] mx-auto text-[15px] font-light leading-[1.85] text-white/40 mb-14"
        >
          We work with a small number of partners each year. If your brief is bold, we want to hear it.
        </motion.p>

        {/* Actions */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-5 flex-wrap">
          <Link
            href="/get-in-touch"
            className="group relative overflow-hidden inline-flex items-center gap-3 bg-studio-white text-studio-black text-[11px] font-bold tracking-[0.18em] uppercase px-10 py-5 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span className="absolute inset-0 bg-studio-accent translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[var(--ease-cinematic)]" />
            <span className="relative z-10">Get In Touch</span>
            <span className="relative z-10">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>

          <Link
            href="/brand"
            className="inline-flex items-center gap-2 border border-white/20 text-white/55 hover:border-white/50 hover:text-white text-[11px] font-medium tracking-[0.15em] uppercase px-10 py-5 transition-all duration-400 ease-[var(--ease-cinematic)] hover:-translate-y-0.5"
          >
            View Our Work
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
