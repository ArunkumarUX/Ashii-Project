import React, { useEffect } from 'react'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import StoryCards from './components/StoryCards'
import PillExpand from './components/PillExpand'
import Ticker from './components/Ticker'
import Problem from './components/Problem'
import BrandMoment from './components/BrandMoment'
import Vision from './components/Vision'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import ComingSoon from './components/ComingSoon'
import CTA from './components/CTA'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.8,
    })

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Nav />
      <Hero />
      <StoryCards />
      <PillExpand />
      <Ticker />
      <Problem />
      <BrandMoment />
      <Vision />
      <Features />
      <HowItWorks />
      <ComingSoon />
      <CTA />
      <Footer />
      <ChatBot />
    </>
  )
}
