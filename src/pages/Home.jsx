/**
 * pages/Home.jsx
 * Assembles all sections in order.
 * Add / remove / reorder sections here.
 */
import React from 'react'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Pricing from '../sections/Pricing'
import Gallery from '../sections/Gallery'
import Testimonials from '../sections/Testimonials'
import Contact from '../sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Pricing />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  )
}
