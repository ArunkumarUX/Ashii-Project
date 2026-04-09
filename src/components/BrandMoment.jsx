import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from './ui/TextReveal'

const EASE = [0.16, 1, 0.3, 1]

function fadeUpAnim(inView, delay = 0) {
  return {
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 },
    transition: { duration: 0.78, delay, ease: EASE }
  }
}

export default function BrandMoment() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0 })

  return (
    <section className="brand-moment" aria-labelledby="bm-h2" ref={ref}>
      <div className="brand-moment__img-wrap">
        <img
          src="/assets/story/our-belief.svg"
          alt="Our belief — Ashii brand moment"
          loading="lazy"
        />
      </div>

      <div className="brand-moment__content">
        <motion.span
          className="eyebrow brand-moment__eyebrow"
          initial={{ opacity: 0, y: 32 }}
          {...fadeUpAnim(inView, 0)}
        >
          How Ashii helps
        </motion.span>

        <div className="t-display brand-moment__headline" id="bm-h2">
          <TextReveal delay={0.08}>Financial clarity,</TextReveal>
          <TextReveal delay={0.18}><span className="brand-moment__hl-accent">made simple.</span></TextReveal>
        </div>

        <motion.p
          className="brand-moment__body"
          initial={{ opacity: 0, y: 32 }}
          {...fadeUpAnim(inView, 0.28)}
        >
          Ashii breaks down financial choices so you can see what really matters. Clear comparisons. Transparent insights. Smarter decisions. From understanding the real value behind a credit card reward to comparing everyday banking options, Ashii helps you make better money decisions and navigate personal finance in the UAE with confidence.
        </motion.p>
      </div>
    </section>
  )
}
