/**
 * utils/helpers.js
 * Small reusable helpers.
 */

/** Smooth-scroll to an element by id */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

/** Clamp a number between min and max */
export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max)
}

/** Format phone number for tel: links */
export function telHref(phone) {
  return `tel:${phone.replace(/\D/g, '')}`
}

/** WhatsApp chat link */
export function whatsappHref(phone, message = '') {
  const num = phone.replace(/\D/g, '')
  const msg = encodeURIComponent(message)
  return `https://wa.me/${num}${msg ? `?text=${msg}` : ''}`
}
