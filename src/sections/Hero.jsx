/**
 * sections/Hero.jsx
 * Full-screen video background hero with GSAP entrance animations.
 * Video falls back to a dark gradient if the source fails to load.
 */
import React, { useEffect, useRef } from 'react'
import { gsap } from '../animations/gsapConfig'
import { SITE_TAGLINE } from '../utils/constants'
import { scrollToSection } from '../utils/helpers'
import Button from '../components/Button'

export default function Hero() {
  const containerRef = useRef(null)
  const headlineRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(headlineRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, delay: 0.4 }
    )
    .fromTo(subRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.5'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7 },
      '-=0.4'
    )
    .fromTo(scrollIndicatorRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1 },
      '-=0.2'
    )

    // Subtle floating animation on scroll indicator
    gsap.to(scrollIndicatorRef.current, {
      y: 8,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: 'sine.inOut',
      delay: 2,
    })
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark"
    >
      {/* ── Video background ── */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        src="https://www.pexels.com/download/video/5319759/"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* ── Gradient overlay ── */}
      <div className="absolute inset-0 hero-video-overlay" />

      {/* ── Neon accent line (decorative) ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon/60 to-transparent" />

      {/* ── Content ── */}
      <div className="relative z-10 text-center px-5 max-w-5xl mx-auto">
        {/* Label */}
        <p className="text-neon font-body text-sm font-semibold tracking-[0.3em] uppercase mb-6 opacity-0" ref={subRef}>
          Pune's #1 Strength & Conditioning Gym
        </p>

        {/* Main headline */}
        <h1
          ref={headlineRef}
          className="font-display text-[clamp(3.5rem,10vw,8rem)] leading-none text-white neon-glow opacity-0"
        >
          {SITE_TAGLINE.split('.').map((part, i) => (
            <span key={i} className="block">
              {part.trim()}
              {i < SITE_TAGLINE.split('.').length - 2 && '.'}
            </span>
          ))}
        </h1>

        {/* CTA buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center mt-10 opacity-0">
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToSection('pricing')}
          >
            Start Your Journey
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection('about')}
          >
            Discover More
          </Button>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
        onClick={() => scrollToSection('about')}
        data-cursor-expand
      >
        <span className="text-muted font-body text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-neon/80 to-transparent" />
      </div>
    </section>
  )
}
