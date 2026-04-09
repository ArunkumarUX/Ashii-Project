import React, { useRef, useEffect, useCallback } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'

// ── Easing & math helpers ────────────────────────────────────────────────────
function ease(t) { return -(Math.cos(Math.PI * t) - 1) / 2 }
function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)) }
function mix(a, b, t)     { return a + (b - a) * t }
function ph(p, s, e)      { return clamp((p - s) / (e - s), 0, 1) }

// ── Pill/expanded dimensions ─────────────────────────────────────────────────
const P   = { w: 320, h: 58,  r: 100 }  // pill
const E   = { w: 540, h: 400, r: 28  }  // expanded
const GAP = 18

// ── Phase ranges ────────────────────────────────────────────────────────────
// p=0.00–0.10  Ashii pill shrinks + fades
// p=0.08–0.14  Feature pills fade in
// p=0.14–0.40  Card 0 expands → dwells
// p=0.40–0.56  Card 0 collapses / Card 1 expands (simultaneous handoff)
// p=0.56–0.68  Card 1 dwells
// p=0.68–0.82  Card 1 collapses / Card 2 expands
// p=0.82–0.92  Card 2 dwells
// p=0.92–1.00  Card 2 collapses
const PH = [
  { ex: [0.13, 0.26], co: [0.42, 0.56] },
  { ex: [0.42, 0.56], co: [0.68, 0.82] },
  { ex: [0.68, 0.82], co: [0.91, 1.00] }
]

// ── Per-card expansion value: 0→1→0 ─────────────────────────────────────────
function ev(i, p) {
  const exT = ease(ph(p, PH[i].ex[0], PH[i].ex[1]))
  const coT = ease(ph(p, PH[i].co[0], PH[i].co[1]))
  return Math.max(0, exT - coT)
}
function ch(i, p) { return mix(P.h, E.h, ev(i, p)) }
function cw(i, p) { return mix(P.w, E.w, ev(i, p)) }
function cr(i, p) { return mix(P.r, E.r, ev(i, p)) }

// ── Y positions derived from current heights ─────────────────────────────────
function computeYs(p) {
  const h   = [ch(0, p), ch(1, p), ch(2, p)]
  const evs = [ev(0, p), ev(1, p), ev(2, p)]

  const pos = [0, 0, 0]
  pos[1] = pos[0] + h[0] / 2 + GAP + h[1] / 2
  pos[2] = pos[1] + h[1] / 2 + GAP + h[2] / 2

  const totalEv = evs[0] + evs[1] + evs[2]
  let wCenter   = pos[1]
  if (totalEv > 0.001) {
    wCenter = (pos[0] * evs[0] + pos[1] * evs[1] + pos[2] * evs[2]) / totalEv
  }
  const center = mix(pos[1], wCenter, clamp(totalEv, 0, 1))
  return [pos[0] - center, pos[1] - center, pos[2] - center]
}

// ── Card data ────────────────────────────────────────────────────────────────
const CARDS = [
  {
    id: 'pexCard0',
    pillText: 'Personalised Recommendations',
    num: '01 / 03',
    badge: 'For You',
    title: 'Personalised\nRecommendations',
    desc: 'Ashii learns your income, goals, and lifestyle to surface only what truly fits — no noise, no generic lists.',
    statVal: '100%',
    statLbl: 'Tailored for you',
    icon: <svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 1 1 0 10A5 5 0 0 1 12 2z" /><path d="M4 20c0-2.67 2.67-4 8-4s8 1.33 8 4" /></svg>
  },
  {
    id: 'pexCard1',
    pillText: 'Smart Comparisons',
    num: '02 / 03',
    badge: '200+ Products',
    title: 'Smart\nComparisons',
    desc: '200+ credit cards, loans, and savings accounts ranked side-by-side. See the best option in seconds — no jargon.',
    statVal: '200+',
    statLbl: 'Products ranked',
    icon: <svg viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>
  },
  {
    id: 'pexCard2',
    pillText: 'Real-time Financial Insights',
    num: '03 / 03',
    badge: 'AI-Powered',
    title: 'Real-time Financial\nInsights',
    desc: 'Live rates, AI analysis, and up-to-the-minute offers. Make confident decisions powered by data — not guesswork.',
    statVal: 'Live',
    statLbl: 'Always current',
    icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
  }
]

