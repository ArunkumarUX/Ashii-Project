import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from './ui/TextReveal'

const EASE = [0.16, 1, 0.3, 1]

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0 })

  return (
    <section className="cta" id="early-access" aria-labelledby="cta-h2" ref={ref}>
      <div className="container">
        <div className="cta__inner">

          <motion.span
            className="eyebrow eyebrow--center cta__eyebrow"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0, ease: EASE }}
          >
            Early access
          </motion.span>

          <TextReveal className="t-display cta__headline" delay={0.1} id="cta-h2">
            Be first.
          </TextReveal>

          <motion.p
            className="cta__body"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0.22, ease: EASE }}
          >
            Join the waitlist and get early access to Ashii. Smarter financial decisions in the UAE start with clarity. Join the community.
          </motion.p>

          <motion.div
            className="cta__buttons"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.72, delay: 0.32, ease: EASE }}
          >
            <a href="#" className="btn btn-purple">Get early access</a>
            <a href="#features" className="btn btn-ghost-purple">See features</a>
          </motion.div>

          <motion.p
            className="cta__note"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0.42, ease: EASE }}
          >
            Don't Guess. Know.
          </motion.p>

        </div>
      </div>
    </section>
  )
}
