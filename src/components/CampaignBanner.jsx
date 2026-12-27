import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function CampaignBanner() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.03, 1.0])
  const imgY = useTransform(scrollYProgress, [0, 1], [-36, 36])
  const textY = useTransform(scrollYProgress, [0, 1], [28, -28])

  return (
    <section ref={ref} className="campaign-banner" aria-label="Fraisea Campaign Showcase">
      <motion.img
        src="/images/hero-studio-hd.jpg"
        alt="Chilled glass of ruby cold-pressed strawberry juice with dynamic splash, fresh strawberries, ice cubes, and mint garnish"
        className="campaign-banner__img"
        style={{ scale: imgScale, y: imgY }}
        loading="lazy"
      />
      <div className="campaign-banner__scrim" aria-hidden="true" />

      <div className="container campaign-banner__inner">
        <motion.div className="campaign-banner__copy" style={{ y: textY }}>
          <motion.span
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65 }}
          >
            <span className="hero__eyebrow-dot" />
            2026 Signature Campaign
          </motion.span>

          <motion.h2
            className="campaign-banner__title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, delay: 0.08 }}
          >
            Pure Ruby <em>Refreshment.</em>
          </motion.h2>

          <motion.p
            className="campaign-banner__text"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, delay: 0.16 }}
          >
            Crystal ice, crushed garden mint, and sun-ripened strawberries pressed cold the very
            same morning they are harvested.
          </motion.p>

          <motion.a
            href="#products"
            className="btn-primary"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, delay: 0.24 }}
          >
            <span>Shop the Collection</span>
            <ArrowRight size={17} strokeWidth={2.2} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
