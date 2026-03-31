'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      style={{
        backgroundColor: '#ffbe98',
        height: '932px',
        marginTop: '72px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/*
        Heading: x=53, y=277 (page) → top=205px from hero, w=500, h=170
        Character overrides from Figma:
          "Make "       → Nohemi 55px weight=500
          "smarter"     → Nohemi 72px weight=500 (style override index 9)
          "money decisions." → Nohemi 55px weight=500
      */}
      {/* Logo-App illustration: Figma absolute x=53, y=298 (page) → top=226px from hero, w=1402, h=501 */}
      <Image
        src="/logo-app.svg"
        alt=""
        aria-hidden="true"
        width={1402}
        height={501}
        priority
        style={{
          position: 'absolute',
          left: '53px',
          top: '226px',
          width: '1402px',
          height: '501px',
          pointerEvents: 'none',
        }}
      />

      <motion.h1
        id="hero-heading"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          left: '52px',
          top: '205px',
          width: '500px',
          fontFamily: 'Nohemi, sans-serif',
          fontWeight: 500,
          color: '#414143',
          margin: 0,
          padding: 0,
          lineHeight: '55px',
          zIndex: 1,
        }}
      >
        {/* Line 1: "Make smarter" — both use 55px line-height per Figma styleOverrideTable */}
        <span style={{ display: 'block' }}>
          <span style={{ fontSize: '55px' }}>Make </span>
          <span style={{ fontSize: '72px' }}>smarter</span>
        </span>
        {/* Line 2: "money decisions." */}
        <span style={{ display: 'block', fontSize: '55px' }}>
          money decisions.
        </span>
      </motion.h1>

      {/*
        Ask Ashii widget (Group 9):
        x=55, y=867 (page) → top=795px from hero, w=85, h=92
        Figma-rendered image used for pixel-perfect accuracy
      */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          left: '54px',
          top: '795px',
          width: '85px',
          height: '92px',
        }}
        aria-label="Ask Ashii chat widget"
      >
        <Image
          src="/ask-ashii-widget.png"
          alt="Ask Ashii"
          width={85}
          height={92}
          style={{ width: '85px', height: '92px' }}
        />
      </motion.div>

      {/*
        Subtitle: x=937, y=822 (page) → top=750px from hero, w=515, h=94
        Font: Nohemi 21px weight=300
      */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          left: '936px',
          top: '750px',
          width: '515px',
          fontFamily: 'Nohemi, sans-serif',
          fontSize: '21px',
          fontWeight: 400,
          color: '#414143',
          lineHeight: '30px',
          margin: 0,
        }}
      >
        Ashii is your financial companion for life in the UAE. It helps you
        understand your money and choose better financial options
      </motion.p>
    </section>
  )
}
