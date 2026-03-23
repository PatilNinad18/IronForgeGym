/**
 * components/SectionHeading.jsx
 * Consistent section title + subtitle block.
 */
import React from 'react'

export default function SectionHeading({ label, title, subtitle, center = true }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`} data-animate>
      {label && (
        <span className="text-neon font-body text-sm font-semibold tracking-[0.2em] uppercase mb-3 block">
          {label}
        </span>
      )}
      <h2 className="font-display text-5xl md:text-6xl text-white leading-none mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted font-body text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
