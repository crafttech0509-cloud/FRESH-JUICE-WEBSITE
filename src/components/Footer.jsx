import React, { useState } from 'react'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      setStatus('Please enter a valid email address.')
      return
    }
    setStatus('Thank you for joining the Fraisea harvest list.')
    setEmail('')
  }

  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <a href="#hero" className="footer__brand">
              <span className="navbar__brand-dot" aria-hidden="true" />
              <span>Fraisea</span>
            </a>
            <p className="footer__tagline">
              Cold-pressed strawberry elixirs crafted for pure refreshment, natural color, and
              unmistakable freshness in every sip.
            </p>
            <div className="footer__socials" aria-label="Social media">
              <a href="#footer" className="footer__social" aria-label="Instagram">
                <Instagram size={17} />
              </a>
              <a href="#footer" className="footer__social" aria-label="Facebook">
                <Facebook size={17} />
              </a>
              <a href="#footer" className="footer__social" aria-label="Twitter">
                <Twitter size={17} />
              </a>
              <a href="#footer" className="footer__social" aria-label="YouTube">
                <Youtube size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Explore</h4>
            <ul className="footer__list">
              <li>
                <a href="#hero" className="footer__link">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="footer__link">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#craft" className="footer__link">
                  Cold-Press Craft
                </a>
              </li>
              <li>
                <a href="#products" className="footer__link">
                  Collection
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Collection</h4>
            <ul className="footer__list">
              <li>
                <a href="#products" className="footer__link">
                  Original Pressed
                </a>
              </li>
              <li>
                <a href="#products" className="footer__link">
                  Mint Garden Infusion
                </a>
              </li>
              <li>
                <a href="#products" className="footer__link">
                  Ruby Splash Reserve
                </a>
              </li>
              <li>
                <a href="#about" className="footer__link">
                  Sourcing Standards
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Harvest Dispatch</h4>
            <p
              style={{
                fontSize: '0.9rem',
                color: 'rgba(250, 242, 240, 0.72)',
                lineHeight: 1.6,
              }}
            >
              Receive seasonal bottle releases and chilled serving recipes.
            </p>
            <form className="footer__form" onSubmit={handleSubmit} noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="footer__input"
                aria-label="Email address"
              />
              <button type="submit" className="footer__submit">
                Join
              </button>
            </form>
            {status && <p className="footer__feedback">{status}</p>}
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Fraisea Beverage House. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#footer" className="footer__link">
              Privacy Policy
            </a>
            <a href="#footer" className="footer__link">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
