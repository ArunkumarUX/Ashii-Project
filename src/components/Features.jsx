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

function staggerAnim(inView, delay = 0) {
  return {
    animate: inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.97 },
    transition: { duration: 0.72, delay, ease: EASE }
  }
}

export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0 })

  return (
    <section className="features" id="features" aria-labelledby="features-h2" ref={ref}>
      <div className="container">

        <header className="features__header">
          <motion.span
            className="eyebrow eyebrow--center"
            style={{ color: 'var(--coral)' }}
            initial={{ opacity: 0, y: 32 }}
            {...fadeUpAnim(inView, 0)}
          >
            The platform
          </motion.span>
          <TextReveal className="t-display features__headline" delay={0.1} id="features-h2">
            Built for how<br />UAE residents live.
          </TextReveal>
        </header>

        <div className="bento" role="list">

          <motion.article
            className="bc bc-a"
            role="listitem"
            aria-labelledby="bca-h"
            initial={{ opacity: 0, y: 24 }}
            {...staggerAnim(inView, 0.12)}
          >
            <div className="bc__eyebrow">Smart Comparison</div>
            <h3 className="bc__title" id="bca-h">Compare everything.<br />Miss nothing.</h3>
            <p className="bc__body">200+ financial products across the UAE's top banks — side by side, in seconds.</p>

            <div className="compare-panel" role="table" aria-label="Credit card comparison">
              <div className="cr cr--best" role="row">
                <div className="cr__left">
                  <div className="cr__bank">Emirates NBD</div>
                  <div className="cr__detail">Cashback Platinum</div>
                </div>
                <div className="cr__right">
                  <span className="cr__rate">1.99% p.a.</span>
                  <span className="cr__badge">Best</span>
                </div>
              </div>
              <div className="cr" role="row">
                <div className="cr__left">
                  <div className="cr__bank">ADCB</div>
                  <div className="cr__detail">Touchpoints Infinite</div>
                </div>
                <div className="cr__right">
                  <span className="cr__rate">2.75% p.a.</span>
                </div>
              </div>
              <div className="cr" role="row">
                <div className="cr__left">
                  <div className="cr__bank">FAB</div>
                  <div className="cr__detail">Signature Rewards</div>
                </div>
                <div className="cr__right">
                  <span className="cr__rate">3.25% p.a.</span>
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            className="bc bc-b"
            role="listitem"
            aria-labelledby="bcb-h"
            initial={{ opacity: 0, y: 24 }}
            {...staggerAnim(inView, 0.21)}
          >
            <div className="bc__eyebrow">AI-Powered</div>
            <h3 className="bc__title" id="bcb-h">Ask Ashii.<br />Get answers.</h3>
            <p className="bc__body">Ask anything about UAE finance. Get personalised answers instantly.</p>

            <div className="chat-ui" role="log" aria-label="Ashii AI chat demo">
              <div className="bubble bubble--user">Best credit card for travel miles in UAE?</div>
              <div className="bubble bubble--ai">
                Based on your profile, the <strong>Emirates NBD Skywards Infinite</strong> earns 3 miles per AED 1 spent — saving you <strong>AED 640/year</strong> vs your current card.
              </div>
              <div className="bubble bubble--user">What's the annual fee?</div>
              <div className="bubble bubble--ai">
                AED 1,500/year. But the <strong>welcome bonus alone</strong> covers 2 years of fees.
              </div>
            </div>

            <div className="chat-input-row" aria-label="Type your question">
              <span className="chat-input-row__text">Ask about any financial product…</span>
              <div className="chat-input-row__send" aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M1 5.5H10M10 5.5L6.5 2M10 5.5L6.5 9" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </motion.article>

          <motion.article
            className="bc bc-c"
            role="listitem"
            aria-labelledby="bcc-h"
            initial={{ opacity: 0, y: 24 }}
            {...staggerAnim(inView, 0.30)}
          >
            <div className="bc__eyebrow">Real Savings</div>
            <h3 className="bc__title" id="bcc-h">You're leaving money behind.</h3>
            <div className="stat-big-num">AED 4,080</div>
            <div className="stat-big-label">average annual loss per UAE resident</div>
            <div className="spend-bars" aria-label="Where savings are lost">
              <div className="sbar">
                <span className="sbar__label">Credit Cards</span>
                <div className="sbar__track"><div className="sbar__fill sbar__fill--coral" style={{ width: '78%' }}></div></div>
                <span className="sbar__val">AED 1,840</span>
              </div>
              <div className="sbar">
                <span className="sbar__label">Loans</span>
                <div className="sbar__track"><div className="sbar__fill sbar__fill--teal" style={{ width: '55%' }}></div></div>
                <span className="sbar__val">AED 1,320</span>
              </div>
              <div className="sbar">
                <span className="sbar__label">Remittances</span>
                <div className="sbar__track"><div className="sbar__fill sbar__fill--grape" style={{ width: '38%' }}></div></div>
                <span className="sbar__val">AED 920</span>
              </div>
            </div>
          </motion.article>

          <motion.article
            className="bc bc-d"
            role="listitem"
            aria-labelledby="bcd-h"
            initial={{ opacity: 0, y: 24 }}
            {...staggerAnim(inView, 0.39)}
          >
            <div className="bc__eyebrow">Financial Health</div>
            <h3 className="bc__title" id="bcd-h">68% of UAE<br />residents could<br />save more.</h3>
            <p className="bc__body">With better products. Not better salaries.</p>
            <div className="goal-bars" aria-label="Financial optimisation breakdown">
              <div className="gbar">
                <div className="gbar__header"><span className="gbar__name">Emergency Fund</span><span className="gbar__pct">84%</span></div>
                <div className="gbar__track"><div className="gbar__fill gbar__fill--grape" style={{ width: '84%' }}></div></div>
              </div>
              <div className="gbar">
                <div className="gbar__header"><span className="gbar__name">Remittance Savings</span><span className="gbar__pct">62%</span></div>
                <div className="gbar__track"><div className="gbar__fill gbar__fill--coral" style={{ width: '62%' }}></div></div>
              </div>
              <div className="gbar">
                <div className="gbar__header"><span className="gbar__name">Loan Optimised</span><span className="gbar__pct">41%</span></div>
                <div className="gbar__track"><div className="gbar__fill gbar__fill--ice" style={{ width: '41%' }}></div></div>
              </div>
            </div>
          </motion.article>

        </div>
      </div>
    </section>
  )
}
