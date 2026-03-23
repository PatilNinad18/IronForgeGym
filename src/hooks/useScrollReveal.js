/**
 * hooks/useScrollReveal.js
 * Attaches a GSAP ScrollTrigger fade-in-up to a ref'd element.
 * Usage:
 *   const ref = useScrollReveal()
 *   <section ref={ref}>...</section>
 */
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../animations/gsapConfig'

export default function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Select direct animated children, or the element itself
    const targets = el.querySelectorAll('[data-animate]')
    const animateTargets = targets.length > 0 ? targets : [el]

    gsap.set(animateTargets, { opacity: 0, y: 50 })

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: options.start || 'top 82%',
      once: true,
      onEnter: () => {
        gsap.to(animateTargets, {
          opacity: 1,
          y: 0,
          duration: options.duration || 0.75,
          ease: 'power3.out',
          stagger: options.stagger || 0.1,
        })
      },
    })

    return () => trigger.kill()
  }, [])

  return ref
}
