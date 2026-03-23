/**
 * components/Button.jsx
 * Reusable button with neon / outline variants.
 */
import React from 'react'

export default function Button({
  children,
  variant = 'primary',   // 'primary' | 'outline' | 'ghost'
  size = 'md',           // 'sm' | 'md' | 'lg'
  onClick,
  href,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center font-body font-semibold tracking-wide transition-all duration-200 rounded-sm'

  const variants = {
    primary:
      'bg-neon text-dark hover:bg-neon-dim active:scale-95',
    outline:
      'border border-neon text-neon hover:bg-neon hover:text-dark active:scale-95',
    ghost:
      'text-neon underline-offset-4 hover:underline active:scale-95',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  )
}
