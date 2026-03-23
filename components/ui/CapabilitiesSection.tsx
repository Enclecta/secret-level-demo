'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const capabilities = [
  {
    num: '01',
    title: 'Brand Films',
    desc: 'Cinematic commercial content for the world\'s most ambitious brands. From 30-second spots to 10-minute long-form essays.',
    href: '/brand',
  },
  {
    num: '02',
    title: 'Narrative Series',
    desc: 'Original episodic content, short film series, and brand-adjacent storytelling that lives beyond the ad break.',
    href: '/narrative',
  },
  {
    num: '03',
    title: 'Liquid Engine™',
    desc: 'Our proprietary AI film platform. Generate, iterate, and perfect visual narratives at a fraction of traditional production cost.',
    href: '/liquid-engine',
  },
  {
    num: '04',
    title: 'Visual Effects',
    desc: 'AI-assisted VFX pipelines that compress months of post-production into days without compromising quality.',
    href: '/brand',
  },
  {
    num: '05',
    title: 'Creative Direction',
    desc: 'Strategic creative leadership for campaigns, product launches, and brand transformations that require an auteur\'s eye.',
    href: '/brand',
  },
  {
    num: '06',
    title: 'Academy',
    desc: 'Training programs and workshops teaching the next generation of AI-native filmmakers and creative directors.',
    href: '#',
  },
]

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header line draw
      gsap.fromTo('.caps-divider',
        { scaleX: 0, transformOrigin: 'left' },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.caps-divider',
            start: 'top 85%',
          },
        }
      )

      // Header text
      gsap.fromTo('.caps-header-content > *',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.caps-header-content',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Cards stagger in
      gsap.fromTo('.cap-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: {
            each: 0.08,
            from: 'start',
          },
          scrollTrigger: {
            trigger: '.caps-grid',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="px-8 lg:px-12 pb-32">
      {/* Divider */}
      <div
        className="caps-divider h-px bg-white/[0.07] mb-16"
        style={{ transform: 'scaleX(0)', transformOrigin: 'left' }}
      />

      {/* Header */}
      <div className="caps-header-content flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-8 h-px bg-studio-accent" />
            <span className="text-[10px] font-semibold tracking-[0.4em] uppercase text-studio-accent">
              What We Do
            </span>
          </div>
          <h2 className="font-serif text-[clamp(36px,4.5vw,60px)] leading-[1] tracking-[-0.025em] text-studio-white">
            Our Capabilities
          </h2>
        </div>
        <Link
          href="/brand"
          className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] uppercase text-white/35 hover:text-white transition-colors duration-300 border-b border-white/10 hover:border-white/40 pb-1 self-start lg:self-auto"
        >
          View All Services
          <svg
            className="group-hover:translate-x-1 transition-transform duration-300"
            width="12" height="12" viewBox="0 0 12 12" fill="none"
          >
            <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>

      {/* Grid */}
      <div className="caps-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
        {capabilities.map((cap) => (
          <Link
            key={cap.num}
            href={cap.href}
            className="cap-card group bg-studio-black hover:bg-[#0d0d0d] px-8 py-10 flex flex-col relative overflow-hidden transition-colors duration-400"
          >
            {/* Bottom accent line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-studio-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[var(--ease-cinematic)]"
              style={{ transformOrigin: 'left' }}
            />

            {/* Number + arrow row */}
            <div className="flex items-center justify-between mb-8">
              <span className="text-[10px] font-bold tracking-[0.3em] text-white/20">
                {cap.num}
              </span>
              <span
                className="flex items-center justify-center w-7 h-7 border border-white/10 opacity-0 group-hover:opacity-100 group-hover:border-studio-accent transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
              >
                <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                  <path d="M1.5 8.5L8.5 1.5M8.5 1.5H3M8.5 1.5V7" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-[22px] lg:text-[26px] text-studio-white mb-4 leading-tight group-hover:text-studio-accent transition-colors duration-300">
              {cap.title}
            </h3>

            {/* Description */}
            <p className="text-[13px] font-light leading-[1.75] text-white/35 mt-auto">
              {cap.desc}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
