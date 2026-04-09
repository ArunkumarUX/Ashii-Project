import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { TextReveal } from './ui/TextReveal'

const EASE = [0.16, 1, 0.3, 1]

export default function StoryCards() {
  const containerRef = useRef(null)
  const card1Ref     = useRef(null)
  const card2Ref     = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  const card1Y       = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const card1Opacity = useTransform(scrollYProgress, [0.35, 0.85], [1, 0.45])
  const wmY          = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])

  const inView1 = useInView(card1Ref, { once: true, amount: 0 })
  const inView2 = useInView(card2Ref, { once: true, amount: 0 })

  return (
    <div className="story-cards" ref={containerRef} aria-label="About Ashii">

      {/* ── Card 1: What We Do ── */}
      <div className="story-card story-card--1" ref={card1Ref}>
        <motion.div className="sc__watermark" style={{ y: wmY }} aria-hidden="true">
          Ashii
        </motion.div>

        <motion.div className="sc__inner" style={{ y: card1Y, opacity: card1Opacity }}>

          <motion.span
            className="sc__label"
            initial={{ opacity: 0, y: 32 }}
            animate={inView1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0, ease: EASE }}
          >
            What we do
          </motion.span>

          {[
            { num: '01', delay: 0.08, text: <>Ashii is your <strong>financial companion</strong> for life in the UAE — built to make complex financial decisions simple.</> },
            { num: '02', delay: 0.18, text: <>We help you understand your money and choose better financial options with <strong>clear, unbiased advice</strong> built for everyday life in the UAE.</> },
            { num: '03', delay: 0.28, text: <>Whether you're finding the <strong>best credit card in the UAE</strong>, comparing personal loans, or managing your finances better — Ashii gives you the clarity to decide with confidence.</> }
          ].map(({ num, delay, text }) => (
            <motion.div
              key={num}
              className="sp__line"
              initial={{ opacity: 0, y: 24 }}
              animate={inView1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.72, delay, ease: EASE }}
            >
              <span className="sp__num">{num}</span>
              <p className="sp__text">{text}</p>
            </motion.div>
          ))}

        </motion.div>
      </div>

      {/* ── Card 2: Our Promise ── */}
      <div className="story-card story-card--2" ref={card2Ref}>
        <div className="sc__watermark" aria-hidden="true">Know.</div>

        <div className="sc__inner sc__inner--promise">

          <motion.span
            className="sc__label"
            initial={{ opacity: 0, y: 32 }}
            animate={inView2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0, ease: EASE }}
          >
            Our promise
          </motion.span>

          <div className="promise__block">
            <TextReveal className="promise__dont" delay={0.1}>Don't Guess.</TextReveal>

            <motion.div
              className="promise__know-wrap"
              initial={{ opacity: 0, scale: 0.86, y: 28 }}
              animate={inView2 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.86, y: 28 }}
              transition={{ duration: 1.1, delay: 0.28, ease: EASE }}
            >
              <span className="promise__know">Know.</span>
              <motion.span
                className="promise__know-line"
                initial={{ scaleX: 0 }}
                animate={inView2 ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.9, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.div>

            <TextReveal className="promise__move" delay={0.52}>Move forward.</TextReveal>
          </div>

          <motion.p
            className="sc__sub"
            initial={{ opacity: 0, y: 32 }}
            animate={inView2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0.65, ease: EASE }}
          >
            Stop second-guessing your financial choices. Ashii gives you the data, comparisons, and guidance to make the right call — every time.
          </motion.p>

        </div>
      </div>

    </div>
  )
}
