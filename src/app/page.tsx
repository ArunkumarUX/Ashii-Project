import SiteHeader from '@/components/marketing/SiteHeader'
import HeroSection from '@/components/marketing/HeroSection'
import DontGuessSection from '@/components/marketing/DontGuessSection'
import FeatureCards from '@/components/marketing/FeatureCards'
import SmarterDecisions from '@/components/marketing/SmarterDecisions'
import ProductFeatures from '@/components/marketing/ProductFeatures'
import WhatsComingNext from '@/components/marketing/WhatsComingNext'
import BentoGrid from '@/components/marketing/BentoGrid'
import FooterPeach from '@/components/marketing/FooterPeach'
import SiteFooter from '@/components/marketing/SiteFooter'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <DontGuessSection />
        <FeatureCards />
        <SmarterDecisions />
        <ProductFeatures />
        <WhatsComingNext />
        <BentoGrid />
      </main>
      <FooterPeach />
      <SiteFooter />
    </>
  )
}
