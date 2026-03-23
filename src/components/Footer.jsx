/**
 * components/Footer.jsx
 */
import React from 'react'
import { SITE_NAME, CONTACT, NAV_LINKS } from '../utils/constants'
import { scrollToSection } from '../utils/helpers'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark border-t border-dark-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <p className="font-display text-3xl text-white mb-3">
              <span className="text-neon">//</span> {SITE_NAME}
            </p>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Pune's premier strength & conditioning facility. We build athletes, not just gym-goers.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="font-body font-semibold text-white mb-4 tracking-widest text-sm uppercase">
              Navigate
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(l.href.replace('#', '')) }}
                    className="text-muted text-sm hover:text-neon transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-body font-semibold text-white mb-4 tracking-widest text-sm uppercase">
              Contact
            </p>
            <ul className="space-y-2 text-muted text-sm">
              <li>{CONTACT.phone}</li>
              <li>{CONTACT.email}</li>
              <li className="leading-snug">{CONTACT.address}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs">
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-muted text-xs">
            Built with <span className="text-neon">♥</span> in Pune
          </p>
        </div>
      </div>
    </footer>
  )
}
