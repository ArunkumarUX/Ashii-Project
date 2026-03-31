'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(65, 65, 67, 0.97)' : '#414143',
        height: '72px',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
      }}
    >
      <div className="relative flex items-center justify-center h-full max-w-[1512px] mx-auto">
        {/* Hamburger — x=52 from left */}
        <button
          aria-label="Open navigation menu"
          style={{
            position: 'absolute',
            left: '52px',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
          }}
        >
          <span style={{ display: 'block', width: '24px', height: '2px', background: 'white' }} />
          <span style={{ display: 'block', width: '24px', height: '2px', background: 'white' }} />
          <span style={{ display: 'block', width: '24px', height: '2px', background: 'white' }} />
        </button>

        {/* Logo — centered, 90×32px, w=90 h=32 matches Figma ashisvgtrimmed node */}
        {/* Logo-App.svg has #414143 + #FF6364 fills → invert to white for dark nav */}
        <Image
          src="/logo-app.svg"
          alt="Ashii"
          width={90}
          height={32}
          priority
          style={{
            width: '90px',
            height: '32px',
            objectFit: 'contain',
            filter: 'brightness(0) invert(1)',
          }}
        />

        {/* "Get early access" pill — x=1324, y=17, w=134, h=39 */}
        <a
          href="#waitlist"
          style={{
            position: 'absolute',
            right: '54px',
            color: '#f2ede3',
            fontSize: '13px',
            fontWeight: 500,
            fontFamily: 'var(--font-open-sans), Open Sans, sans-serif',
            border: '1px solid #f2ede3',
            borderRadius: '9999px',
            padding: '10px 21px',
            textDecoration: 'none',
            transition: 'background 150ms ease-out',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.background = 'transparent'
          }}
        >
          Get early access
        </a>
      </div>
    </header>
  )
}
