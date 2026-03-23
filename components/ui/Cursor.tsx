'use client'

import { useEffect, useRef } from 'react'

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const dot = dotRef.current
    const ringEl = ringRef.current
    if (!dot || !ringEl) return

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const animate = () => {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.1)
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.1)

      dot.style.left = `${pos.current.x}px`
      dot.style.top = `${pos.current.y}px`
      ringEl.style.left = `${ring.current.x}px`
      ringEl.style.top = `${ring.current.y}px`

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    window.addEventListener('mousemove', onMove)

    // Hover effects
    const addHover = () => {
      document.body.classList.add('cursor-hover')
    }
    const removeHover = () => {
      document.body.classList.remove('cursor-hover')
    }
    const addVideo = () => {
      document.body.classList.add('cursor-video')
    }
    const removeVideo = () => {
      document.body.classList.remove('cursor-video')
    }

    document.querySelectorAll('a, button, [data-cursor="hover"]').forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    document.querySelectorAll('[data-cursor="video"]').forEach(el => {
      el.addEventListener('mouseenter', addVideo)
      el.addEventListener('mouseleave', removeVideo)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
