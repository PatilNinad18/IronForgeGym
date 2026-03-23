/**
 * components/Card.jsx
 * Generic dark card with optional neon border.
 */
import React from 'react'

export default function Card({ children, className = '', neon = false, ...props }) {
  return (
    <div
      className={`bg-dark-card border rounded-sm p-6 transition-all duration-300 ${
        neon ? 'border-neon neon-box-glow' : 'border-dark-border hover:border-neon/40'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
