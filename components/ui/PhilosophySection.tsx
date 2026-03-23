'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { num: 140, suffix: '+', label: 'Projects Delivered' },
  { num: 48, suffix: 'M', label: 'Views Generated' },
  { num: 22, suffix: '+', label: 'Awards Won' },
  { num: 6, suffix: '×', label: 'Faster Than Traditional' },
]

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column text reveal
      gsap.fromTo('.phil-left > *',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.phil-left',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Right column text
      gsap.fromTo('.phil-right > *',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.phil-right',
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Stat counters
      stats.forEach((stat, i) => {
        const numEl = document.querySelector(`[data-stat="${i}"]`)
        if (!numEl) return
        const obj = { val: 0 }

        ScrollTrigger.create({
          trigger: numEl,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: stat.num,
              duration: 1.4,
              ease: 'power2.out',
              delay: i * 0.12,
              onUpdate: () => {
                numEl.textContent = Math.round(obj.val) + stat.suffix
              },
            })
          },
        })
      })

      // Divider line draw
      gsap.fromTo('.phil-divider',
        { scaleX: 0, transformOrigin: 'left' },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.phil-divider',
            start: 'top 85%',
          },
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative px-8 lg:px-12 pt-28 pb-32">
      {/* Top border */}
      <div className="phil-divider h-px bg-white/[0.07] mb-20" style={{ transformOrigin: 'left', transform: 'scaleX(0)' }} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 max-w-[1400px]">
        {/* Left column */}
        <div className="phil-left">
          <div className="flex items-center gap-3 mb-8">
            <span className="block w-8 h-px bg-studio-accent" />
            <span className="text-[10px] font-semibold tracking-[0.4em] uppercase text-studio-accent">
              Our Philosophy
            </span>
          </div>
          <h2 className="font-serif text-[clamp(40px,5vw,68px)] leading-[1] tracking-[-0.025em] text-studio-white">
            The work<br />
            is the <em className="italic text-studio-accent">message.</em>
          </h2>
        </div>

        {/* Right column */}
        <div className="phil-right flex flex-col justify-end">
          <p className="text-[15px] font-light leading-[1.85] text-white/45 mb-5">
            We believe great stories don't need embellishment — they need space. Our process begins with restraint: choosing the single most powerful frame, the one honest line, the image that doesn't need explaining.
          </p>
          <p className="text-[15px] font-light leading-[1.85] text-white/45">
            Built on our proprietary Liquid Engine™ AI platform, we give directors and brands a creative tool unlike anything that came before — one that thinks in narrative, not tokens.
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06]">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-studio-black px-8 py-8 group hover:bg-[#0d0d0d] transition-colors duration-400 relative overflow-hidden"
          >
            <div
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-studio-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[var(--ease-cinematic)]"
              style={{ transformOrigin: 'left' }}
            />
            <div
              data-stat={i}
              className="font-serif text-[42px] lg:text-[52px] leading-none text-studio-white mb-2"
            >
              0{stat.suffix}
            </div>
            <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/30">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
