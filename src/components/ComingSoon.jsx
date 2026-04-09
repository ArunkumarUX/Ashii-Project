import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TextReveal } from './ui/TextReveal'

const EASE = [0.16, 1, 0.3, 1]

export default function ComingSoon() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0 })

  return (
    <section className="coming" id="coming-soon" aria-labelledby="coming-h2" ref={ref}>
      <div className="container">

        <header className="coming__header">
          <motion.span
            className="eyebrow coming__eyebrow"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0, ease: EASE }}
          >
            What's next
          </motion.span>

          <div className="t-display coming__headline" id="coming-h2">
            <TextReveal delay={0.08}>The future</TextReveal>
            <TextReveal delay={0.16}>of UAE finance.</TextReveal>
          </div>

          <motion.p
            className="coming__sub"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.78, delay: 0.24, ease: EASE }}
          >
            We're building the UAE's most complete financial platform. Be first.
          </motion.p>
        </header>

        <div className="cb-grid" role="list">
          {[
            {
              cls: 'cb-1', badge: 'dk', id: 'cb1-h',
              title: <><h3 className="cb__title" id="cb1-h">Personalised<br />Recommendations</h3></>,
              body: "Get financial product recommendations built around your income, lifestyle, and goals — not generic lists that apply to everyone.",
              icon: (
                <div className="cb__icon cb__icon--dk" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
              )
            },
            {
              cls: 'cb-2', badge: 'wt', id: 'cb2-h',
              title: <><h3 className="cb__title" id="cb2-h">AI Financial<br />Advisor</h3></>,
              body: "Ask anything about UAE finance and get expert-level answers instantly. No appointments. No jargon. Just clarity.",
              icon: null
            },
            {
              cls: 'cb-3', badge: 'lt', id: 'cb3-h',
              title: <><h3 className="cb__title" id="cb3-h">Credit card &amp; remittance<br />comparisons</h3></>,
              body: "Compare credit cards and remittance options across UAE providers — with clear, unbiased breakdowns of rates, rewards, and real costs.",
              icon: (
                <div className="cb__icon cb__icon--lt" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
              )
            },
            {
              cls: 'cb-4', badge: 'dk', id: 'cb4-h',
              title: <><h3 className="cb__title" id="cb4-h">Real-time Insights</h3></>,
              body: "Stay ahead with live alerts on rate changes, new products, and better deals — the moment they become available in the UAE.",
              icon: null
            }
          ].map((card, i) => (
            <motion.article
              key={card.cls}
              className={`cb ${card.cls}`}
              role="listitem"
              aria-labelledby={card.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.72, delay: 0.1 + i * 0.1, ease: EASE }}
            >
              <div className="cb__bubble cb__bubble--a" aria-hidden="true"></div>
              <div className="cb__bubble cb__bubble--b" aria-hidden="true"></div>
              <span className={`soon-badge soon-badge--${card.badge}`}>
                <span className="soon-dot"></span>Coming soon
              </span>
              {card.title}
              <p className="cb__body">{card.body}</p>
              {card.icon}
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  )
}
