import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ShoppingBag, X } from 'lucide-react'

export function ProductModal({ product, onClose }) {
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(1)
  const [reserved, setReserved] = useState(false)

  useEffect(() => {
    setSelectedSizeIdx(1)
    setReserved(false)
  }, [product])

  useEffect(() => {
    if (!product) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            className="modal"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal__close"
              onClick={onClose}
              aria-label="Close product details"
            >
              <X size={18} />
            </button>

            <div className="modal__media">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="modal__body">
              <span className="modal__eyebrow">
                {product.tag} · {product.category}
              </span>
              <h3 id="product-modal-title" className="modal__title">
                {product.name}
              </h3>
              <p className="modal__desc">{product.fullDesc}</p>

              <div className="modal__notes">
                {product.notes.map((note) => (
                  <span key={note} className="modal__note">
                    {note}
                  </span>
                ))}
              </div>

              <span className="modal__label">Select Bottle Size</span>
              <div className="modal__sizes">
                {product.sizes.map((size, idx) => (
                  <button
                    key={size.label}
                    type="button"
                    className={`modal__size-btn ${
                      idx === selectedSizeIdx ? 'modal__size-btn--active' : ''
                    }`}
                    onClick={() => {
                      setSelectedSizeIdx(idx)
                      setReserved(false)
                    }}
                  >
                    {size.label}
                  </button>
                ))}
              </div>

              <p
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--ink-muted)',
                  marginBottom: 22,
                }}
              >
                <strong style={{ color: 'var(--ink)' }}>Serving Ritual:</strong>{' '}
                {product.serving}
              </p>

              <div className="modal__footer-row">
                <span className="modal__price">
                  ${product.sizes[selectedSizeIdx].price.toFixed(2)}
                </span>

                {reserved ? (
                  <span className="modal__confirmed">
                    <Check size={16} />
                    Added to Tasting List
                  </span>
                ) : (
                  <button
                    type="button"
                    className="modal__reserve-btn"
                    onClick={() => setReserved(true)}
                  >
                    <ShoppingBag size={15} />
                    <span>Reserve Bottle</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
