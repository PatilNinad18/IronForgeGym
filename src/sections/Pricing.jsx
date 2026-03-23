/**
 * sections/Pricing.jsx
 * Three-tier pricing cards. Middle card is highlighted (Pro).
 */
import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { PRICING_PLANS } from '../utils/constants'
import { scrollToSection } from '../utils/helpers'

// Checkmark icon
const Check = () => (
  <svg className="w-4 h-4 text-neon flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

export default function Pricing() {
  const sectionRef = useScrollReveal({ stagger: 0.18 })

  return (
    <section id="pricing" ref={sectionRef} className="py-24 md:py-32 bg-dark-card">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <SectionHeading
          label="Membership Plans"
          title="Invest In Yourself"
          subtitle="Transparent pricing. No hidden fees. Cancel anytime."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4" data-animate>
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col bg-dark border rounded-sm p-8 transition-all duration-300 group
                ${plan.highlight
                  ? 'pricing-active scale-[1.03]'
                  : 'border-dark-border hover:border-neon/40'
                }`}
            >
              {/* Popular badge */}
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-neon text-dark font-body font-bold text-xs tracking-widest uppercase px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <p className="font-display text-3xl text-white tracking-wider mb-1">{plan.name}</p>
              <p className="text-muted text-sm mb-6 leading-relaxed">{plan.description}</p>

              {/* Price */}
              <div className="flex items-end gap-1 mb-8">
                <span className={`font-display text-6xl leading-none ${plan.highlight ? 'text-neon neon-glow' : 'text-white'}`}>
                  {plan.price}
                </span>
                <span className="text-muted text-base mb-2">{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <Check />
                    <span className="text-white/80 text-sm font-body leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant={plan.highlight ? 'primary' : 'outline'}
                size="md"
                className="w-full"
                onClick={() => scrollToSection('contact')}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-muted text-sm mt-8" data-animate>
          All plans include locker access & free fitness assessment. GST applicable.
        </p>
      </div>
    </section>
  )
}
