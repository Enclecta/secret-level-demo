'use client'

import type { Metadata } from 'next'
import { DM_Sans, DM_Serif_Display } from 'next/font/google'
import '../styles/globals.css'
import { Cursor } from '@/components/ui/Cursor'
import { FilmGrain } from '@/components/ui/FilmGrain'
import { Navbar } from '@/components/layout/Navbar'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['200', '300', '400', '500', '700', '900'],
  display: 'swap',
})

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  variable: '--font-dm-serif',
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body>
        <FilmGrain />
        <Cursor />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
