# IronForge Gym Website

A modern, production-ready gym website built with React (Vite), Tailwind CSS, GSAP, and React Router.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 📁 Project Structure

```
src/
├── animations/
│   └── gsapConfig.js        # GSAP + ScrollTrigger setup, reusable presets
├── components/
│   ├── Button.jsx            # Primary / outline / ghost variants
│   ├── Card.jsx              # Dark card with optional neon border
│   ├── CustomCursor.jsx      # Circular cursor DOM element
│   ├── Footer.jsx            # Site footer
│   ├── Navbar.jsx            # Sticky nav with mobile menu
│   └── SectionHeading.jsx    # Reusable label + title + subtitle block
├── hooks/
│   ├── useCustomCursor.js    # GSAP-powered smooth cursor tracking
│   └── useScrollReveal.js    # Scroll-triggered fade-in-up for sections
├── pages/
│   └── Home.jsx              # Assembles all sections
├── sections/
│   ├── About.jsx             # Stats + brand story
│   ├── Contact.jsx           # Phone, WhatsApp, Google Maps embed
│   ├── Gallery.jsx           # Image grid with hover overlays
│   ├── Hero.jsx              # Full-screen video hero
│   ├── Pricing.jsx           # 3-tier pricing cards
│   └── Testimonials.jsx      # Member review cards
├── utils/
│   ├── constants.js          # All site content / data (easy CMS swap)
│   └── helpers.js            # scrollToSection, whatsappHref, telHref
├── App.jsx                   # Router + layout wrapper
├── index.css                 # Tailwind + global styles + cursor CSS
└── main.jsx                  # React entry point
```

---

## 🎨 Customisation

### Change Gym Info
Edit `src/utils/constants.js` — all text, phone numbers, prices, testimonials, gallery images live here.

### Change Colors
Edit `tailwind.config.js`:
```js
neon: '#39FF14',   // ← change to your brand color
dark: '#0A0A0A',   // ← background
```

### Add a New Section
1. Create `src/sections/YourSection.jsx`
2. Import and add it to `src/pages/Home.jsx`
3. Add a nav link in `src/utils/constants.js → NAV_LINKS`

### Swap the Hero Video
Replace the `src` URL in `src/sections/Hero.jsx`:
```jsx
<video src="YOUR_VIDEO_URL_HERE" ... />
```
For best performance, host the video on a CDN (Cloudinary, Bunny.net, etc.)

---

## 🌐 Deploy to Vercel

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option B — GitHub Integration
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Framework: **Vite** (auto-detected)
5. Click **Deploy** ✅

The included `vercel.json` handles SPA routing automatically.

---

## ⚡ Performance Notes

- Hero video uses `preload="metadata"` + external CDN URL (no bundle impact)
- Gallery images use `loading="lazy"` (native browser lazy load)
- GSAP and React Router are code-split via Vite `manualChunks`
- Google Maps iframe uses `loading="lazy"`
- Custom cursor is disabled on touch devices (`pointer: coarse`)

---

## 🔌 Future Backend Integration

The `utils/constants.js` file is structured to be easily replaced with API calls:
```js
// Today (static):
export const PRICING_PLANS = [ ... ]

// Tomorrow (API):
export async function fetchPricingPlans() {
  const res = await fetch('/api/plans')
  return res.json()
}
```

---

## 📦 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| Vite | 5 | Build tool |
| Tailwind CSS | 3 | Styling |
| GSAP | 3 | Animations & ScrollTrigger |
| React Router | 6 | Routing |

---

Built with ♥ for IronForge Gym, Pune.
"# IronForgeGym" 
