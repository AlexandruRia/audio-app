# The Cinematic Library — Next.js Template

AI-powered audiobook conversion landing page, built with Next.js 14, TypeScript, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
cinematic-library/
├── app/
│   ├── globals.css       # Global styles, Tailwind directives, font imports
│   ├── layout.tsx        # Root layout with dark mode + metadata
│   └── page.tsx          # Home page — assembles all sections
├── components/
│   ├── Header.tsx        # Sticky top nav with logo and CTA button
│   ├── Hero.tsx          # Full-height hero with book image and player card
│   ├── Features.tsx      # Bento-grid feature showcase (4 cards)
│   ├── Testimonials.tsx  # Two-column testimonial cards
│   ├── Pricing.tsx       # Free vs Premium pricing tiers
│   ├── CTA.tsx           # Final call-to-action banner
│   └── Footer.tsx        # 4-column footer with links
├── tailwind.config.ts    # Custom color palette (Material Design tokens)
├── next.config.ts        # Image domains config
└── tsconfig.json
```

## Tech Stack

- **Next.js 14** — App Router
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling with custom Material Design color tokens
- **Google Fonts** — Noto Serif + Inter
- **Material Symbols** — Icon font

## Customization

### Colors
All colors are defined as custom Tailwind tokens in `tailwind.config.ts`. They follow Material Design 3 naming conventions (`surface`, `on-surface`, `primary`, `secondary`, etc.).

### Fonts
Fonts are loaded via Google Fonts in `app/layout.tsx` and `app/globals.css`. To change fonts, update both files and the `fontFamily` config in `tailwind.config.ts`.

### Content
Each section is a standalone component in `/components`. Update text, images, and data arrays directly in each file.
