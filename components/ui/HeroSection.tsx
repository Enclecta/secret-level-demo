"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bgOverlayRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const metaRowRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Kill any existing ScrollTriggers to prevent conflicts
      ScrollTrigger.getAll().forEach((st) => st.kill());

      /* ═══════════════════════════════════════════
         1. ENTRANCE TIMELINE
      ═══════════════════════════════════════════ */
      const enter = gsap.timeline({ delay: 0.2 });

      // BG photo: scale down from slightly zoomed
      enter.fromTo(
        bgRef.current,
        { scale: 1.14, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2.4, ease: "power3.out" },
        0,
      );

      // Orbs fade in softly
      enter.fromTo(
        [orb1Ref.current, orb2Ref.current, orb3Ref.current],
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          duration: 2.6,
          ease: "power2.out",
          stagger: 0.2,
        },
        0.2,
      );

      // Ruler stretches left to right
      enter.fromTo(
        rulerRef.current,
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.2, ease: "power3.inOut" },
        0.55,
      );

      // Eyebrow
      enter.fromTo(
        eyebrowRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
        0.65,
      );

      // Title lines clip from bottom
      enter.fromTo(
        [line1Ref.current, line2Ref.current],
        { y: "118%" },
        { y: "0%", duration: 1.2, ease: "power4.out", stagger: 0.14 },
        0.78,
      );

      // Subtitle
      enter.fromTo(
        subRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, ease: "power3.out" },
        1.2,
      );

      // Actions
      enter.fromTo(
        actionsRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" },
        1.4,
      );

      // Meta row
      enter.fromTo(
        metaRowRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out" },
        1.6,
      );

      // Scroll indicator
      enter.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.7 },
        2.0,
      );

      // Looping scroll line
      gsap.fromTo(
        ".hero-scroll-fill",
        { scaleY: 0, transformOrigin: "top" },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 0.35,
        },
      );

      /* ═══════════════════════════════════════════
         2. SCROLL PARALLAX - WITH REVERSE BEHAVIOR
         Using toggleActions to ensure content returns when scrolling up
      ═══════════════════════════════════════════ */
      const base = {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
        // This ensures animations reverse when scrolling back up
        invalidateOnRefresh: true,
      };

      // BG layer
      gsap.to(bgRef.current, {
        yPercent: -22,
        ease: "none",
        scrollTrigger: base,
      });

      // Vignette overlay
      gsap.to(bgOverlayRef.current, {
        yPercent: -18,
        ease: "none",
        scrollTrigger: base,
      });

      // Warm orb
      gsap.to(orb1Ref.current, {
        yPercent: -38,
        xPercent: -5,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...base, end: "80% top" },
      });

      // Cool orb
      gsap.to(orb2Ref.current, {
        yPercent: -48,
        xPercent: 5,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...base, end: "75% top" },
      });

      // Top orb
      gsap.to(orb3Ref.current, {
        yPercent: -55,
        opacity: 0,
        scale: 1.2,
        ease: "none",
        scrollTrigger: { ...base, end: "60% top" },
      });

      // Eyebrow
      gsap.to(eyebrowRef.current, {
        yPercent: -52,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...base, end: "58% top" },
      });

      // Title block
      gsap.to(titleRef.current, {
        yPercent: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...base, end: "72% top" },
      });

      // Subtitle
      gsap.to(subRef.current, {
        yPercent: -18,
        ease: "none",
        scrollTrigger: { ...base, end: "50% top" },
      });

      gsap.to(actionsRef.current, {
        yPercent: -22,
        ease: "none",
        scrollTrigger: { ...base, end: "42% top" },
      });

      // Meta bar
      gsap.to(metaRowRef.current, {
        yPercent: -80,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...base, end: "36% top" },
      });

      // Ruler
      gsap.to(rulerRef.current, {
        scaleX: 1.06,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...base, end: "40% top" },
      });

      // Scroll indicator
      gsap.to(scrollRef.current, {
        opacity: 0,
        yPercent: -30,
        ease: "none",
        scrollTrigger: { ...base, end: "25% top" },
      });

      /* ═══════════════════════════════════════════
         3. MOUSE PARALLAX
      ═══════════════════════════════════════════ */
      let mouseActive = true;

      const handleMouse = (e: MouseEvent) => {
        if (!mouseActive) return;
        const xN = (e.clientX / window.innerWidth - 0.5) * 2;
        const yN = (e.clientY / window.innerHeight - 0.5) * 2;

        gsap.to(bgRef.current, {
          x: xN * 14,
          y: yN * 8,
          duration: 2.0,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(orb1Ref.current, {
          x: xN * 38,
          y: yN * 24,
          duration: 1.8,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(orb2Ref.current, {
          x: xN * 48,
          y: yN * 30,
          duration: 1.6,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(orb3Ref.current, {
          x: xN * 28,
          y: yN * 18,
          duration: 2.2,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(titleRef.current, {
          x: xN * 8,
          y: yN * 5,
          duration: 2.4,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(subRef.current, {
          x: xN * 12,
          y: yN * 7,
          duration: 2.0,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(actionsRef.current, {
          x: xN * 6,
          y: yN * 4,
          duration: 2.2,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            mouseActive = true;
            window.addEventListener("mousemove", handleMouse);
          } else {
            mouseActive = false;
            window.removeEventListener("mousemove", handleMouse);
            gsap.to(
              [
                bgRef.current,
                orb1Ref.current,
                orb2Ref.current,
                orb3Ref.current,
                titleRef.current,
                subRef.current,
                actionsRef.current,
              ],
              { x: 0, duration: 1.2, ease: "power3.out" },
            );
          }
        },
        { threshold: 0.2 },
      );

      if (sectionRef.current) io.observe(sectionRef.current);

      return () => {
        mouseActive = false;
        window.removeEventListener("mousemove", handleMouse);
        io.disconnect();
        // Clean up ScrollTriggers
        ScrollTrigger.getAll().forEach((st) => st.kill());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100svh] overflow-hidden"
      style={{ marginTop: 0, paddingTop: 0 }}
    >
      {/* ══ LAYER 0 · Background photo ══ */}
      <div
        ref={bgRef}
        className="absolute will-change-transform"
        style={{ inset: "-20% -10%", zIndex: 1 }}
      >
        <Image
          src="https://image.mux.com/B5zafx01GNBGBrB5M2AsFURPyMqkuRgHGCSA36asEIdQ/thumbnail.webp?time=0&width=1920&height=1080&fit_mode=crop"
          alt="Secret Level showreel"
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
      </div>

      {/* ══ LAYER 0.5 · Radial vignette ══ */}
      <div
        ref={bgOverlayRef}
        className="absolute pointer-events-none will-change-transform"
        style={{
          inset: "-20% -10%",
          zIndex: 2,
          background:
            "radial-gradient(ellipse 100% 95% at 50% 42%, transparent 25%, rgba(8,8,8,0.72) 82%, rgba(8,8,8,0.95) 100%)",
        }}
      />

      {/* ══ LAYER 1a · Warm orb ══ */}
      <div
        ref={orb1Ref}
        className="absolute pointer-events-none will-change-transform"
        style={{
          zIndex: 3,
          width: "80vw",
          height: "80vw",
          maxWidth: 900,
          maxHeight: 900,
          top: "8%",
          left: "-18%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(200,169,110,0.14) 0%, rgba(200,140,60,0.06) 40%, transparent 70%)",
          filter: "blur(2px)",
        }}
      />

      {/* ══ LAYER 1b · Cool orb ══ */}
      <div
        ref={orb2Ref}
        className="absolute pointer-events-none will-change-transform"
        style={{
          zIndex: 3,
          width: "65vw",
          height: "65vw",
          maxWidth: 780,
          maxHeight: 780,
          top: "-8%",
          right: "-12%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(140,110,200,0.10) 0%, rgba(100,80,180,0.04) 45%, transparent 70%)",
          filter: "blur(3px)",
        }}
      />

      {/* ══ LAYER 1c · Accent orb ══ */}
      <div
        ref={orb3Ref}
        className="absolute pointer-events-none will-change-transform"
        style={{
          zIndex: 3,
          width: "50vw",
          height: "50vw",
          maxWidth: 640,
          maxHeight: 640,
          top: "-22%",
          left: "24%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(200,169,110,0.075) 0%, transparent 65%)",
          filter: "blur(1px)",
        }}
      />

      {/* ══ LAYER 2 · Hard cinematic gradient ══ */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 4,
          background: `
            linear-gradient(to bottom,
              rgba(8,8,8,0.45) 0%,
              rgba(8,8,8,0.0)  22%,
              rgba(8,8,8,0.0)  46%,
              rgba(8,8,8,0.65) 72%,
              rgba(8,8,8,0.98) 100%
            ),
            linear-gradient(to right,
              rgba(8,8,8,0.52) 0%,
              transparent 52%
            )
          `,
        }}
      />

      {/* ══ LAYER 3 · Scanlines ══ */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 5,
          opacity: 0.022,
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,1) 2px, rgba(0,0,0,1) 4px)",
        }}
      />

      {/* ══ LAYER 4 · Content - higher z-index to stay above navbar ══ */}
      <div
        className="relative w-full h-full flex flex-col justify-end px-8 lg:px-14 pb-16 lg:pb-24"
        style={{ zIndex: 20 }}
      >
        {/* Horizontal ruler */}
        <div
          ref={rulerRef}
          className="mb-6 will-change-transform"
          style={{
            height: "1px",
            background:
              "linear-gradient(to right, rgba(200,169,110,0.55) 0%, rgba(200,169,110,0.1) 60%, transparent 100%)",
            width: "400px",
            maxWidth: "55vw",
            transformOrigin: "left",
          }}
        />

        {/* Eyebrow */}
        <div
          ref={eyebrowRef}
          className="flex items-center gap-3 mb-5 will-change-transform"
          style={{ opacity: 0 }}
        >
          <span className="block w-8 h-px bg-studio-accent" />
          <span className="text-[10px] font-semibold tracking-[0.42em] uppercase text-studio-accent">
            An Entertainment Studio Powered by AI
          </span>
        </div>

        {/* Title block */}
        <div ref={titleRef} className="will-change-transform">
          <h1 className="font-serif text-[clamp(46px,8.5vw,126px)] leading-[0.92] tracking-[-0.025em] text-white max-w-[960px]">
            <span className="block overflow-hidden">
              <span
                ref={line1Ref}
                className="block"
                style={{ transform: "translateY(118%)" }}
              >
                An Entertainment
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={line2Ref}
                className="block"
                style={{ transform: "translateY(118%)" }}
              >
                Studio Powered by{" "}
                <em className="italic text-studio-accent font-serif">AI.</em>
              </span>
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          ref={subRef}
          className="mt-7 max-w-[460px] text-[15px] font-light leading-[1.85] text-white/60 will-change-transform"
          style={{ opacity: 0 }}
        >
          Creating films, series, and brand worlds with Hollywood craftsmanship
          — at the speed of culture.
        </p>

        {/* Actions */}
        <div
          ref={actionsRef}
          className="mt-9 flex items-center gap-6 will-change-transform"
          style={{ opacity: 0 }}
        >
          <Link
            href="/about"
            className="group relative overflow-hidden inline-flex items-center gap-3 bg-white text-black text-[11px] font-bold tracking-[0.18em] uppercase px-8 py-4 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span className="absolute inset-0 bg-studio-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            <span className="relative z-10">Watch Showreel</span>
            <span className="relative z-10">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 2L11 7L3 12V2Z" fill="currentColor" />
              </svg>
            </span>
          </Link>

          <Link
            href="/brand"
            className="group flex items-center gap-3 text-[11px] font-medium tracking-[0.12em] uppercase text-white/60 hover:text-white transition-colors duration-300"
          >
            See All Work
            <span className="flex items-center justify-center w-8 h-8 border border-white/20 rounded-full group-hover:border-white/50 transition-all duration-300 group-hover:translate-x-0.5">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M1.5 8.5L8.5 1.5M8.5 1.5H3M8.5 1.5V7"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>

        {/* Meta row */}
        <div
          ref={metaRowRef}
          className="mt-10 flex items-center gap-8 will-change-transform"
          style={{ opacity: 0 }}
        >
          {[
            { num: "140+", label: "Projects" },
            { num: "22+", label: "Awards" },
            { num: "48M", label: "Views" },
          ].map((m) => (
            <div key={m.label} className="flex items-baseline gap-2">
              <span className="font-serif text-[18px] text-white leading-none">
                {m.num}
              </span>
              <span className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/40">
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ══ Scroll indicator ══ */}
      <div
        ref={scrollRef}
        className="absolute right-10 bottom-20 flex flex-col items-center gap-3 will-change-transform"
        style={{ zIndex: 20, opacity: 0 }}
      >
        <span
          className="text-[9px] font-medium tracking-[0.38em] uppercase text-white/40"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
        <div className="relative w-px h-14 bg-white/20 overflow-hidden">
          <div
            className="hero-scroll-fill absolute inset-x-0 top-0 h-full bg-studio-accent"
            style={{ transform: "scaleY(0)", transformOrigin: "top" }}
          />
        </div>
      </div>
    </section>
  );
}
