/**
 * sections/Testimonials.jsx
 * Horizontally scrollable cards on mobile, grid on desktop.
 */
import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { TESTIMONIALS } from '../utils/constants'

// Star icon
const Star = () => (
  <svg className="w-4 h-4 text-neon fill-neon" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

export default function Testimonials() {
  const sectionRef = useScrollReveal({ stagger: 0.15 })

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 md:py-32 bg-dark-card">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <SectionHeading
          label="Real Results"
          title="Members Don't Lie"
          subtitle="Join thousands of members who've already transformed their lives at IronForge."
        />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-animate
        >
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-dark border border-dark-border rounded-sm p-6 flex flex-col gap-4 hover:border-neon/40 transition-colors duration-300 group"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} />)}
              </div>

              {/* Quote */}
              <p className="text-white/75 text-sm font-body leading-relaxed flex-1">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-dark-border">
                {/* Avatar initials */}
                <div className="w-10 h-10 rounded-full bg-neon/10 border border-neon/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-neon font-body font-semibold text-xs">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-white font-body font-semibold text-sm">{t.name}</p>
                  <p className="text-muted font-body text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
