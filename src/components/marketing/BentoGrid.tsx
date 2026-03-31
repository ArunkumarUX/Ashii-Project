'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface BentoCardProps {
  bg: string
  radius?: number
  children: React.ReactNode
  style?: React.CSSProperties
  delay?: number
  inView: boolean
}

function BentoCard({
  bg,
  radius = 34,
  children,
  style = {},
  delay = 0,
  inView,
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      style={{
        background: bg,
        borderRadius: radius,
        padding: '55px',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </motion.div>
  )
}

function Tag({
  children,
  color = '#333',
  size = 13,
}: {
  children: string
  color?: string
  size?: number
}) {
  return (
    <p
      style={{
        fontFamily: 'var(--font-open-sans), sans-serif',
        fontSize: size,
        fontWeight: 500,
        color,
        margin: '0 0 auto',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}
    >
      {children}
    </p>
  )
}

function CardHeading({
  children,
  color = '#333',
  size = 45,
}: {
  children: React.ReactNode
  color?: string
  size?: number
}) {
  return (
    <h3
      style={{
        fontFamily: 'Nohemi, sans-serif',
        fontSize: size,
        fontWeight: 500,
        color,
        lineHeight: 1.28,
        margin: 0,
      }}
    >
      {children}
    </h3>
  )
}

function CardBody({
  children,
  color = '#0e0d0f',
  opacity = 1,
}: {
  children: string
  color?: string
  opacity?: number
}) {
  return (
    <p
      style={{
        fontFamily: 'var(--font-open-sans), sans-serif',
        fontSize: '17px',
        color,
        lineHeight: 1.6,
        margin: 0,
        opacity,
      }}
    >
      {children}
    </p>
  )
}

export default function BentoGrid() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <section
      ref={ref}
      aria-label="Key features"
      style={{ background: '#fbefe1', padding: '0 55px 55px' }}
    >
      {/* Row 1: C7 | C8+C10 stacked | C9 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '595px 338px 432px',
          gap: '16px',
          marginBottom: '113px',
        }}
      >
        {/* C7 — Personalised */}
        <BentoCard
          bg="#ceb7e1"
          style={{
            height: '648px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
          delay={0}
          inView={inView}
        >
          <Tag>Personalised</Tag>
          {/* Teal accent circle — Figma: 34px from top-right, opacity 0.18 */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '34px',
              right: '34px',
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              background: '#9ef5f5',
              opacity: 0.18,
            }}
          />
          <div style={{ marginTop: 'auto' }}>
            <CardHeading>
              Recommendations
              <br />
              built for you.
            </CardHeading>
            <div style={{ marginTop: '12px' }}>
              <CardBody opacity={0.65}>
                Tailored financial offers matched to your life, spending, and
                goals in the UAE.
              </CardBody>
            </div>
          </div>
        </BentoCard>

        {/* Middle column: C8 stacked above C10 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* C8 — Coming soon / AI Financial Advisor */}
          <BentoCard
            bg="#f9b4b7"
            style={{
              height: '341px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
            delay={0.06}
            inView={inView}
          >
            {/* Cream accent circle — Figma: bleeds -20px top-right, opacity 0.20 */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '110px',
                height: '110px',
                borderRadius: '50%',
                background: '#f2ede3',
                opacity: 0.20,
              }}
            />
            <Tag>Coming soon</Tag>
            <div style={{ marginTop: '8px' }}>
              <CardHeading size={34}>
                AI Financial
                <br />
                Advisor
              </CardHeading>
            </div>
          </BentoCard>

          {/* C10 — Live data / Real-time insights */}
          <BentoCard
            bg="#ffbe98"
            style={{
              height: '289px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
            delay={0.09}
            inView={inView}
          >
            <Tag color="#032e2e" size={10.4}>Live data</Tag>
            <div style={{ marginTop: '8px' }}>
              <CardHeading size={34} color="#032e2e">
                Real-time
                <br />
                insights
              </CardHeading>
            </div>
          </BentoCard>
        </div>

        {/* C9 — Full picture */}
        <BentoCard
          bg="#b4dfd6"
          style={{
            height: '648px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
          delay={0.12}
          inView={inView}
        >
          <Tag color="#333">Full picture</Tag>
          {/* Purple circle — Figma: bottom 55px, right 34px, opacity 0.12 */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '55px',
              right: '34px',
              width: '130px',
              height: '130px',
              borderRadius: '50%',
              background: '#7c4f91',
              opacity: 0.12,
            }}
          />
          <div style={{ marginTop: 'auto' }}>
            <CardHeading color="#032e2e">
              Your complete
              <br />
              financial life.
            </CardHeading>
            <div style={{ marginTop: '12px' }}>
              <CardBody color="#1c201a" opacity={0.65}>
                Credit cards, loans, remittances, savings — one clear view of
                everything.
              </CardBody>
            </div>
          </div>
        </BentoCard>
      </div>

      {/* "Be first." — centered, transparent background */}
      <motion.div
        id="waitlist"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          width: '500px',
          margin: '0 auto',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-open-sans), sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            color: '#333',
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
        >
          Early access
        </p>
        <div
          aria-hidden="true"
          style={{
            width: '34px',
            height: '3px',
            background: '#333',
            borderRadius: '3px',
            margin: '16px auto',
          }}
        />
        {/* "Be" = Fraunces Black coral, "first." = Fraunces Ultralight Italic dark */}
        <p
          style={{
            fontFamily: 'var(--font-fraunces), Fraunces, serif',
            fontSize: 'clamp(72px, 7vw, 110px)',
            lineHeight: 0.92,
            letterSpacing: '-5.483px',
            margin: '0 0 24px',
            fontWeight: 900,
          }}
        >
          <span style={{ color: '#ff6364', fontWeight: 900, fontStyle: 'normal' }}>Be </span>
          <span style={{ color: '#414143', fontWeight: 200, fontStyle: 'italic' }}>first.</span>
        </p>
        <p
          style={{
            fontFamily: 'var(--font-open-sans), sans-serif',
            fontSize: '18px',
            color: '#414143',
            margin: '0 0 8px',
            maxWidth: '400px',
          }}
        >
          Join the waitlist and get early access to Ashii.
        </p>
        <p
          style={{
            fontFamily: 'var(--font-open-sans), sans-serif',
            fontSize: '14px',
            color: '#414143',
            opacity: 0.8,
            margin: '0 0 32px',
          }}
        >
          Smarter financial decisions start with clarity.
        </p>
        <a
          href="mailto:hello@ashii.ae"
          aria-label="Get early access to Ashii"
          style={{
            background: '#414143',
            color: 'rgba(255,255,255,0.9)',
            fontFamily: 'var(--font-inter), Inter, sans-serif',
            fontSize: '15px',
            fontWeight: 500,
            borderRadius: '9999px',
            padding: '21px 34px',
            textDecoration: 'none',
            transition: 'filter 150ms ease-out, box-shadow 150ms ease-out',
            display: 'inline-block',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.filter = 'brightness(1.15)'
            ;(e.currentTarget as HTMLElement).style.boxShadow =
              '0 4px 16px rgba(0,0,0,0.18)'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.filter = 'brightness(1)'
            ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
          }}
        >
          Get Early Access
        </a>
      </motion.div>
    </section>
  )
}
