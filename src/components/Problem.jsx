import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from './ui/TextReveal'

const EASE = [0.16, 1, 0.3, 1]

export default function Problem() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0 })

  return (
    <section className="problem" id="about" aria-labelledby="problem-h2" ref={ref}>

      {/* Left — cinematic editorial content */}
      <div className="problem__content">

        <motion.span
          className="eyebrow problem__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
        >
          The problem
        </motion.span>

        {/* Title card */}
        <div id="problem-h2">
          <TextReveal className="problem__ed-headline" delay={0.12}>Too many options.</TextReveal>
          <TextReveal className="problem__ed-headline problem__ed-hl--accent" delay={0.26}>Not enough clarity.</TextReveal>
        </div>

        {/* Scene labels */}
        <motion.div
          className="problem__tags"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
        >
          <span>Credit cards</span>
          <span className="problem__tags-dot" aria-hidden="true">·</span>
          <span>Loans</span>
          <span className="problem__tags-dot" aria-hidden="true">·</span>
          <span>Remittances</span>
        </motion.div>

        {/* Narration */}
        <motion.p
          className="problem__body"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, delay: 0.54, ease: EASE }}
        >
          Hundreds of offers. Endless fine print. Most people choose financial
          products based on marketing — not what actually fits their life.
        </motion.p>

        {/* The turn */}
        <motion.p
          className="problem__closing"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, delay: 0.70, ease: EASE }}
        >
          Ashii changes that.
        </motion.p>

      </div>

      {/* Right — cinematic lady */}
      <motion.div
        className="problem__figure"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }}
        transition={{ duration: 1.6, delay: 0.08, ease: EASE }}
      >
        <img src="/assets/images/desperate-woman.png" alt="" />
      </motion.div>

    </section>
  )
}
