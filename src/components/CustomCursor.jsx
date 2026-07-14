import { useEffect, useRef } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'

// Lightweight custom cursor: a solid white dot with a lagging blue ring
// that expands over interactive elements. Skipped entirely on touch/mobile.
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) return

    const dot = dotRef.current
    const ring = ringRef.current
    let ringX = window.innerWidth / 2
    let ringY = window.innerHeight / 2
    let mouseX = ringX
    let mouseY = ringY

    const handleMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.left = `${mouseX}px`
      dot.style.top = `${mouseY}px`
    }

    // Ring lags slightly behind the dot for a trailing feel
    let frameId
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      ring.style.left = `${ringX}px`
      ring.style.top = `${ringY}px`
      frameId = requestAnimationFrame(animateRing)
    }

    const expandRing = () => {
      ring.style.width = '64px'
      ring.style.height = '64px'
      ring.style.borderColor = '#FFFFFF'
    }
    const resetRing = () => {
      ring.style.width = '36px'
      ring.style.height = '36px'
      ring.style.borderColor = '#38BDF8'
    }

    window.addEventListener('mousemove', handleMove)
    frameId = requestAnimationFrame(animateRing)

    const interactiveSelector = 'a, button, [data-cursor-hover]'
    document.querySelectorAll(interactiveSelector).forEach((el) => {
      el.addEventListener('mouseenter', expandRing)
      el.addEventListener('mouseleave', resetRing)
    })

    // Re-scan periodically for elements mounted after initial render
    const observer = new MutationObserver(() => {
      document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.removeEventListener('mouseenter', expandRing)
        el.removeEventListener('mouseleave', resetRing)
        el.addEventListener('mouseenter', expandRing)
        el.addEventListener('mouseleave', resetRing)
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(frameId)
      observer.disconnect()
    }
  }, [isMobile])

  if (isMobile) return null

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
