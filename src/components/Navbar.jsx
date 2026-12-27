import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Story', href: '#about' },
  { label: 'Craft', href: '#craft' },
  { label: 'Collection', href: '#products' },
  { label: 'Contact', href: '#footer' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          <a href="#hero" className="navbar__brand" aria-label="Fraisea Home">
            <span className="navbar__brand-dot" aria-hidden="true" />
            <span>Fraisea</span>
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="navbar__link">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#products" className="navbar__cta navbar__cta-desktop">
            Explore
          </a>

          <button
            type="button"
            className="navbar__mobile-btn"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={26} strokeWidth={1.8} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="mobile-menu__close"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={22} />
            </button>
            {navLinks.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="mobile-menu__link"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + index * 0.06 }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href="#products"
              className="btn-ghost"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36 }}
              onClick={() => setMenuOpen(false)}
            >
              Explore the Freshness
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
