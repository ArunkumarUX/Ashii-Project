import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

export function TextReveal({
  children,
  delay    = 0,
  duration = 0.85,
  className,
  id,
  as: Tag  = 'div'
}) {
  // Ref goes on the OUTER tag (always at its layout position, never displaced)
  // NOT on the inner span (which starts at y:108% and would report 0 intersection)
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0 })

  return (
    <Tag
      ref={ref}
      className={className}
      id={id}
      style={{ overflow: 'hidden', display: 'block' }}
    >
      <motion.span
        style={{ display: 'block' }}
        animate={isInView ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
        transition={{ duration, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </Tag>
  )
}

export function WordReveal({ children, delay = 0, className, wordClassName }) {
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0 })
  const words    = String(children).split(' ')

  return (
    <span
      ref={ref}
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', columnGap: '0.28em', rowGap: 0 }}
    >
      {words.map((word, i) => (
        <span key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
          <motion.span
            className={wordClassName}
            style={{ display: 'inline-block' }}
            animate={isInView ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
            transition={{ duration: 0.85, delay: delay + i * 0.06, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
