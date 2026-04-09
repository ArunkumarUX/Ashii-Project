import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { TextReveal } from './ui/TextReveal'
import { fadeUp } from '../utils/motion'

const PHRASES = [
  'Your financial companion for life in the UAE.',
  'Understand your money. Choose better financial options.',
  'Clear, unbiased financial advice for everyday life in the UAE.',
  'Exploring the best credit card in UAE? Ashii helps you choose.',
  'Compare loans, manage personal finances — with confidence.',
  'Move from guessing to knowing.'
]

function useTypewriter(phrases) {
  const [text, setText] = useState('')
  const stateRef = useRef({ pi: 0, ci: 0, deleting: false, pause: 0 })
  useEffect(() => {
    let timerId
    function tick() {
      const s = stateRef.current
      if (s.pause > 0) { s.pause--; timerId = setTimeout(tick, 60); return }
      const phrase = phrases[s.pi]
      if (!s.deleting) {
        s.ci++; setText(phrase.slice(0, s.ci))
        if (s.ci === phrase.length) { s.deleting = true; s.pause = 28 }
        timerId = setTimeout(tick, 42)
      } else {
        s.ci--; setText(phrase.slice(0, s.ci))
        if (s.ci === 0) { s.deleting = false; s.pi = (s.pi + 1) % phrases.length; s.pause = 8 }
        timerId = setTimeout(tick, 22)
      }
    }
    timerId = setTimeout(tick, 1200)
    return () => clearTimeout(timerId)
  }, [phrases])
  return text
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-h1">
      {/* Decorative glass orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      <div className="hero__left">
        <h1 className="hero__headline" id="hero-h1">
          <TextReveal className="hero__hl-1" delay={0.05}>Make smarter</TextReveal>
          <TextReveal className="hero__hl-2" delay={0.18}>money decisions.</TextReveal>
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.16,1,0.3,1] }}
        >
          Stop second-guessing your financial choices. Ashii gives you the data, comparisons, and guidance to make the right call — every time.
        </motion.p>

        <motion.div className="hero__cta-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.44, ease: [0.16,1,0.3,1] }}>
          <a href="#early-access" className="hero__btn-primary">Get early access</a>
          <a href="#early-access" className="hero__ghost-link">Join the community <span aria-hidden="true">→</span></a>
        </motion.div>

      </div>

      <div className="hero__right" aria-hidden="true">
        <img className="hero__woman-img" src="/assets/images/Newfinal.svg" alt="" role="presentation" />
      </div>
    </section>
  )
}
