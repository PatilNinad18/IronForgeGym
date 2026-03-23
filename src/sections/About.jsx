/**
 * sections/About.jsx
 * Two-column layout: text + stats grid.
 * GSAP scroll-reveal via useScrollReveal hook.
 */
import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { STATS } from '../utils/constants'

export default function About() {
  const sectionRef = useScrollReveal({ stagger: 0.15 })

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Text ── */}
          <div data-animate>
            <SectionHeading
              label="Who We Are"
              title="Not Just A Gym. A Movement."
              center={false}
            />
            <p className="text-muted leading-relaxed mb-6 text-base md:text-lg">
              IronForge was born from a simple belief — everyone deserves access to a training environment
              that actually produces results. Since 2012, we've been Pune's home for serious athletes,
              weekend warriors, and everyone in between.
            </p>
            <p className="text-muted leading-relaxed text-base md:text-lg">
              Our trainers are certified, our equipment is world-class, and our community is the
              most supportive you'll find. We don't just build bodies — we build discipline, confidence,
              and legacy.
            </p>

            {/* Divider accent */}
            <div className="mt-8 w-20 h-1 bg-neon rounded-full" />
          </div>

          {/* ── Right: Stats grid ── */}
          <div className="grid grid-cols-2 gap-6" data-animate>
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-dark-card border border-dark-border rounded-sm p-6 group hover:border-neon/50 transition-colors duration-300"
              >
                <p className="font-display text-5xl text-neon neon-glow mb-2 group-hover:scale-105 transition-transform duration-200">
                  {stat.value}
                </p>
                <p className="text-muted text-sm font-body leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
