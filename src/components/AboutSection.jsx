import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const marqueeItems = [
  '100% Real Fruit',
  'Cold-Pressed Daily',
  'No Added Sugar',
  'Hand-Selected Strawberries',
  'Botanical Mint Garnish',
  'Pure Refreshment',
]

const pillars = [
  {
    num: '01',
    title: 'Peak-Harvest Strawberries',
    text: 'Every bottle begins with sun-ripened ruby strawberries picked at peak sweetness for vivid aroma and deep natural color.',
  },
  {
    num: '02',
    title: 'Slow Cold-Pressing',
    text: 'We press gently without heat so bright fruit character, delicate pulp texture, and crisp garden freshness remain intact.',
  },
  {
    num: '03',
    title: 'Zero Refined Sugar',
    text: 'Nothing artificial, never from concentrate. Just real strawberries, a hint of garden mint, and pure chilled refreshment.',
  },
]

export function AboutSection() {
  const sectionRef = useRef(null)
  const craftRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const { scrollYProgress: craftProgress } = useScroll({
    target: craftRef,
    offset: ['start end', 'end start'],
  })

  // Deep multi-layer scroll movements
  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [62, -62])
  const mainPhotoRot = useTransform(scrollYProgress, [0, 1], [-2, 2])
  const secondaryPhotoY = useTransform(scrollYProgress, [0, 1], [-52, 68])
  const secondaryPhotoRot = useTransform(scrollYProgress, [0, 1], [2.8, -2.2])
  const badgeY = useTransform(scrollYProgress, [0, 1], [44, -54])
  const badgeRot = useTransform(scrollYProgress, [0, 1], [-18, 18])

  const craftFrameY = useTransform(craftProgress, [0, 1], [46, -46])
  const craftFrameScale = useTransform(craftProgress, [0, 0.5, 1], [0.94, 1.03, 1.07])

  return (
    <>
      {/* Editorial Marquee */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="marquee__item">
              <span>{item}</span>
              <span className="marquee__sep" />
            </span>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section id="about" ref={sectionRef} className="about">
        <div className="container about__grid">
          {/* Layered editorial imagery with scroll parallax */}
          <div className="about__visuals">
            <motion.div
              className="about__photo-main"
              style={{ y: mainPhotoY, rotate: mainPhotoRot }}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/images/about-splash.jpg"
                alt="Cold-pressed strawberry juice glass with dynamic splash and floating berries"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              className="about__photo-secondary"
              style={{ y: secondaryPhotoY, rotate: secondaryPhotoRot }}
              initial={{ opacity: 0, x: 24, y: 24 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/images/about-closeup.jpg"
                alt="Chilled close-up of strawberry juice rim with mint leaves and glistening strawberry"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              className="about__badge"
              style={{ y: badgeY, rotate: badgeRot }}
            >
              <strong>100%</strong>
              <span>Pure Fruit</span>
            </motion.div>
          </div>

          {/* Editorial Story Copy */}
          <div>
            <motion.span
              className="section-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6 }}
            >
              The Fraisea Standard
            </motion.span>

            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.08 }}
            >
              Freshness in <em>Every Sip</em>
            </motion.h2>

            <motion.p
              className="section-lead"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.16 }}
            >
              Crafted like a fine botanical vintage, Fraisea celebrates the vibrant taste of real
              strawberries at their very best — silky ruby body, lively acidity, and a crisp
              garden finish that feels unmistakably fresh from the very first pour.
            </motion.p>

            <div className="about__pillars">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.num}
                  className="about__pillar"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, delay: 0.14 + index * 0.1 }}
                >
                  <span className="about__pillar-num">{pillar.num}</span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Craft & Sensory Feature Band */}
      <section id="craft" ref={craftRef} className="feature-band">
        <div className="container feature-band__grid">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75 }}
          >
            <span className="section-eyebrow">Pure Refreshment</span>
            <h2 className="section-heading">
              Chilled Ruby <em>Perfection</em>
            </h2>
            <p className="section-lead">
              From hand-sorting every crimson berry to bottling cold the same morning, our craft
              preserves the exact splash, color, and cooling aroma of freshly crushed fruit.
            </p>

            <div className="feature-band__stats">
              <div className="feature-band__stat">
                <strong>2.4 lb</strong>
                <span>Fresh berries / bottle</span>
              </div>
              <div className="feature-band__stat">
                <strong>4°C</strong>
                <span>Ideal serve temp</span>
              </div>
              <div className="feature-band__stat">
                <strong>0 g</strong>
                <span>Added sugar</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ position: 'relative' }}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="feature-band__frame"
              style={{ y: craftFrameY, scale: craftFrameScale }}
            >
              <img
                src="/images/about-floating.jpg"
                alt="Tall glass of strawberry juice with floating whole strawberries and mint leaves"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
