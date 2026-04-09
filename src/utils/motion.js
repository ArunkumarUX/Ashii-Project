// ============================================================
//  UNIFIED ANIMATION SYSTEM
//  Single source of truth — import from here in every component
// ============================================================

// Shared easing — expo ease-out (silky, fast start, gentle settle)
export const EASE = [0.16, 1, 0.3, 1]

// Viewport trigger defaults
export const VP      = { once: true, amount: 0.08 }
export const VP_MID  = { once: true, amount: 0.18 }

// ── Fade up — body text, secondary elements ────────────────
export const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.78, delay, ease: EASE }
  })
}

// ── Fade in — no movement, subtle opacity ─────────────────
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.65, delay, ease: EASE }
  })
}

// ── Scale fade — cards, images ────────────────────────────
export const scaleFade = {
  hidden:  { opacity: 0, scale: 0.94, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.78, delay, ease: EASE }
  })
}

// ── Stagger container — wraps a list of stagger items ─────
export const staggerContainer = {
  hidden:  {},
  visible: (delay = 0) => ({
    transition: { staggerChildren: 0.09, delayChildren: delay }
  })
}

// ── Stagger item — child of staggerContainer ──────────────
export const staggerItem = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: EASE }
  }
}

// ── Slide in from left ────────────────────────────────────
export const slideLeft = {
  hidden:  { opacity: 0, x: -32 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.78, delay, ease: EASE }
  })
}
