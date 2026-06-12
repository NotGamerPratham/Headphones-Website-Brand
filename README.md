# Sonic Elite

> Redefine Your Soundscape

Premium wireless headphones landing page — a high-conversion, immersive brand experience built for the modern e-commerce landscape.

**Live Site:** [localhost:3000](http://localhost:3000)

---

## Overview

Sonic Elite is a flagship product website designed to showcase and sell premium audio hardware. Every element — from the interactive 3D hero to the seamless cart flow — is engineered to drive engagement, build trust, and convert visitors into customers.

---

## Features

### Immersive Shopping Experience

- **Interactive 3D Hero** — Real-time Three.js product visualization with 360° rotation and dynamic lighting
- **Color Configurator** — See your selected finish applied in real time before adding to cart
- **Exploded View** — Interactive component breakdown that communicates engineering quality
- **Sound Visualization** — Animated waveform and EQ bands that bring audio technology to life

### Conversion Optimized

- **Global Cart** — Slide-out cart modal accessible from any page, with persistent localStorage state
- **Multi-CTA Flow** — Add to Cart buttons in Hero, Product Showcase, and Color Configurator
- **Model Comparison** — Side-by-side feature comparison to help customers choose
- **Social Proof** — Testimonial carousel, star ratings, and review counts
- **Trust Signals** — Badges for warranty, fast charge, Hi-Res Audio, and best seller

### Performance & Reliability

- **Isolated Error Boundaries** — Each section is wrapped independently; a crash never takes down the page
- **Persistent Cart** — Zustand state with localStorage middleware — cart survives refreshes
- **Optimized 3D** — Adaptive DPR, dynamic imports, and lazy loading for the Three.js scene
- **Security Headers** — XSS, content-type, referrer, and permissions policy set globally

### SEO & Discovery

- **JSON-LD Structured Data** — Product schema with aggregate rating for rich search results
- **Full Metadata** — Open Graph, Twitter Cards, canonical URLs, and multi-language keywords
- **Sitemap & Robots** — Automatic sitemap.xml, robots.txt, and manifest.json
- **Semantic HTML** — Clean heading hierarchy and ARIA labels throughout

---

## Tech Stack

| Layer         | Technology                                        |
| ------------- | ------------------------------------------------- |
| Framework     | Next.js 15 (App Router)                           |
| UI            | React 19, Tailwind CSS 4                          |
| 3D            | Three.js, @react-three/fiber, @react-three/drei   |
| Animation     | Framer Motion                                     |
| State         | Zustand (persisted to localStorage)               |
| Icons         | Lucide React                                      |
| Notifications | Sonner                                            |
| Fonts         | Inter (next/font)                                 |

---

## Project Structure

```text
src/
├── app/                  # Pages, layout, providers, global styles
│   ├── layout.tsx        # Root layout with SEO metadata + JSON-LD
│   ├── page.tsx          # Main landing page (all sections)
│   ├── providers.tsx     # Client providers, loading screen, cart modal
│   ├── sitemap.ts        # Dynamic sitemap generation
│   └── globals.css       # Tailwind config, keyframes, utility classes
│
├── components/
│   ├── hero/             # 3D hero, headphones model, particle field
│   ├── product/          # Showcase, gallery, specs, color configurator, comparison
│   ├── audio/            # Sound experience, waveform visualization
│   ├── sections/         # Testimonials, FAQ, cart modal
│   ├── layout/           # Navbar, footer, scroll progress, custom cursor
│   ├── shared/           # ErrorBoundary, AnimatedSection, HeadphonesIllustration
│   └── ui/               # Badge, Button, Input, Dialog primitives
│
├── data/                 # Products, FAQs, testimonials
├── hooks/                # useLocalStorage, useMediaQuery, useMousePosition
├── lib/                  # cn() utility, formatPrice, animation variants
├── store/                # Zustand stores (cart with persistence, wishlist)
└── types/                # TypeScript interfaces
```

---

## Quick Start

```bash
# Install dependencies
npm install

# Development server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint
npm run lint
```

---

## Deployment

Deploy to any platform that supports Next.js (Vercel, Netlify, Cloudflare Pages):

```bash
npm run build
```

The output in `.next/` is ready for serverless or Node.js hosting.

---

## Technical Details

### Architecture

The site uses Next.js 15 **App Router** with static generation (SSG). All page data is pre-rendered at build time. Client components use `"use client"` directives for interactivity — 3D scenes, cart state, animations, and scroll effects.

### 3D Scene

The hero 3D model (`HeadphonesModel.tsx`) is built procedurally using Three.js primitives (torus, cylinder, box, sphere geometries) — no external 3D model files required. The scene uses:

- **Float** from drei for subtle idle hover animation
- **AdaptiveDpr** for performance scaling
- **ContactShadows** for grounded realism
- Dynamic color props passed from the color selector

### State Flow

```text
Cart Store (Zustand + persist)
  ├── addItem()     → Hero, ProductShowcase, ColorConfigurator
  ├── removeItem()  → CartModal
  ├── updateQuantity() → CartModal
  └── clearCart()   → CartModal
      ↓
  localStorage("sonic-cart")
```

### Animation System

- **Scroll-driven:** `useScroll` + `useTransform` for parallax, opacity fades, scale changes
- **In-view triggers:** `useInView` via `AnimatedSection` wrapper for staggered reveals
- **Micro-interactions:** `useSpring` on cursor follower, `useMotionValue` on magnetic buttons

### Image Strategy

All product imagery is rendered as inline SVG illustrations (`HeadphonesIllustration` component) — no external image dependencies. The SVG accepts a `color` prop so the illustration dynamically matches the selected product finish.

---

## Adding Products

### Adding a New Headphone Product

Open `src/data/products.ts` and add a new entry to the `products` array:

```typescript
{
  id: "sonic-elite-compact",
  name: "Sonic Elite Compact",
  tagline: "Big Sound, Small Package",
  description: "Your description here...",
  price: 279,
  originalPrice: 329,    // optional, shows strikethrough
  currency: "USD",
  colors: [
    { name: "Matte Black", hex: "#1a1a1a", image: "", gradient: "from-zinc-800 to-black" },
    { name: "Pearl White", hex: "#f0f0f0", image: "", gradient: "from-zinc-100 to-zinc-200" },
  ],
  specs: {
    driverSize: "35mm Dynamic",
    frequencyResponse: "10Hz - 40kHz",
    impedance: "32Ω",
    sensitivity: "102dB SPL/mW",
    batteryLife: "40 hours",
    chargingTime: "15 min for 3 hours",
    weight: "210g",
    connectivity: "Bluetooth 5.3, USB-C",
    codec: "aptX, AAC, SBC",
    noiseCancellation: "Standard ANC",
    waterResistance: "IPX4",
  },
  features: [
    "Feature one",
    "Feature two",
    "Feature three",
  ],
  images: [],          // add image paths when available
  category: "on-ear",
  rating: 4.7,
  reviewCount: 856,
  inStock: true,
}
```

### Adding Product Images

When you have product photos:

1. Place images in `public/products/` (PNG or WebP recommended)
2. Update the product's `images` array in `src/data/products.ts`:

```typescript
images: [
  "/products/compact-front.png",
  "/products/compact-side.png",
  "/products/compact-detail.png",
],
```

1. To replace the inline SVG illustration with real images:
   - In `ProductShowcase.tsx`: replace `<HeadphonesIllustration>` with `<Image>` from `next/image`
   - In `ColorConfigurator.tsx`: same replacement inside the preview box
   - In `ProductGallery.tsx`: update the `galleryImages` array with `{ src: "/path.png", label: "...", desc: "..." }`
   - In `CartModal.tsx`: replace `<HeadphonesIllustration>` with `<Image>` in the cart item

1. If using external image URLs (CDN, cloud storage), add the domain to `remotePatterns` in `next.config.ts`:

```typescript
images: {
  remotePatterns: [
    { protocol: "https", hostname: "your-cdn.com" },
  ],
},
```

### Adding to Comparison Table

In `src/data/products.ts`, add a `comparisonModels` entry:

```typescript
{
  id: "elite-compact",
  name: "Sonic Elite Compact",
  price: 279,
  specs: {
    driverSize: "35mm Dynamic",
    batteryLife: "40 hours",
    noiseCancellation: "Standard ANC",
    weight: "210g",
    connectivity: "Bluetooth 5.3",
    codec: "aptX, AAC, SBC",
  },
  highlight: "On-the-Go Essential",
}
```

---

## Credits

**Developer:** NotGamerPratham — [notgamerpratham.com](https://notgamerpratham.com)

---

*Sonic Elite is a fictional brand created for demonstration purposes. All product names, descriptions, and specifications are illustrative.*
