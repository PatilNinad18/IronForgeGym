/**
 * sections/Gallery.jsx
 * Responsive masonry-style grid with hover overlays.
 * Images sourced from Unsplash (free to use).
 */
import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { GALLERY_IMAGES } from '../utils/constants'

export default function Gallery() {
  const sectionRef = useScrollReveal({ stagger: 0.1 })

  return (
    <section id="gallery" ref={sectionRef} className="py-24 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <SectionHeading
          label="Inside IronForge"
          title="Our World-Class Facility"
          subtitle="State-of-the-art equipment. Inspiring environment. Zero excuses."
        />

        {/* Grid — first and last items span 2 cols on md+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" data-animate>
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className={`gallery-item relative overflow-hidden rounded-sm aspect-[4/3] group ${img.span || ''}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500"
              />
              {/* Hover overlay */}
              <div className="gallery-overlay absolute inset-0 bg-neon/10 border border-neon/30 opacity-0 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-body text-sm font-medium">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
