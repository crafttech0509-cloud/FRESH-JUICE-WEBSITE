import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const START_DELAY_MS = 3000 // Wait 3 seconds after clicking Play before scrolling

// Section-aware auto-scroll pacing — 16s scroll + 3s wait = 19s total (under 20s)
const SECTION_PACING = [
  { id: 'hero', durationMs: 5000 },     // Strawberry hero background: 5s
  { id: 'about', durationMs: 2500 },    // About / Story section: 2.5s
  { id: 'craft', durationMs: 3800 },    // Craft + Campaign Banner: 3.8s
  { id: 'products', durationMs: 3200 }, // Collection section: 3.2s
  { id: 'footer', durationMs: 1500 },   // Contact / Footer: 1.5s
]

function buildTimeline() {
  const maxScroll = Math.max(
    0,
    Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) -
      window.innerHeight
  )
  if (maxScroll <= 0) return { segments: [], totalMs: 0, maxScroll: 0 }

  // Gather actual vertical anchor positions clamped to [0, maxScroll]
  const anchors = SECTION_PACING.map((s) => {
    const el = document.getElementById(s.id)
    const y = el
      ? Math.max(0, Math.min(maxScroll, el.getBoundingClientRect().top + window.scrollY))
      : 0
    return { ...s, startY: y }
  })

  // Force first segment to start at 0 and compute endY of each segment
  anchors[0].startY = 0
  const segments = []
  let elapsed = 0

  for (let i = 0; i < anchors.length; i++) {
    const startY = anchors[i].startY
    const endY = i < anchors.length - 1 ? Math.max(startY, anchors[i + 1].startY) : maxScroll
    const durationMs = anchors[i].durationMs
    segments.push({
      id: anchors[i].id,
      startY,
      endY,
      startMs: elapsed,
      endMs: elapsed + durationMs,
      durationMs,
    })
    elapsed += durationMs
  }

  return { segments, totalMs: elapsed, maxScroll }
}

function getElapsedFromY(y, timeline) {
  for (const seg of timeline.segments) {
    if (y <= seg.endY) {
      const dist = seg.endY - seg.startY
      if (dist <= 0) return seg.startMs
      const t = Math.max(0, Math.min(1, (y - seg.startY) / dist))
      return seg.startMs + t * seg.durationMs
    }
  }
  return timeline.totalMs
}

function getYFromElapsed(ms, timeline) {
  for (const seg of timeline.segments) {
    if (ms <= seg.endMs) {
      const t = Math.max(0, Math.min(1, (ms - seg.startMs) / seg.durationMs))
      return seg.startY + (seg.endY - seg.startY) * t
    }
  }
  return timeline.maxScroll
}

/**
 * Small round floating Play/Pause button that auto-scrolls the entire website
 * with slower, unhurried pacing through Craft, Collection, and Contact.
 */
export function AutoPlayButton() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const rafRef = useRef(null)
  const delayTimerRef = useRef(null)
  const prevScrollBehaviorRef = useRef('')

  const restoreScrollBehavior = useCallback(() => {
    document.documentElement.style.scrollBehavior = prevScrollBehaviorRef.current
  }, [])

  const stopAutoScroll = useCallback(() => {
    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current)
      delayTimerRef.current = null
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    restoreScrollBehavior()
    setIsPlaying(false)
  }, [restoreScrollBehavior])

  const beginScrollLoop = useCallback(() => {
    prevScrollBehaviorRef.current = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'auto'

    const initialTimeline = buildTimeline()
    if (initialTimeline.maxScroll <= 0) {
      restoreScrollBehavior()
      setIsPlaying(false)
      return
    }

    let startY = window.pageYOffset || document.documentElement.scrollTop || 0
    if (startY >= initialTimeline.maxScroll - 16) {
      startY = 0
      window.scrollTo(0, 0)
    }

    const startOffsetMs = getElapsedFromY(startY, initialTimeline)
    const startClock = performance.now()

    const tick = (now) => {
      const timeline = buildTimeline()
      const currentMs = Math.min(timeline.totalMs, startOffsetMs + (now - startClock))
      const nextY = Math.round(getYFromElapsed(currentMs, timeline))

      window.scrollTo(0, nextY)
      setProgress(timeline.totalMs > 0 ? currentMs / timeline.totalMs : 1)

      if (currentMs < timeline.totalMs) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        rafRef.current = null
        restoreScrollBehavior()
        setIsPlaying(false)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [restoreScrollBehavior])

  const startAutoScroll = useCallback(() => {
    // Hide button immediately, wait 3 seconds, then begin scrolling
    setIsPlaying(true)
    delayTimerRef.current = window.setTimeout(() => {
      delayTimerRef.current = null
      beginScrollLoop()
    }, START_DELAY_MS)
  }, [beginScrollLoop])

  const togglePlay = () => {
    if (isPlaying) {
      stopAutoScroll()
    } else {
      startAutoScroll()
    }
  }

  // Stop auto-scroll gracefully if the user manually scrolls or presses nav keys
  useEffect(() => {
    if (!isPlaying) return
    const onUserScroll = () => stopAutoScroll()
    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', ' '].includes(e.key)) {
        stopAutoScroll()
      }
    }
    window.addEventListener('wheel', onUserScroll, { passive: true })
    window.addEventListener('touchmove', onUserScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('wheel', onUserScroll)
      window.removeEventListener('touchmove', onUserScroll)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isPlaying, stopAutoScroll])

  useEffect(() => {
    return () => {
      if (delayTimerRef.current) clearTimeout(delayTimerRef.current)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      restoreScrollBehavior()
    }
  }, [restoreScrollBehavior])

  const radius = 19
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - progress)

  return (
    <button
      type="button"
      className={`autoplay-btn ${isPlaying ? 'autoplay-btn--hidden' : ''}`}
      onClick={togglePlay}
      aria-label="Play automatic scroll"
      aria-hidden={isPlaying}
      tabIndex={isPlaying ? -1 : 0}
    >
      <svg className="autoplay-btn__ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle className="autoplay-btn__ring-bg" cx="22" cy="22" r={radius} />
        <circle
          className="autoplay-btn__ring-fill"
          cx="22"
          cy="22"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span className="autoplay-btn__icon">
        {isPlaying ? (
          <Pause size={15} fill="currentColor" />
        ) : (
          <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />
        )}
      </span>
    </button>
  )
}
