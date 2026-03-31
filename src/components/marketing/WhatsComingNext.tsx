'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function WhatsComingNext() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <section
      ref={ref}
      aria-labelledby="coming-next-heading"
      style={{ background: '#fbefe1', padding: '80px 55px 40px' }}
    >
      <motion.h2
        id="coming-next-heading"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          fontFamily: 'Nohemi, sans-serif',
          fontSize: 'clamp(40px, 4.7vw, 67.8px)',
          fontWeight: 500,
          color: '#414143',
          lineHeight: 1.28,
          letterSpacing: '-2.711px',
          margin: 0,
          textAlign: 'center',
        }}
      >
        What&apos;s coming next.
      </motion.h2>
    </section>
  )
}
