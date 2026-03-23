'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { Project } from '@/lib/types'

gsap.registerPlugin(ScrollTrigger)

interface ReelSectionProps {
  projects: Project[]
}

export function ReelSection({ projects }: ReelSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.reel-panel')
      const dots = gsap.utils.toArray<HTMLElement>('.progress-dot')

      if (!panels.length) return

      /*
       * SECRET LEVEL SCROLL MECHANIC:
       * ─────────────────────────────
       * The container is pinned for (panels.length * 100vh).
       * As the user scrolls, the horizontal track translates left,
       * revealing each fullscreen panel one by one.
       * Each panel's background image has an inverse-direction parallax.
       * Text elements clip-reveal as each panel enters.
       */
      const totalWidth = (panels.length - 1) * 100 // vw units equivalent

      // Master horizontal scroll tween
      const masterTween = gsap.to(trackRef.current, {
        xPercent: -(100 / panels.length) * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,                           // smooth scrubbing — cinematic feel
          end: () => `+=${panels.length * window.innerHeight}`,
          snap: {
            snapTo: 1 / (panels.length - 1),  // snap to each panel
            duration: { min: 0.4, max: 0.8 },
            ease: 'power3.inOut',
          },
          onUpdate: (self) => {
            // Update progress dots
            const activeIdx = Math.round(self.progress * (panels.length - 1))
            dots.forEach((dot, i) => {
              dot.classList.toggle('active', i === activeIdx)
            })
          },
        },
      })

      // Per-panel effects
      panels.forEach((panel, i) => {
        const bgImg = panel.querySelector<HTMLElement>('.panel-bg-img')
        const texts = panel.querySelectorAll<HTMLElement>('.panel-reveal')
        const eyebrow = panel.querySelector<HTMLElement>('.panel-eyebrow')
        const counter = panel.querySelector<HTMLElement>('.panel-counter')

        // Parallax: background moves opposite to scroll direction
        if (bgImg) {
          gsap.fromTo(bgImg,
            { xPercent: i === 0 ? 0 : 12 },
            {
              xPercent: i === panels.length - 1 ? 0 : -12,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: masterTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          )
        }

        // Text reveal as panel enters from right
        if (texts.length) {
          gsap.fromTo(texts,
            { y: 60, opacity: 0 },
            {
              y: 0, opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.1,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: masterTween,
                start: 'left 65%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }

        // Eyebrow clip-in
        if (eyebrow) {
          gsap.fromTo(eyebrow,
            { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: masterTween,
                start: 'left 70%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }

        // Counter number counting up
        if (counter) {
          const numEl = counter.querySelector('.counter-num')
          if (numEl) {
            gsap.fromTo({ val: 0 },
              { val: 0 },
              {
                val: i + 1,
                duration: 0.6,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: masterTween,
                  start: 'left 60%',
                  toggleActions: 'play none none reverse',
                },
                onUpdate: function() {
                  numEl.textContent = String(Math.round(this.targets()[0].val)).padStart(2, '0')
                },
              }
            )
          }
        }
      })

      // Show/hide progress dots based on reel visibility
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => {
          gsap.to('.reel-progress-bar', { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' })
        },
        onLeave: () => {
          gsap.to('.reel-progress-bar', { opacity: 0, x: 20, duration: 0.4 })
        },
        onEnterBack: () => {
          gsap.to('.reel-progress-bar', { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' })
        },
        onLeaveBack: () => {
          gsap.to('.reel-progress-bar', { opacity: 0, x: 20, duration: 0.4 })
        },
      })

    }, containerRef)

    return () => ctx.revert()
  }, [projects])

  return (
    <>
      {/* Progress dots - fixed to right side */}
      <div
        className="reel-progress-bar fixed right-6 lg:right-10 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2.5 opacity-0 translate-x-5"
        style={{ transform: 'translateY(-50%) translateX(20px)' }}
      >
        {projects.map((_, i) => (
          <div
            key={i}
            className="progress-dot w-[3px] bg-white/20 rounded-sm transition-all duration-400 ease-[var(--ease-cinematic)]"
            style={{ height: '4px' }}
            data-index={i}
          />
        ))}
      </div>

      {/* Pinned scroll container */}
      <div
        ref={containerRef}
        className="relative overflow-hidden"
        style={{ height: '100vh' }}   // GSAP ScrollTrigger will manage actual pin height
      >
        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="h-screen flex"
          style={{ width: `${projects.length * 100}vw` }}
        >
          {projects.map((project, i) => (
            <ReelPanel key={project.id} project={project} index={i} total={projects.length} />
          ))}
        </div>
      </div>

      {/* See all work strip */}
      <div className="border-t border-white/[0.06] flex justify-center py-12">
        <Link
          href="/brand"
          className="group flex items-center gap-3 text-[11px] font-medium tracking-[0.15em] uppercase text-white/40 hover:text-white transition-colors duration-300"
        >
          See All Work
          <span className="flex items-center justify-center w-8 h-8 border border-white/10 group-hover:border-white/50 transition-all duration-300 rounded-full group-hover:translate-x-1">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1.5 8.5L8.5 1.5M8.5 1.5H3M8.5 1.5V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </Link>
      </div>
    </>
  )
}

// ── Individual Reel Panel ──────────────────────────────────────────────────────
function ReelPanel({
  project,
  index,
  total,
}: {
  project: Project
  index: number
  total: number
}) {
  const isEven = index % 2 === 0

  return (
    <div
      className="reel-panel relative flex-shrink-0 w-screen h-screen overflow-hidden flex items-end"
      data-index={index}
    >
      {/* Background image with parallax wrapper */}
      <div className="panel-bg-img absolute inset-[-15%_-10%] will-change-transform">
        <Image
          src={project.thumbnailUrl}
          alt={project.title}
          fill
          className="object-cover object-center"
          unoptimized
          priority={index === 0}
        />
      </div>

      {/* Multi-layer gradient overlay */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: isEven
            ? `linear-gradient(to right, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.55) 45%, rgba(8,8,8,0.15) 100%),
               linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 50%)`
            : `linear-gradient(to left, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.55) 45%, rgba(8,8,8,0.15) 100%),
               linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 50%)`,
        }}
      />

      {/* Content */}
      <div className={`relative z-20 w-full px-8 lg:px-14 pb-16 lg:pb-20 flex flex-col ${!isEven ? 'items-end text-right' : ''}`}>

        {/* Eyebrow with clip-reveal */}
        <div className="panel-eyebrow flex items-center gap-3 mb-3" style={{ clipPath: 'inset(0 100% 0 0)' }}>
          <span className={`block w-6 h-px bg-studio-accent ${!isEven ? 'order-2' : ''}`} />
          <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-studio-accent">
            {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
          </span>
        </div>

        {/* Client name */}
        <p className="panel-reveal text-[11px] font-medium tracking-[0.25em] uppercase text-white/40 mb-4">
          {project.client}
        </p>

        {/* Title - line clip reveal */}
        <div className="overflow-hidden">
          <h2 className="panel-reveal font-serif text-[clamp(38px,6vw,88px)] leading-[0.95] tracking-[-0.02em] text-studio-white max-w-[700px]">
            {project.title}
          </h2>
        </div>

        {/* Description */}
        <p className="panel-reveal mt-5 max-w-[400px] text-[14px] font-light leading-[1.8] text-white/40">
          {project.description}
        </p>

        {/* CTAs */}
        <div className={`panel-reveal mt-7 flex items-center gap-5 ${!isEven ? 'justify-end' : ''}`}>
          <Link
            href={`/${project.category}/${project.slug}`}
            data-cursor="video"
            className="group flex items-center gap-3 text-studio-white text-[11px] font-semibold tracking-[0.15em] uppercase hover:text-studio-accent transition-colors duration-300"
          >
            <span className="flex items-center justify-center w-12 h-12 border border-white/20 rounded-full group-hover:border-studio-accent group-hover:bg-studio-accent group-hover:text-studio-black transition-all duration-400 ease-[var(--ease-cinematic)]">
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M3 2L11 7L3 12V2Z" fill="currentColor"/>
              </svg>
            </span>
            Watch Project
          </Link>

          <Link
            href={`/${project.category}`}
            className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/25 hover:text-white/60 transition-colors duration-300 border border-white/10 hover:border-white/25 px-4 py-2"
          >
            See All {project.category.charAt(0).toUpperCase() + project.category.slice(1)} Work
          </Link>
        </div>
      </div>

      {/* Panel counter */}
      <div className="panel-counter absolute top-1/2 -translate-y-1/2 right-8 lg:right-14 z-20 flex flex-col items-center gap-1 opacity-30">
        <span className="counter-num font-serif text-[11px] tracking-wider">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="w-px h-8 bg-white/30" />
        <span className="font-sans text-[10px] tracking-wider text-white/40">
          {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}
