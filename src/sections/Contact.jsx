/**
 * sections/Contact.jsx
 * Phone, WhatsApp CTA, and embedded Google Map.
 */
import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { CONTACT } from '../utils/constants'
import { telHref, whatsappHref } from '../utils/helpers'

// Icons (inline SVG to avoid icon library dependency)
const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
)

const EmailIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)

const LocationIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const ClockIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

// WhatsApp SVG logo
const WhatsAppIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function Contact() {
  const sectionRef = useScrollReveal({ stagger: 0.15 })

  const contactItems = [
    { icon: <PhoneIcon />, label: 'Call Us', value: CONTACT.phone, href: telHref(CONTACT.phone) },
    { icon: <EmailIcon />, label: 'Email Us', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: <LocationIcon />, label: 'Find Us', value: CONTACT.address, href: '#' },
    { icon: <ClockIcon />, label: 'Open Hours', value: 'Mon–Fri: 5 AM – 11 PM\nSat–Sun: 6 AM – 9 PM', href: null },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <SectionHeading
          label="Get In Touch"
          title="Come Train With Us"
          subtitle="Have questions? We're happy to help. Walk in or reach us via phone or WhatsApp."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" data-animate>

          {/* ── Left: Info + CTA ── */}
          <div className="flex flex-col gap-6">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 bg-dark-card border border-dark-border rounded-sm hover:border-neon/40 transition-colors duration-300"
              >
                <div className="text-neon mt-0.5 flex-shrink-0">{item.icon}</div>
                <div>
                  <p className="text-muted text-xs font-body uppercase tracking-widest mb-1">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-white font-body text-sm hover:text-neon transition-colors whitespace-pre-line"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white font-body text-sm whitespace-pre-line">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href={whatsappHref(CONTACT.whatsapp, CONTACT.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-pulse flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-body font-semibold text-base rounded-sm py-4 px-6 transition-colors duration-200 active:scale-95"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </div>

          {/* ── Right: Google Map ── */}
          <div className="rounded-sm overflow-hidden border border-dark-border h-[400px] lg:h-auto min-h-[400px]">
            <iframe
              title="IronForge Gym Location"
              src={CONTACT.mapEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
