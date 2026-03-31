'use client'

import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface PhotoItem {
  src: string
  alt: string
  left: number
  top: number
  width: number
  height: number
}

const photos: PhotoItem[] = [
  {
    src: 'https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/3c821f78-00c8-47c5-92e8-f561db2cdefd',
    alt: 'Mobile budgeting app interface',
    left: 390,
    top: 0,
    width: 333,
    height: 388,
  },
  {
    src: 'https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/4732ae5a-afec-4b23-aa2a-ac09b37837c5',
    alt: 'Woman using a credit card',
    left: 700,
    top: 50,
    width: 247,
    height: 165,
  },
  {
    src: 'https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/abd89932-12fb-4f14-b8aa-0075bbf68cf5',
    alt: 'Man holding a phone',
    left: 0,
    top: 105,
    width: 266,
    height: 178,
  },
  {
    src: 'https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/77e2f2b8-2021-45a6-aeec-ede9e0347de2',
    alt: 'Investment and finance chart',
    left: 0,
    top: 330,
    width: 291,
    height: 289,
  },
  {
    src: 'https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d15c1546-555f-4688-ac38-f85d5f098e9f',
    alt: 'Woman using a gold credit card',
    left: 685,
    top: 350,
    width: 278,
    height: 283,
  },
  {
    src: 'https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/48d16fbd-f817-4fd1-8b9f-3ef43fa85e12',
    alt: 'Happy Middle Eastern couple',
    left: 316,
    top: 398,
    width: 239,
    height: 234,
  },
]

export default function ProductFeatures() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <section
      ref={ref}
      aria-labelledby="product-heading"
      style={{ background: '#fbefe1', padding: '80px 55px' }}
    >
      <div
        style={{
          display: 'flex',
          maxWidth: '1402px',
          margin: '0 auto',
          gap: '55px',
          alignItems: 'flex-start',
        }}
      >
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ width: '438px', flexShrink: 0, paddingTop: '180px' }}
        >
          <h2
            id="product-heading"
            style={{
              fontFamily: 'Nohemi, sans-serif',
              fontSize: '45px',
              fontWeight: 500,
              color: '#414143',
              lineHeight: 1.15,
              marginBottom: '32px',
              marginTop: 0,
            }}
          >
            Your financial life, in one place.
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-open-sans), Open Sans, sans-serif',
              fontSize: '17px',
              color: '#414143',
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            Ashii brings together the tools you need to make better financial
            decisions. Compare credit cards based on real value, not marketing.
            Understand remittance options with clarity. Get guidance from an AI
            financial advisor that adapts to your goals and spending habits.
            Designed to move you from uncertainty to confident decisions.
          </p>
        </motion.div>

        {/* Right: photo collage */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            height: '700px',
          }}
        >
          {photos.map(({ src, alt, left, top, width, height }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                left,
                top,
                width,
                height,
                borderRadius: '12px',
                overflow: 'hidden',
              }}
            >
              <Image
                src={src}
                alt={alt}
                fill
                style={{ objectFit: 'cover' }}
                sizes="350px"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
