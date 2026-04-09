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

export default function Vision() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0 })

  return (
    <section className="vision" aria-labelledby="vision-h2" ref={ref}>
      <div className="vision__content">
        <motion.span
          className="eyebrow vision__eyebrow"
          initial={{ opacity: 0, y: 32 }}
          {...fadeUpAnim(inView, 0)}
        >
          Our mission
        </motion.span>

        <div className="vision__quote" id="vision-h2">
          <TextReveal delay={0.08}>Start with knowledge.</TextReveal>
          <TextReveal delay={0.18}><span className="vision__hl-accent">Grow into control.</span></TextReveal>
        </div>

        <motion.p
          className="vision__attr"
          initial={{ opacity: 0, y: 32 }}
          {...fadeUpAnim(inView, 0.28)}
        >
          Today, Ashii is building the UAE's most useful financial education community, helping people understand their money and make more confident financial decisions.
        </motion.p>

        <motion.p
          className="vision__attr"
          initial={{ opacity: 0, y: 32 }}
          {...fadeUpAnim(inView, 0.36)}
        >
          Over time, Ashii will evolve into a complete financial companion that helps you manage your personal finance in the UAE, compare financial products, and receive clear financial advice whenever you need it.
        </motion.p>
      </div>

      <div className="vision__img-wrap">
        <img
          src="/assets/story/our-mission.svg"
          alt="Ashii our mission"
          loading="lazy"
        />
      </div>
    </section>
  )
}
