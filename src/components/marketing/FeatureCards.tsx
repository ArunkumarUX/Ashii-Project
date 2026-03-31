'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

const STICKY_TOP = 72 // header height

function GetEarlyAccessButton() {
  return (
    <a
      href="#waitlist"
      style={{
        display: 'inline-block',
        background: '#414143',
        color: 'white',
        fontFamily: 'var(--font-inter), Inter, sans-serif',
        fontSize: '15px',
        fontWeight: 500,
        borderRadius: '9999px',
        padding: '21px 34px',
        textDecoration: 'none',
        transition: 'filter 150ms ease-out, box-shadow 150ms ease-out',
      }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.filter = 'brightness(1.1)'
        ;(e.currentTarget as HTMLAnchorElement).style.boxShadow =
          '0 4px 16px rgba(0,0,0,0.18)'
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.filter = 'brightness(1)'
        ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none'
      }}
    >
      Get Early Access
    </a>
  )
}

interface CardPanelProps {
  leftBg: string
  rightBg: string
  leftImageSrc: string
  leftImageAlt: string
  heading: ReactNode
  body: ReactNode
  imageObjectFit?: 'cover' | 'contain'
  imagePosition?: string
  isFirstCard?: boolean
}

function CardPanel({
  leftBg,
  rightBg,
  leftImageSrc,
  leftImageAlt,
  heading,
  body,
  imageObjectFit = 'cover',
  imagePosition = 'center center',
  isFirstCard = false,
}: CardPanelProps) {
  const HeadingTag = isFirstCard ? 'h2' : 'h3'

  return (
    <div
      style={{
        display: 'flex',
        borderRadius: '22px',
        overflow: 'hidden',
        height: '100%',
        width: '100%',
      }}
    >
      {/* Left panel — image */}
      <div
        style={{
          flex: '0 0 50%',
          background: leftBg,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Image
          src={leftImageSrc}
          alt={leftImageAlt}
          fill
          style={{ objectFit: imageObjectFit, objectPosition: imagePosition }}
          sizes="701px"
        />
      </div>

      {/* Right panel — text */}
      <div
        style={{
          flex: '0 0 50%',
          background: rightBg,
          padding: '55px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        <HeadingTag
          style={{
            fontFamily: 'Nohemi, sans-serif',
            fontSize: 'clamp(32px, 3.6vw, 55px)',
            fontWeight: 500,
            color: '#414143',
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          {heading}
        </HeadingTag>
        <p
          style={{
            fontFamily: 'var(--font-open-sans), Open Sans, sans-serif',
            fontSize: '17px',
            fontWeight: 400,
            color: '#414143',
            lineHeight: 1.7,
            margin: 0,
            flex: 1,
          }}
        >
          {body}
        </p>
        <div>
          <GetEarlyAccessButton />
        </div>
      </div>
    </div>
  )
}

export default function FeatureCards() {
  // Section ref for scroll tracking
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Card 2 slides up during first third → second third of scroll
  const card2Y = useTransform(scrollYProgress, [0.25, 0.55], ['100%', '0%'])
  // Card 3 slides up during second third → third third of scroll
  const card3Y = useTransform(scrollYProgress, [0.55, 0.85], ['100%', '0%'])

  return (
    // Section height = 3 "screens" of scrolling so each card gets its own scroll space
    <section
      ref={sectionRef}
      aria-label="Features"
      style={{
        background: '#fbefe1',
        height: '300vh',
        position: 'relative',
      }}
    >
      {/* Sticky viewport — stays fixed while section scrolls */}
      <div
        style={{
          position: 'sticky',
          top: STICKY_TOP,
          height: `calc(100svh - ${STICKY_TOP}px)`,
          padding: '0 55px',
        }}
      >
        {/* Card 1 — always visible underneath */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '0 55px',
            zIndex: 1,
          }}
        >
          <CardPanel
            isFirstCard
            leftBg="#ff6364"
            rightBg="#ffbe98"
            leftImageSrc="/toomany-photo.png"
            leftImageAlt="Person contemplating too many financial options"
            imageObjectFit="contain"
            imagePosition="center bottom"
            heading={
              <>
                Too many options.
                <br />
                Not enough clarity.
              </>
            }
            body={
              <>
                Most people choose financial products based on marketing, not
                what actually fits their life.
                <br />
                <br />
                Whether someone is searching for the best credit card in UAE,
                comparing loan offers, or sending money home, financial
                decisions are often made without clear guidance. Ashii helps
                change that by giving people clearer insight into financial
                products and personal finance choices in the UAE.
              </>
            }
          />
        </div>

        {/* Card 2 — slides up over Card 1 */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '0 55px',
            zIndex: 2,
            y: card2Y,
          }}
        >
          <CardPanel
            leftBg="#62c4c5"
            rightBg="#b4dfd6"
            leftImageSrc="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f71a5a15-5148-4f5e-a660-cb0ece066fb9"
            leftImageAlt="Ashii brand illustration"
            heading={
              <>
                Financial clarity,
                <br />
                made simple..
              </>
            }
            body={
              <>
                Ashii breaks down financial choices so you can see what really
                matters.
                <br />
                <br />
                From understanding the real value behind a credit card reward to
                comparing everyday banking options, Ashii helps people make
                better money decisions and navigate personal finance in the UAE
                with confidence.
              </>
            }
          />
        </motion.div>

        {/* Card 3 — slides up over Card 2 */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '0 55px',
            zIndex: 3,
            y: card3Y,
          }}
        >
          <CardPanel
            leftBg="#e3b48a"
            rightBg="#f9b4b7"
            leftImageSrc="/start-with-knowledge.svg"
            leftImageAlt="Start with knowledge illustration"
            imageObjectFit="contain"
            imagePosition="center center"
            heading={
              <>
                Start with knowledge.
                <br />
                Grow into control.
              </>
            }
            body={
              <>
                Today, Ashii is building the UAE&rsquo;s most useful financial
                education community, helping people understand their money and
                make more confident financial decisions.
                <br />
                <br />
                Over time, Ashii will evolve into a complete financial companion
                that helps you manage your personal finance in the UAE, compare
                financial products, and receive clear financial advice whenever
                you need it.
              </>
            }
          />
        </motion.div>
      </div>
    </section>
  )
}
