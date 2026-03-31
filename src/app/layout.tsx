import type { Metadata } from 'next'
import { Open_Sans, Inter, Fraunces, Playfair_Display } from 'next/font/google'
import './globals.css'

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
  weight: ['200', '300', '400', '700', '900'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ashii — Smarter Financial Decisions in the UAE',
  description:
    'Ashii is your financial companion for life in the UAE. Compare credit cards, loans, remittances, and more with AI-powered clarity.',
  openGraph: {
    title: 'Ashii — Smarter Financial Decisions in the UAE',
    description: 'Your financial companion for life in the UAE.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/nohemi" />
      </head>
      <body
        className={`${openSans.variable} ${inter.variable} ${fraunces.variable} ${playfair.variable}`}
      >
        {children}
      </body>
    </html>
  )
}