// ── Ashii logo SVG ────────────────────────────────────────────────────────────
function AshiiLogo() {
  return (
    <svg className="pex-ashii-logo" height="28" viewBox="0 0 799 284" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M174.108 97.5368C195.593 117.879 210.133 142.255 211.888 172.298C211.998 179.129 211.988 185.949 211.929 192.78C211.923 195.26 211.918 197.74 211.912 200.295C211.893 206.829 211.858 213.362 211.813 219.895C211.772 226.586 211.754 233.277 211.734 239.968C211.691 253.052 211.622 266.136 211.54 279.22C195.781 279.22 180.023 279.22 163.786 279.22C163.786 275.299 163.786 271.378 163.786 267.339C162.127 268.151 160.468 268.962 158.758 269.798C131.208 282.926 103.775 288.852 73.6264 279.297C44.6085 268.132 26.0883 252.405 10.5767 225.755C-1.06574 198.602 -4.11319 168.54 6.59726 140.606C7.32825 138.697 8.05925 136.788 8.81241 134.82C21.0927 106.988 42.9467 89.9417 70.6796 78.5995C105.443 65.3562 146.295 73.5733 174.108 97.5368Z" fill="white"/>
      <path d="M454.965 0C470.794 0 486.623 0 502.932 0C503.592 27.6628 504.251 55.3255 504.931 83.8264C511.527 81.1921 518.122 78.5579 524.917 75.8431C541.731 72.4848 558.576 72.15 574.885 77.8392C577.621 78.7231 577.621 78.7231 580.416 79.6242C604.369 88.3132 622.004 104.721 632.843 127.736C641.881 148.538 641.13 170.634 641.033 192.929C641.033 195.47 641.027 198.012 641.022 200.63C641.016 207.317 640.995 214.003 640.973 220.69C640.957 227.541 640.946 234.392 640.935 241.243C640.914 254.635 640.881 268.026 640.838 281.418C625.009 281.418 609.181 281.418 592.871 281.418C592.849 277.693 592.833 273.967 592.812 270.129C592.741 257.773 592.633 245.418 592.503 233.062C592.422 225.576 592.357 218.091 592.33 210.605C592.298 203.37 592.228 196.137 592.136 188.903C592.103 186.153 592.087 183.403 592.087 180.653C592.066 162.891 591.406 149.583 579.389 135.673C578.27 134.782 577.156 133.893 576.01 132.975C574.896 132.054 573.788 131.133 572.642 130.184C561.198 122.723 550.18 122.579 536.909 123.744C522.855 127.487 514.275 137.078 506.784 149.155C504.368 155.057 504.369 159.94 504.294 166.314C504.254 168.871 504.214 171.428 504.173 174.062C504.15 176.843 504.126 179.624 504.103 182.404C504.066 185.257 504.027 188.109 503.986 190.961C503.884 198.456 503.804 205.95 503.73 213.444C503.65 221.097 503.548 228.75 503.447 236.402C503.254 251.407 503.087 266.413 502.932 281.418C487.103 281.418 471.274 281.418 454.965 281.418C454.965 188.55 454.965 95.6821 454.965 0Z" fill="white"/>
      <path d="M134.744 127.657C149.871 135.979 159.413 149.424 164.841 165.658C166.52 184.041 165.124 197.669 154.905 213.201C153.798 214.999 152.691 216.797 151.551 218.649C137.059 232.703 121.891 237.72 102.092 237.522C86.1316 236.234 71.988 229.295 61.4978 217.163C53.6 205.221 49.2846 195.315 49.2011 180.887C49.1729 178.688 49.1448 176.49 49.1157 174.225C50.1058 159.99 56.3665 148.675 65.4728 137.925C86.0435 120.922 109.924 116.106 134.744 127.657Z" fill="rgba(255,255,255,0.65)"/>
      <path d="M354.392 160.072C367.279 162.217 379.335 165.486 391.674 169.717C405.244 174.205 419.028 178.024 432.771 181.957C437.276 198.385 431.017 216.62 423.35 231.323C407.608 257.335 385.768 273.012 356.402 281.435C326.779 288.483 298.712 279.879 271.242 269.249C269.938 268.744 268.633 268.241 267.289 267.721C258.18 264.029 258.18 264.029 255.918 259.55C257.379 259.378 258.84 259.206 260.345 259.029C289.799 254.954 313.911 243.316 333.032 220.435C346.035 201.944 350.913 181.918 354.392 160.072Z" fill="white"/>
      <path d="M371.25 78.6541C373.765 79.3361 373.765 79.3361 376.33 80.032C388.727 83.4184 399.721 88.5002 411.02 94.5954C411.02 95.2525 411.02 95.9101 411.02 96.5877C409.143 96.8804 407.267 97.1735 405.334 97.4748C376.181 102.579 351.014 113.215 333.329 138.293C321.977 156.998 317.064 174.792 313.584 196.218C297.33 193.366 281.663 188.977 265.861 184.263C263.423 183.554 260.985 182.845 258.473 182.114C256.154 181.426 253.834 180.738 251.444 180.028C249.342 179.407 247.24 178.785 245.075 178.145C240.01 176.292 240.01 176.292 236.033 172.307C232.866 153.785 239.541 134.856 249.207 119.254C266.84 94.9134 287.992 80.0785 317.421 73.6107C336.534 70.6865 353.004 72.7323 371.25 78.6541Z" fill="white"/>
      <path d="M749.66 77.4551C765.867 77.4551 782.074 77.4551 798.773 77.4551C798.773 144.763 798.773 212.071 798.773 281.419C782.566 281.419 766.359 281.419 749.66 281.419C749.66 214.111 749.66 146.803 749.66 77.4551Z" fill="white"/>
      <path d="M672.106 77.4551C687.464 77.4551 702.817 77.4551 718.64 77.4551C718.64 144.763 718.64 212.071 718.64 281.419C703.282 281.419 687.929 281.419 672.106 281.419C672.106 214.111 672.106 146.803 672.106 77.4551Z" fill="white"/>
    </svg>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function PillExpand() {
  const sectionRef = useRef(null)
  const labelRef   = useRef(null)
  const hintRef    = useRef(null)
  const ashiiRef   = useRef(null)
  const cardRefs   = useRef([null, null, null])
  const pillRefs   = useRef([null, null, null])
  const expRefs    = useRef([null, null, null])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  })

  const render = useCallback((p) => {
    if (labelRef.current) {
      labelRef.current.classList.toggle('pex-show', p > 0.12)
    }
    if (hintRef.current) {
      hintRef.current.classList.toggle('pex-hide', p > 0.03)
    }

    const ys = computeYs(p)
    const exitOp = p > 0.97 ? (1 - p) / 0.03 : 1

    // ── Ashii core pill ──────────────────────────────────────────
    if (ashiiRef.current) {
      const at     = clamp(p / 0.13, 0, 1)
      const ae     = ease(at)
      const aScale = 1 - ae
      const aDriftY = ae * -18
      const aOp    = (1 - ae) * exitOp
      ashiiRef.current.style.transform =
        `translate(-50%, calc(-50% + ${aDriftY.toFixed(2)}px)) scale(${aScale.toFixed(4)}) translateZ(0)`
      ashiiRef.current.style.opacity = aOp.toFixed(3)
    }

    // ── Feature cards entrance ───────────────────────────────────
    const feRaw   = clamp((p - 0.07) / 0.08, 0, 1)
    const feEased = ease(feRaw)

    cardRefs.current.forEach((card, i) => {
      if (!card) return

      const e  = ev(i, p)
      const w  = cw(i, p)
      const h  = ch(i, p)
      const r  = cr(i, p)
      const ty = ys[i]

      const entranceOffsetY = (1 - feEased) * 8
      const pillOp = clamp(1 - e * 3.6, 0, 1)
      const expOp  = clamp((e - 0.45) / 0.45, 0, 1)

      card.style.width        = `${w.toFixed(2)}px`
      card.style.height       = `${h.toFixed(2)}px`
      card.style.borderRadius = `${r.toFixed(2)}px`
      card.style.transform    =
        `translate(-50%, calc(-50% + ${(ty + entranceOffsetY).toFixed(2)}px)) translateZ(0)`
      card.style.opacity = clamp(feEased * exitOp, 0, 1).toFixed(3)

      card.classList.toggle('pex-card--expanded', e > 0.5)

      if (pillRefs.current[i]) {
        pillRefs.current[i].style.opacity = pillOp.toFixed(3)
      }
      if (expRefs.current[i]) {
        expRefs.current[i].style.opacity = expOp.toFixed(3)
      }
    })
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', render)

  // Run once on mount to set initial state
  useEffect(() => {
    render(0)
  }, [render])

  return (
    <section className="pex-section" id="pexSection" ref={sectionRef} aria-label="What Ashii does">
      <div className="pex-sticky">

        <div className="pex-label" ref={labelRef}>What Ashii does</div>

        <div className="pex-scene" id="pexScene">

          {/* Ashii core pill */}
          <div className="pex-ashii-pill" id="pexAshiiPill" ref={ashiiRef}>
            <AshiiLogo />
            <span className="pex-ashii-divider"></span>
            <span className="pex-ashii-core-label">Core</span>
          </div>

          {/* Feature cards */}
          {CARDS.map((card, i) => (
            <div
              key={card.id}
              className="pex-card"
              id={card.id}
              ref={el => { cardRefs.current[i] = el }}
            >
              <div
                className="pex-pill-inner"
                ref={el => { pillRefs.current[i] = el }}
              >
                <div className="pex-pill-dot"></div>
                <span className="pex-pill-text">{card.pillText}</span>
              </div>

              <div
                className="pex-expanded"
                id={`pexExp${i}`}
                ref={el => { expRefs.current[i] = el }}
              >
                <div className="pex-exp-top">
                  <span className="pex-exp-num">{card.num}</span>
                  <span className="pex-exp-badge">{card.badge}</span>
                </div>
                <div className="pex-exp-body">
                  <div className="pex-exp-title">
                    {card.title.split('\n').map((line, j) => (
                      <React.Fragment key={j}>{line}{j < card.title.split('\n').length - 1 && <br />}</React.Fragment>
                    ))}
                  </div>
                  <div className="pex-exp-desc">{card.desc}</div>
                </div>
                <div className="pex-exp-divider"></div>
                <div className="pex-exp-foot">
                  <div className="pex-exp-stat">
                    <span className="pex-exp-stat-val">{card.statVal}</span>
                    <span className="pex-exp-stat-lbl">{card.statLbl}</span>
                  </div>
                  <div className="pex-exp-circle">
                    {card.icon}
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>

        <div className="pex-hint" id="pexHint" ref={hintRef}>
          <span className="pex-hint__text">Scroll to explore</span>
          <svg className="pex-hint__arrow" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>

      </div>
    </section>
  )
}
