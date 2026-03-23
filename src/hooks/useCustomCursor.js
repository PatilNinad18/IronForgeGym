/**
 * hooks/useCustomCursor.js
 * Drives the circular custom cursor element.
 * Uses GSAP quickTo for buttery-smooth lag.
 */
import { useEffect } from 'react'
import { gsap } from '../animations/gsapConfig'

export default function useCustomCursor() {
  useEffect(() => {
    // Only activate on pointer-fine devices
    if (!window.matchMedia('(pointer: fine)').matches) return

    const cursor = document.getElementById('custom-cursor')
    if (!cursor) return

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.4, ease: 'power3.out' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.4, ease: 'power3.out' })

    const onMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }

    const onEnter = () => cursor.classList.add('expanded')
    const onLeave = () => cursor.classList.remove('expanded')

    window.addEventListener('mousemove', onMove)

    // Expand cursor on interactive elements
    const interactives = document.querySelectorAll('a, button, [data-cursor-expand], [class*="neon"]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])
}
