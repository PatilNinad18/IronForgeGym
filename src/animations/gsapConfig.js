/**
 * animations/gsapConfig.js
 * Centralised GSAP helpers used across sections.
 * Import gsap + ScrollTrigger here so it's registered once.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

/* ── Reusable animation presets ── */

/** Fade + slide-up on scroll enter */
export function fadeInUp(targets, vars = {}) {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.12,
      ...vars,
    }
  )
}

/** Reveal a section when it enters the viewport */
export function scrollReveal(trigger, targets, vars = {}) {
  return ScrollTrigger.create({
    trigger,
    start: 'top 80%',
    onEnter: () => fadeInUp(targets, vars),
    once: true,
  })
}

/** Lightweight parallax — moves element at `speed` ratio of scroll */
export function parallax(target, speed = 0.15) {
  return gsap.to(target, {
    yPercent: speed * 40,
    ease: 'none',
    scrollTrigger: {
      trigger: target,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}
