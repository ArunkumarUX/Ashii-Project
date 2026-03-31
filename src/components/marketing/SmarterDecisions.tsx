'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

const HEADER = 72

export default function SmarterDecisions() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Spring gives circles the overshoot + settle feel
  const sp = useSpring(scrollYProgress, { stiffness: 80, damping: 20, restDelta: 0.001 })

  // ── CIRCLES ── each scales in from 0, stacks on top of the previous ──

  // Circle 1 — outermost, purple-tinted (#ceb7e1)
  const c1Scale   = useTransform(sp, [0, 0.20], [0, 1])
  const c1Opacity = useTransform(sp, [0, 0.10], [0, 1])

  // Circle 2 — middle, coral-pink (#f9b4b7)
  const c2Scale   = useTransform(sp, [0.22, 0.42], [0, 1])
  const c2Opacity = useTransform(sp, [0.22, 0.32], [0, 1])

  // Circle 3 — innermost, warm orange (#ffbe98)
  const c3Scale   = useTransform(sp, [0.46, 0.66], [0, 1])
  const c3Opacity = useTransform(sp, [0.46, 0.56], [0, 1])

  // ── TEXT ── one phrase per circle reveal, each slides up & fades ──

  // "Clear comparisons" — arrives with circle 1
  const t1Y       = useTransform(sp, [0.06, 0.18, 0.28, 0.38], ['60%', '0%', '0%', '-60%'])
  const t1Opacity = useTransform(sp, [0.06, 0.16, 0.28, 0.36], [0,      1,    1,      0   ])

  // "Transparent insights" — arrives with circle 2
  const t2Y       = useTransform(sp, [0.30, 0.40, 0.50, 0.60], ['60%', '0%', '0%', '-60%'])
  const t2Opacity = useTransform(sp, [0.28, 0.38, 0.50, 0.58], [0,      1,    1,      0   ])

  // "Smarter decisions" — arrives with circle 3
  const t3Y       = useTransform(sp, [0.60, 0.74], ['60%', '0%'])
  const t3Opacity = useTransform(sp, [0.58, 0.72], [0,      1   ])

  // Subtitle breathes in after heading settles
  const subOpacity = useTransform(sp, [0.78, 0.92], [0, 1])

  return (
    // 400vh — each concept gets ~130vh of scroll breathing room
    <div
      ref={containerRef}
      aria-labelledby="smarter-heading"
      style={{ height: '400vh', position: 'relative' }}
    >
      {/* Sticky viewport — fixed while 400vh scrolls past */}
      <div
        style={{
          position: 'sticky',
          top: HEADER,
          height: `calc(100vh - ${HEADER}px)`,
          background: '#fbefe1',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >

        {/* ── Circle 1 — outermost ── */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 'min(88vw, 88vh)',
            height: 'min(88vw, 88vh)',
            borderRadius: '50%',
            background: '#ceb7e1',
            scale: c1Scale,
            opacity: c1Opacity,
            zIndex: 1,
          }}
        />

        {/* ── Circle 2 — middle ── */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 'min(62vw, 62vh)',
            height: 'min(62vw, 62vh)',
            borderRadius: '50%',
            background: '#f9b4b7',
            scale: c2Scale,
            opacity: c2Opacity,
            zIndex: 2,
          }}
        />

        {/* ── Circle 3 — innermost ── */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 'min(36vw, 36vh)',
            height: 'min(36vw, 36vh)',
            borderRadius: '50%',
            background: '#ffbe98',
            scale: c3Scale,
            opacity: c3Opacity,
            zIndex: 3,
          }}
        />

        {/* ── Text 1 — Clear comparisons ── */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            zIndex: 10,
            y: t1Y,
            opacity: t1Opacity,
            pointerEvents: 'none',
          }}
        >
          <h2
            id="smarter-heading"
            style={{
              fontFamily: 'Nohemi, sans-serif',
              fontSize: 'clamp(52px, 11vw, 160px)',
              fontWeight: 700,
              color: '#612a7b',
              lineHeight: 0.9,
              letterSpacing: '-0.03em',
              margin: 0,
              textTransform: 'uppercase',
            }}
          >
            Clear
            <br />
            comparisons
          </h2>
        </motion.div>

        {/* ── Text 2 — Transparent insights ── */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            zIndex: 10,
            y: t2Y,
            opacity: t2Opacity,
            pointerEvents: 'none',
          }}
        >
          <p
            style={{
              fontFamily: 'Nohemi, sans-serif',
              fontSize: 'clamp(44px, 10vw, 148px)',
              fontWeight: 700,
              color: '#612a7b',
              lineHeight: 0.9,
              letterSpacing: '-0.03em',
              margin: 0,
              textTransform: 'uppercase',
            }}
          >
            Transparent
            <br />
            insights
          </p>
        </motion.div>

        {/* ── Text 3 — Smarter decisions ── */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            zIndex: 10,
            y: t3Y,
            opacity: t3Opacity,
            pointerEvents: 'none',
          }}
        >
          <p
            style={{
              fontFamily: 'Nohemi, sans-serif',
              fontSize: 'clamp(52px, 12vw, 180px)',
              fontWeight: 700,
              color: '#612a7b',
              lineHeight: 0.87,
              letterSpacing: '-0.04em',
              margin: 0,
              textTransform: 'uppercase',
            }}
          >
            Smarter
            <br />
            decisions
          </p>
          <motion.p
            style={{
              fontFamily: 'var(--font-open-sans), Open Sans, sans-serif',
              fontSize: 'clamp(14px, 1.3vw, 18px)',
              fontWeight: 400,
              color: '#612a7b',
              opacity: subOpacity,
              maxWidth: '380px',
              lineHeight: 1.65,
              marginTop: '28px',
              marginBottom: 0,
            }}
          >
            AI-powered guidance based on your goals, not guesswork.
          </motion.p>
        </motion.div>

      </div>
    </div>
  )
}
