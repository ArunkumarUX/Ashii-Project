'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

export default function DontGuessSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <section
      ref={ref}
      aria-labelledby="dont-guess-heading"
      style={{
        background: '#fbefe1',
        paddingTop: '109px',
        paddingBottom: '60px',
      }}
    >
      <div
        style={{
          maxWidth: '1512px',
          margin: '0 auto',
          textAlign: 'center',
          padding: '0 55px',
        }}
      >
        <motion.h2
          id="dont-guess-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            fontFamily: 'Nohemi, sans-serif',
            fontSize: 'clamp(48px, 6vw, 89px)',
            fontWeight: 500,
            color: '#414243',
            letterSpacing: '-2px',
            lineHeight: 1.05,
            marginBottom: '24px',
            marginTop: 0,
          }}
        >
          Don&apos;t Guess. Know.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-open-sans), Open Sans, sans-serif',
            fontSize: '21px',
            color: '#414143',
            maxWidth: '844px',
            margin: '0 auto 60px',
            lineHeight: 1.6,
          }}
        >
          Whether you are exploring the best credit card in UAE, comparing
          loans, or trying to manage your personal finances better, Ashii helps
          you move from guessing to knowing.
        </motion.p>

        {/* App screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
        >
          <Image
            src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f4d0328d-edf0-49a1-85a8-fe1d7af04aa1"
            alt="Ashii app screenshot showing financial dashboard"
            width={1294}
            height={820}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            sizes="(max-width: 1512px) 100vw, 1294px"
          />
        </motion.div>
      </div>
    </section>
  )
}
