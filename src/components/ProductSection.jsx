import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { products } from '../data/products'

export function ProductSection({ onSelectProduct }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Staggered vertical parallax depth across the 3 product cards
  const cardOffsets = [
    useTransform(scrollYProgress, [0, 1], [34, -26]),
    useTransform(scrollYProgress, [0, 1], [-18, 22]),
    useTransform(scrollYProgress, [0, 1], [48, -36]),
  ]

  return (
    <section id="products" ref={sectionRef} className="products">
      <div className="container">
        <div className="products__header">
          <div>
            <motion.span
              className="section-eyebrow"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6 }}
            >
              The Collection
            </motion.span>
            <motion.h2
              className="section-heading"
              style={{ marginBottom: 0 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              Signature <em>Elixirs</em>
            </motion.h2>
          </div>

          <motion.p
            className="section-lead"
            style={{ maxWidth: 400 }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, delay: 0.14 }}
          >
            Small-batch strawberry juices bottled cold to preserve luminous ruby color and pure
            orchard sweetness.
          </motion.p>
        </div>

        <div className="products__grid">
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              className={`product-card ${product.featured ? 'product-card--featured' : ''}`}
              style={{ y: cardOffsets[index] }}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="product-card__media">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-card__image"
                  loading="lazy"
                />
                <span className="product-card__tag">{product.tag}</span>
              </div>

              <div className="product-card__body">
                <div className="product-card__meta">
                  <span>{product.category}</span>
                  <span className="product-card__price">
                    ${product.basePrice.toFixed(2)}
                  </span>
                </div>

                <h3 className="product-card__title">{product.name}</h3>
                <p className="product-card__desc">{product.shortDesc}</p>

                <button
                  type="button"
                  className="product-card__btn"
                  onClick={() => onSelectProduct(product)}
                >
                  <span>Explore</span>
                  <ArrowUpRight size={17} strokeWidth={2.2} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
