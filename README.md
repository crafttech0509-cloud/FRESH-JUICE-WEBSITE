# Fraisea — Strawberry Juice Product Landing Page

A modern, animated luxury strawberry juice landing page built with **React**, **Vite**, and **Framer Motion**.

## Features

- **Scroll-Driven Hero Animation** — Smooth 64-frame WebP `<canvas>` scrubber with sub-frame crossfade blending and zero React re-renders during scroll.
- **4-Act Scroll Storytelling** — Choreographed editorial headlines synced to the hero animation.
- **Auto-Scroll Play Button** — Small floating Play button that hides when pressed, waits 3s, and smoothly auto-scrolls the entire site in under 20 seconds (`5s` Hero → `2.5s` About → `3.8s` Craft & Campaign → `3.2s` Collection → `1.5s` Footer).
- **Parallax Editorial Sections** — Layered **About**, **Craft**, and **2026 Campaign** sections with smooth scroll-linked motion.
- **Interactive Product Collection** — Three signature product cards with an animated quick-view modal, bottle size selector, live pricing, and reservation confirmation.
- **Responsive Design** — Optimized for desktop, tablet, and mobile screens.

## Tech Stack

- React 18
- Vite 6
- Framer Motion
- Lucide React
- CSS Custom Properties (`Playfair Display` + `Plus Jakarta Sans`)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173`).

### Build for Production

```bash
npm run build
npm run preview
```

## License

MIT — feel free to learn from and customize this project.
