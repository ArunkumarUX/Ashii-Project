import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from './ui/TextReveal'

const EASE = [0.16, 1, 0.3, 1]

const STEPS = [
  {
    num: '01',
    title: 'Browse',
    body: "Search the UAE's most complete financial product library — credit cards, personal loans, remittances, and savings accounts. All in one place."
  },
  {
    num: '02',
    title: 'Compare',
    body: "See real numbers side-by-side. Fees, interest rates, rewards, eligibility — no hidden surprises. Our AI surfaces the best match for your profile."
  },
  {
    num: '03',
    title: 'Decide',
    body: "Apply with complete confidence. Know exactly what you're choosing before you commit. Ashii continues to track and alert you as better options appear."
  }
]

function PulseRing({ delay }) {
  return (
    <motion.span
      className="how-pulse-ring"
      animate={{ scale: [1, 3.6], opacity: [0.45, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, delay, ease: 'easeOut' }}
    />
  )
}

function StatBubble({ value, label, sub, cx, cy, entryDelay, floatDelay, inView }) {
  return (
    <motion.div
      className="how-stat"
      style={{ left: `calc(50% + ${cx}px)`, top: `calc(50% + ${cy}px)` }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.6, y: 12 }}
      transition={{ duration: 0.7, delay: entryDelay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, delay: floatDelay, ease: 'easeInOut' }}
        className="how-stat__inner"
      >
        <span className="how-stat__value">{value}</span>
        <span className="how-stat__label">{label}</span>
        {sub && <span className="how-stat__sub">{sub}</span>}
      </motion.div>
    </motion.div>
  )
}

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0 })

  return (
    <section className="how" id="how" aria-labelledby="how-h2" ref={ref}>
      <div className="container">
        <div className="how__grid">

          <div className="how__left">
            <motion.span
              className="eyebrow how__eyebrow"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              transition={{ duration: 0.78, delay: 0, ease: EASE }}
            >
              How it works
            </motion.span>
            <div className="t-display how__headline" id="how-h2">
              <TextReveal delay={0.08}>Clear in</TextReveal>
              <TextReveal delay={0.16}><span className="how__hl-accent">3 steps.</span></TextReveal>
            </div>
          </div>

          <ol className="how__steps">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.num}
                className="step"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.72, delay: 0.1 + i * 0.1, ease: EASE }}
              >
                <span className="step__num" aria-label={`Step ${i + 1}`}>{step.num}</span>
                <div>
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__body">{step.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="how__viz" aria-hidden="true">
            <PulseRing delay={0} />
            <PulseRing delay={1.05} />
            <PulseRing delay={2.1} />

            <motion.div
              className="how-orb"
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="how-orb__text">ashii</span>
              <motion.span
                className="how-orb__dot"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

            <StatBubble value="200+" label="Products" sub="compared instantly" cx={-118} cy={-72} entryDelay={0.2} floatDelay={0} inView={inView} />
            <StatBubble value="5 min" label="Avg. time" sub="to find your best deal" cx={22} cy={-138} entryDelay={0.34} floatDelay={1.1} inView={inView} />
            <StatBubble value="AED 0" label="Hidden fees" sub="always free for you" cx={106} cy={68} entryDelay={0.48} floatDelay={2.2} inView={inView} />
          </div>

        </div>
      </div>
    </section>
  )
}
