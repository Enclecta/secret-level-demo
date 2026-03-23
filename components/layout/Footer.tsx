'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const footerLinks = {
  Work: [
    { label: 'Brand', href: '/brand' },
    { label: 'Narrative', href: '/narrative' },
    { label: 'Original Series', href: '/narrative' },
    { label: 'All Projects', href: '/brand' },
  ],
  Studio: [
    { label: 'About', href: '/about' },
    { label: 'Liquid Engine™', href: '/liquid-engine' },
    { label: 'Academy', href: '#' },
    { label: 'News', href: '/news' },
  ],
  Contact: [
    { label: 'New Business', href: '/get-in-touch' },
    { label: 'Press', href: '/get-in-touch' },
    { label: 'Careers', href: '/get-in-touch' },
    { label: 'General', href: '/get-in-touch' },
  ],
}

const socials = [
  { label: 'Tw', href: '#' },
  { label: 'In', href: '#' },
  { label: 'Yt', href: '#' },
  { label: 'Ig', href: '#' },
]

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <footer ref={ref} className="bg-[#0d0d0d] border-t border-white/[0.06]">
      <div className="px-8 lg:px-12 pt-20 pb-12">
        {/* Top grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20"
        >
          {/* Brand column */}
          <div>
            <Link href="/" className="block font-sans font-black text-[18px] tracking-[0.22em] uppercase text-studio-white mb-5">
              SECRET<span className="text-studio-accent">LVL</span>
            </Link>
            <p className="text-[13px] font-light leading-[1.75] text-white/30 mb-8 max-w-[260px]">
              An AI-native entertainment studio creating films, series, and brand worlds with Hollywood craftsmanship.
            </p>
            {/* Socials */}
            <div className="flex gap-2.5">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-[10px] font-bold tracking-wider text-white/30 hover:border-studio-accent hover:text-studio-accent transition-all duration-300"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <div className="text-[9px] font-bold tracking-[0.4em] uppercase text-white/20 mb-6">
                {group}
              </div>
              <ul className="flex flex-col gap-3.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] font-light text-white/40 hover:text-studio-white transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-[11px] text-white/20 tracking-wider">
            © 2026 Secret Level Studio. All rights reserved.
          </span>
          <span className="text-[11px] text-white/15 tracking-wider">
            Powered by Liquid Engine™
          </span>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-[11px] text-white/20 hover:text-white/50 tracking-wider transition-colors duration-300"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
