import React, { useCallback, useEffect, useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const TOTAL_FRAMES = 64

function getFramePath(index) {
  return `/frames/frame_${String(index).padStart(3, '0')}.webp`
}

/**
 * Draws a pre-decoded ImageBitmap or Image onto the canvas using
 * object-fit: cover math with zero per-frame allocation.
 */
function drawCoverImage(ctx, src, canvasW, canvasH, posX = 0.5, posY = 0.5) {
  const srcW = src.width || src.naturalWidth
  const srcH = src.height || src.naturalHeight
  if (!srcW || !srcH) return

  const imgRatio = srcW / srcH
  const canvasRatio = canvasW / canvasH

  let drawW, drawH, offsetX, offsetY
  if (canvasRatio > imgRatio) {
    drawW = canvasW
    drawH = canvasW / imgRatio
    offsetX = 0
    offsetY = (canvasH - drawH) * posY
  } else {
    drawH = canvasH
    drawW = canvasH * imgRatio
    offsetX = (canvasW - drawW) * posX
    offsetY = 0
  }

  ctx.drawImage(src, offsetX, offsetY, drawW, drawH)
}

export function HeroSection() {
  const trackRef = useRef(null)
  const canvasRef = useRef(null)
  const ctxRef = useRef(null)
  const bitmapsRef = useRef(new Array(TOTAL_FRAMES))
  const exactFrameRef = useRef(0)
  const paintedFrameRef = useRef(-1)
  const drawRafRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  // Silky, zero-jitter spring for both manual and auto-scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.25,
  })

  // 4-act editorial scroll storytelling (pure GPU transform/opacity, zero React re-renders)
  const act1Opacity = useTransform(smoothProgress, [0, 0.14, 0.22], [1, 1, 0])
  const act1Y = useTransform(smoothProgress, [0, 0.22], [0, -40])
  const act1PointerEvents = useTransform(smoothProgress, (v) => (v > 0.22 ? 'none' : 'auto'))

  const act2Opacity = useTransform(smoothProgress, [0.24, 0.31, 0.4, 0.47], [0, 1, 1, 0])
  const act2Y = useTransform(smoothProgress, [0.24, 0.32, 0.47], [32, 0, -34])

  const act3Opacity = useTransform(smoothProgress, [0.49, 0.56, 0.65, 0.73], [0, 1, 1, 0])
  const act3Y = useTransform(smoothProgress, [0.49, 0.57, 0.73], [34, 0, -32])

  const act4Opacity = useTransform(smoothProgress, [0.75, 0.83, 0.97, 1], [0, 1, 1, 0.92])
  const act4Y = useTransform(smoothProgress, [0.75, 0.84], [32, 0])

  const getNearestBitmap = useCallback((idx) => {
    const exact = bitmapsRef.current[idx]
    if (exact) return exact
    let best = null
    let bestDist = Infinity
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const candidate = bitmapsRef.current[i]
      if (candidate) {
        const dist = Math.abs(i - idx)
        if (dist < bestDist) {
          bestDist = dist
          best = candidate
        }
      }
    }
    return best
  }, [])

  // Sub-frame crossfade blending eliminates discrete frame stepping for silky motion
  const paintExactFrame = useCallback(
    (exactIndex) => {
      const canvas = canvasRef.current
      const ctx = ctxRef.current
      if (!canvas || !ctx) return

      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, exactIndex))
      const baseIdx = Math.floor(clamped)
      const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1)
      const frac = clamped - baseIdx

      const baseBmp = getNearestBitmap(baseIdx)
      if (!baseBmp) return

      ctx.globalAlpha = 1
      drawCoverImage(ctx, baseBmp, canvas.width, canvas.height, 0.5, 0.5)

      if (frac > 0.02 && nextIdx !== baseIdx) {
        const nextBmp = bitmapsRef.current[nextIdx]
        if (nextBmp) {
          ctx.globalAlpha = frac
          drawCoverImage(ctx, nextBmp, canvas.width, canvas.height, 0.5, 0.5)
          ctx.globalAlpha = 1
        }
      }

      paintedFrameRef.current = clamped
    },
    [getNearestBitmap]
  )

  const schedulePaint = useCallback(
    (exactIndex) => {
      exactFrameRef.current = exactIndex
      if (drawRafRef.current) return
      drawRafRef.current = requestAnimationFrame(() => {
        drawRafRef.current = null
        if (Math.abs(exactFrameRef.current - paintedFrameRef.current) > 0.005) {
          paintExactFrame(exactFrameRef.current)
        }
      })
    },
    [paintExactFrame]
  )

  // Initialize opaque 2D context fast-path & crisp balanced DPR sizing
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true })
    if (ctx) {
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'medium'
      ctxRef.current = ctx
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      if (ctxRef.current) {
        ctxRef.current.imageSmoothingEnabled = true
        ctxRef.current.imageSmoothingQuality = 'medium'
      }
      paintExactFrame(exactFrameRef.current)
    }

    resize()
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      if (drawRafRef.current) cancelAnimationFrame(drawRafRef.current)
    }
  }, [paintExactFrame])

  // Preload & pre-decode all 64 lightweight WebP frames into GPU-ready ImageBitmaps
  useEffect(() => {
    let cancelled = false
    const supportsBitmap = typeof createImageBitmap === 'function'

    const order = [0]
    for (let i = 4; i < TOTAL_FRAMES; i += 4) order.push(i)
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (i % 4 !== 0) order.push(i)
    }

    const loadSingle = async (idx) => {
      if (cancelled) return
      try {
        const res = await fetch(getFramePath(idx))
        if (!res.ok || cancelled) return
        const blob = await res.blob()
        if (cancelled) return
        const decoded = supportsBitmap
          ? await createImageBitmap(blob)
          : await new Promise((resolve, reject) => {
              const img = new Image()
              img.decoding = 'async'
              img.src = URL.createObjectURL(blob)
              img.onload = () => resolve(img)
              img.onerror = reject
            })
        if (cancelled) {
          if (decoded && typeof decoded.close === 'function') decoded.close()
          return
        }
        bitmapsRef.current[idx] = decoded
        if (idx === 0 || Math.abs(idx - exactFrameRef.current) < 2) {
          paintExactFrame(exactFrameRef.current)
        }
      } catch {
        // Ignore individual aborted/failed frame fetches
      }
    }

    loadSingle(0).then(async () => {
      const rest = order.slice(1)
      const chunkSize = 8
      for (let i = 0; i < rest.length; i += chunkSize) {
        if (cancelled) break
        await Promise.all(rest.slice(i, i + chunkSize).map(loadSingle))
      }
    })

    return () => {
      cancelled = true
      bitmapsRef.current.forEach((bmp) => {
        if (bmp && typeof bmp.close === 'function') bmp.close()
      })
      bitmapsRef.current = new Array(TOTAL_FRAMES)
    }
  }, [paintExactFrame])

  // Sync sub-frame crossfade directly inside rAF — zero React re-renders!
  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest) => {
      const clamped = Math.max(0, Math.min(1, latest))
      schedulePaint(clamped * (TOTAL_FRAMES - 1))
    })
    return () => unsubscribe()
  }, [smoothProgress, schedulePaint])

  const scrollToNextSection = () => {
    const about = document.getElementById('about')
    if (about) about.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" ref={trackRef} className="hero-scroll-track">
      <div className="hero">
        {/* Zero-rerender crossfading GPU canvas (no extra zoom so all movements stay visible) */}
        <div
          className="hero__media-wrap"
          style={{
            backgroundImage: 'url(/images/hero-poster.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 48%',
          }}
        >
          <canvas
            ref={canvasRef}
            className="hero__canvas"
            aria-label="Scroll-driven strawberry juice commercial animation"
          />
        </div>

        {/* Subtle translucent scrim for editorial readability while keeping glass vivid */}
        <div className="hero__scrim" aria-hidden="true" />

        {/* Act 1: Opening Headline & CTA */}
        <div className="hero__stage-wrap">
          <motion.div
            className="container hero__stage-inner"
            style={{
              opacity: act1Opacity,
              y: act1Y,
              pointerEvents: act1PointerEvents,
            }}
          >
            <div className="hero__copy">
              <motion.span
                className="hero__eyebrow"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="hero__eyebrow-dot" />
                Cold-Pressed Botanical Juice
              </motion.span>

              <motion.h1
                className="hero__title"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                Taste the <em>Freshness.</em>
              </motion.h1>

              <motion.p
                className="hero__subtitle"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                Fresh Strawberries. Real Goodness. Pure Refreshment.
              </motion.p>

              <motion.div
                className="hero__actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <a href="#products" className="btn-primary">
                  <span>Explore the Freshness</span>
                  <ArrowRight size={17} strokeWidth={2.2} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={scrollToNextSection}
                >
                  Our Story
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Act 2: Splash Erupts */}
        <div className="hero__stage-wrap" aria-hidden="true">
          <motion.div
            className="container hero__stage-inner"
            style={{ opacity: act2Opacity, y: act2Y }}
          >
            <div className="hero__copy">
              <span className="hero__eyebrow">
                <span className="hero__eyebrow-dot" />
                Hand-Selected Harvest
              </span>
              <h2 className="hero__title hero__title--mid">
                Pure Fruit. <em>Suspended.</em>
              </h2>
              <p className="hero__subtitle">
                Sun-ripened strawberries pressed gently to preserve natural ruby splash and aroma.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Act 3: Mid Floating Strawberries */}
        <div className="hero__stage-wrap" aria-hidden="true">
          <motion.div
            className="container hero__stage-inner"
            style={{ opacity: act3Opacity, y: act3Y }}
          >
            <div className="hero__copy">
              <span className="hero__eyebrow">
                <span className="hero__eyebrow-dot" />
                Zero Added Sugar
              </span>
              <h2 className="hero__title hero__title--mid">
                Real Berries. <em>Fresh Mint.</em>
              </h2>
              <p className="hero__subtitle">
                Nothing artificial, never from concentrate — just garden-picked goodness in motion.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Act 4: Dramatic Close-Up */}
        <div className="hero__stage-wrap" aria-hidden="true">
          <motion.div
            className="container hero__stage-inner"
            style={{ opacity: act4Opacity, y: act4Y }}
          >
            <div className="hero__copy">
              <span className="hero__eyebrow">
                <span className="hero__eyebrow-dot" />
                Cold-Pressed Daily
              </span>
              <h2 className="hero__title hero__title--mid">
                Every Drop, <em>Chilled.</em>
              </h2>
              <p className="hero__subtitle">
                Velvety ruby texture, icy condensation, and crisp orchard sweetness.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Gentle blend into About section */}
        <div className="hero__bottom-fade" aria-hidden="true" />
      </div>
    </section>
  )
}
