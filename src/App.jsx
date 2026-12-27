import React, { useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { CampaignBanner } from './components/CampaignBanner'
import { ProductSection } from './components/ProductSection'
import { ProductModal } from './components/ProductModal'
import { Footer } from './components/Footer'
import { AutoPlayButton } from './components/AutoPlayButton'

export default function App() {
  const [activeProduct, setActiveProduct] = useState(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <CampaignBanner />
          <ProductSection onSelectProduct={setActiveProduct} />
        </main>
        <Footer />
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
        />
        <AutoPlayButton />
      </div>
    </MotionConfig>
  )
}
