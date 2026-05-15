# Portfolio — FWA-Inspired Creative Development

> A **pixel-perfect, award-winning** premium portfolio website inspired by **FWA (Favourite Website Awards)** design language. Built with brutal minimalism, editorial layouts, modular grids, monochrome aesthetic, and ultra-smooth Framer Motion interactions.

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-05F?style=flat-square)
![Lenis](https://img.shields.io/badge/Lenis-1.3-000?style=flat-square)

</div>

---

## Table of Contents

- [Features](#features)
- [Design System](#design-system)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Configuration](#configuration)
- [System Architecture](#system-architecture)
- [Components Overview](#components-overview)
- [Animations & Interactions](#animations--interactions)
- [Responsive Design](#responsive-design)
- [Performance](#performance)
- [Pages & Routes](#pages--routes)
- [Project Stats](#project-stats)
- [License](#license)

---

## Features

### Core Features

- **Sticky Navigation** — Fixed top navbar with smooth collapse on scroll down, reveal on scroll up
- **Fullscreen Sidebar Menu** — Expandable overlay with letter-by-letter stagger animation
- **Hero Project Grid** — Masonry layout with alternating large and small blocks
- **Live Search & Filters** — Filter projects by category, month, year, and keyword
- **Dynamic Project Pages** — Individual detail pages at `/project/[slug]` with SSG
- **Custom Cursor** — Spring-physics circle cursor with magnetic expand on hover
- **Smooth Scrolling** — Lenis-powered buttery scroll experience
- **Scroll Progress Indicator** — Thin progress bar at the top of the viewport
- **Magnetic Buttons** — Buttons that follow cursor with spring physics
- **Editorial Content Blocks** — Magazine-style interview, articles, and community sections
- **Recommendation Grid** — Horizontal card layout with minimal hover effects
- **Dark Footer** — CTA section with social links and contact info

### Design Features

- **Monochrome Aesthetic** — Clean `#f5f5f5` to `#ffffff` backgrounds, `#1d1d1d` dark sections
- **Muted Yellow Accent** — `#d8c66a` used sparingly for highlights
- **Extreme Whitespace** — Generous spacing between all elements
- **Thin Separators** — `rgba(0,0,0,0.08)` border lines throughout
- **Editorial Typography** — Inter font with thin weights and tight tracking
- **Dense Information Hierarchy** — Layered content with clear visual priority

### Animation Features

- **Page Transitions** — Fade + scale via AnimatePresence
- **Section Reveals** — `whileInView` with `opacity: 0 → 1`, `y: 80 → 0`
- **Card Hover** — Scale 1.02, image zoom, dark overlay, text slide-up
- **Navbar Slide** — `y: -100` on scroll down, `y: 0` on scroll up
- **Menu Stagger** — `staggerChildren: 0.06` with letter-by-letter reveal
- **Parallax Images** — Subtle parallax on hero images
- **Custom Cursor** — Spring physics with `damping: 25`, `stiffness: 400`

---

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-primary` | `#f5f5f5` | Main background |
| `bg-white` | `#ffffff` | Card backgrounds |
| `bg-dark` | `#1d1d1d` | Footer, dark sections |
| `border` | `rgba(0,0,0,0.08)` | Separators, dividers |
| `text-primary` | `#111111` | Headings, body text |
| `text-secondary` | `#7a7a7a` | Labels, captions |
| `accent` | `#d8c66a` | Highlights, award dots |

### Typography

- **Heading Font:** Inter / Helvetica Neue / Arial (sans-serif)
- **Body Font:** Inter / Helvetica Neue / Arial (sans-serif)
- **Large Editorial:** `font-weight: 200` (thin), `letter-spacing: -0.03em`
- **Labels:** `font-size: 10px`, `text-transform: uppercase`, `letter-spacing: 0.2em`

### Grid System

- **Desktop:** 12-column grid, `max-width: 1440px`
- **Tablet:** 6-column grid, reduced padding
- **Mobile:** 2-column grid, stacked layout
- **Gap:** `1px` (separator style) or `1.5rem` (card style)

---

## Tech Stack

### Core Framework

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | `16.2.6` | React framework with App Router |
| **React** | `19.2.6` | UI library |
| **TypeScript** | `6.0.3` | Type safety |

### Styling

| Technology | Version | Purpose |
|------------|---------|---------|
| **Tailwind CSS** | `4.3.0` | Utility-first CSS framework |
| **@tailwindcss/postcss** | `4.3.0` | PostCSS integration |
| **tailwind-merge** | `3.6.0` | Intelligent class merging |
| **clsx** | `2.1.1` | Conditional classnames |

### Animations

| Technology | Version | Purpose |
|------------|---------|---------|
| **Framer Motion** | `12.38.0` | Animation library |
| **Lenis** | `1.3.23` | Smooth scroll |

### Icons & Utilities

| Technology | Version | Purpose |
|------------|---------|---------|
| **Lucide React** | `1.16.0` | Icon library |

### Dev Tools

| Technology | Version | Purpose |
|------------|---------|---------|
| **ESLint** | `9.39.4` | Code linting |
| **eslint-config-next** | `16.2.6` | Next.js ESLint config |

---

## Project Structure

```
Portfolio-Framer-Motion-interactions/
├── app/
│   ├── globals.css              # Tailwind imports, design tokens, custom CSS
│   ├── layout.tsx               # Root layout: fonts, metadata, providers
│   ├── page.tsx                 # Home page composition
│   ├── not-found.tsx            # Animated 404 page
│   └── project/
│       └── [slug]/
│           └── page.tsx         # Dynamic project detail page (SSG)
├── components/
│   ├── CustomCursor.tsx         # Spring-physics cursor with magnetic expand
│   ├── EditorialBlock.tsx       # Magazine-style content sections
│   ├── FilterSection.tsx        # Search + category/month/year filters
│   ├── Footer.tsx               # Dark footer with CTA and social links
│   ├── HeroGrid.tsx             # Masonry project grid
│   ├── MagneticButton.tsx       # Button with magnetic hover effect
│   ├── Navbar.tsx               # Sticky nav with scroll hide/reveal
│   ├── ProjectCard.tsx          # Card with image zoom + overlay
│   ├── ProjectDetail.tsx        # Full project page content
│   ├── RecommendationGrid.tsx   # Horizontal card layout
│   ├── ScrollProgress.tsx       # Top scroll progress bar
│   ├── SidebarMenu.tsx          # Fullscreen menu with stagger animation
│   ├── SkeletonCard.tsx         # Loading skeleton placeholder
│   └── SmoothScroll.tsx         # Lenis provider wrapper
├── lib/
│   ├── data.ts                  # Project data, categories, awards
│   └── utils.ts                 # cn() helper (clsx + tailwind-merge)
├── public/
│   └── images/                  # Static assets
├── next.config.mjs              # Next.js configuration
├── postcss.config.mjs           # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies and scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** `18.x` or later
- **npm** `9.x` or later (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/girishlade111/Portfolio-Framer-Motion-interactions.git

# Navigate to project directory
cd Portfolio-Framer-Motion-interactions

# Install dependencies
npm install

# Start development server
npm run dev
```

### Development Server

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

The page auto-updates as you edit files.

---

## Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start development server |
| `build` | `npm run build` | Create production build |
| `start` | `npm run start` | Start production server |
| `lint` | `npm run lint` | Run ESLint |

---

## Configuration

### Next.js (`next.config.mjs`)

```javascript
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },
};
```

### TypeScript (`tsconfig.json`)

- **Target:** ES2017
- **Module:** ESNext (bundler resolution)
- **Strict Mode:** Enabled
- **Path Alias:** `@/*` → `./*`

### PostCSS (`postcss.config.mjs`)

- Uses `@tailwindcss/postcss` for Tailwind CSS 4 integration

### Tailwind CSS 4

- Configured via `app/globals.css` using `@theme` directive
- Custom colors, fonts, and design tokens defined as CSS variables

---

## System Architecture

```mermaid
flowchart TB
    subgraph Client["Client Browser"]
        UI["User Interface"]
        Cursor["Custom Cursor"]
        Scroll["Smooth Scroll (Lenis)"]
    end

    subgraph NextJS["Next.js 16 App Router"]
        Layout["Root Layout<br/>layout.tsx"]
        Home["Home Page<br/>page.tsx"]
        ProjectPage["Project Page<br/>project/[slug]/page.tsx"]
        NotFound["404 Page<br/>not-found.tsx"]
    end

    subgraph Components["Component Layer"]
        Nav["Navbar"]
        Menu["SidebarMenu"]
        Grid["HeroGrid"]
        Card["ProjectCard"]
        Filter["FilterSection"]
        Detail["ProjectDetail"]
        Editorial["EditorialBlock"]
        Recommend["RecommendationGrid"]
        Footer["Footer"]
        CursorComp["CustomCursor"]
        Progress["ScrollProgress"]
        Smooth["SmoothScroll"]
        Magnetic["MagneticButton"]
        Skeleton["SkeletonCard"]
    end

    subgraph Data["Data Layer"]
        ProjectsDB["lib/data.ts<br/>10 Projects"]
        Utils["lib/utils.ts<br/>cn() helper"]
    end

    subgraph Animation["Animation Engine"]
        FM["Framer Motion"]
        Lenis["Lenis Smooth Scroll"]
        Springs["Spring Physics"]
        Stagger["Stagger Animations"]
        Parallax["Parallax Effects"]
    end

    subgraph Styling["Styling Layer"]
        Tailwind["Tailwind CSS 4"]
        CSS["globals.css<br/>Design Tokens"]
        Fonts["Inter (Google Fonts)"]
    end

    UI --> Layout
    Layout --> Home
    Layout --> ProjectPage
    Layout --> NotFound

    Home --> Nav
    Home --> Grid
    Home --> Filter
    Home --> Editorial
    Home --> Recommend
    Home --> Footer

    ProjectPage --> Nav
    ProjectPage --> Detail
    ProjectPage --> Recommend
    ProjectPage --> Footer

    Grid --> Card
    Recommend --> Card
    Filter --> ProjectsDB
    Grid --> ProjectsDB
    Detail --> ProjectsDB

    Nav --> Menu
    Menu --> Magnetic
    Footer --> Magnetic

    Components --> FM
    Components --> Tailwind
    Smooth --> Lenis
    CursorComp --> Springs
    Menu --> Stagger
    Card --> Parallax

    Tailwind --> CSS
    Layout --> Fonts
```

---

## Components Overview

### Navigation Components

| Component | File | Description |
|-----------|------|-------------|
| **Navbar** | `components/Navbar.tsx` | Fixed top nav with scroll hide/reveal, search expand, hamburger menu |
| **SidebarMenu** | `components/SidebarMenu.tsx` | Fullscreen overlay with letter-by-letter stagger animation |

### Content Components

| Component | File | Description |
|-----------|------|-------------|
| **HeroGrid** | `components/HeroGrid.tsx` | Masonry grid with alternating large/small project cards |
| **ProjectCard** | `components/ProjectCard.tsx` | Card with image zoom, dark overlay, text slide-up on hover |
| **ProjectDetail** | `components/ProjectDetail.tsx` | Full project page: hero, stats, sections, timeline, sticky sidebar |
| **EditorialBlock** | `components/EditorialBlock.tsx` | Magazine-style interview, articles grid, community comments |
| **RecommendationGrid** | `components/RecommendationGrid.tsx` | Horizontal card layout with thumbnails |
| **FilterSection** | `components/FilterSection.tsx` | Live filtering by category, month, year, and search |

### UI Components

| Component | File | Description |
|-----------|------|-------------|
| **CustomCursor** | `components/CustomCursor.tsx` | Spring-physics circle cursor with magnetic expand |
| **ScrollProgress** | `components/ScrollProgress.tsx` | Top scroll progress bar |
| **MagneticButton** | `components/MagneticButton.tsx` | Button with magnetic hover effect |
| **SmoothScroll** | `components/SmoothScroll.tsx` | Lenis provider wrapper |
| **SkeletonCard** | `components/SkeletonCard.tsx` | Loading skeleton placeholder |
| **Footer** | `components/Footer.tsx` | Dark footer with CTA and social links |

---

## Animations & Interactions

### Framer Motion Variants

```typescript
// Section reveal
initial={{ opacity: 0, y: 80 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}

// Card hover
whileHover={{ scale: 1.02 }}
transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }

// Menu stagger
staggerChildren: 0.06
delayChildren: 0.2

// Navbar slide
animate={{ y: hidden ? -100 : 0 }}
transition={{ duration: 0.3, ease: 'easeInOut' }
```

### Custom Cursor Physics

```typescript
// Spring configuration
springConfig = { damping: 25, stiffness: 400 }

// Cursor expand on hover
animate={{ width: isHovering ? 64 : 12, height: isHovering ? 64 : 12 }}
transition={{ type: 'spring', damping: 20, stiffness: 300 }}
```

### Lenis Smooth Scroll

```typescript
duration: 1.2
easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
touchMultiplier: 2
infinite: false
```

---

## Responsive Design

### Breakpoints

| Breakpoint | Width | Grid Columns | Behavior |
|------------|-------|--------------|----------|
| **Mobile** | `< 768px` | 2 columns | Stacked layout, hamburger menu |
| **Tablet** | `768px - 1024px` | 6 columns | Reduced cards per row |
| **Desktop** | `> 1024px` | 12 columns | Full dense editorial grid |

### Responsive Features

- **Navbar:** Collapses to hamburger on mobile
- **Hero Grid:** Single column on mobile, 2 columns on tablet, 3 columns on desktop
- **Project Cards:** Full width on mobile, side-by-side on desktop
- **Filter Section:** Stacked on mobile, horizontal on desktop
- **Editorial Block:** Single column on mobile, 12-column grid on desktop
- **Footer:** Single column on mobile, 4-column grid on desktop

---

## Performance

### Optimizations

- **Next.js Image** — Automatic image optimization with lazy loading
- **Static Generation** — Project pages pre-rendered with `generateStaticParams`
- **Dynamic Imports** — Heavy components loaded on demand
- **Font Optimization** — Inter font with `display: swap`
- **Minimal Bundle** — Tree-shaking with ES modules

### Lighthouse Targets

| Metric | Target |
|--------|--------|
| **Performance** | 90+ |
| **Accessibility** | 90+ |
| **Best Practices** | 90+ |
| **SEO** | 90+ |

---

## Pages & Routes

| Route | Type | Description |
|-------|------|-------------|
| `/` | Static | Home page with hero grid, filters, editorial, recommendations |
| `/project/[slug]` | SSG | Dynamic project detail page (10 pre-rendered) |
| `/404` | Static | Animated not-found page |

### Pre-rendered Project Pages

- `/project/aurora-dashboard`
- `/project/nebula-ecommerce`
- `/project/synth-identity`
- `/project/echo-social`
- `/project/flux-motion`
- `/project/void-photography`
- `/project/pulse-health`
- `/project/arc-architecture`
- `/project/cipher-security`
- `/project/wave-music`

---

## Project Stats

| Metric | Value |
|--------|-------|
| **Total Components** | 14 |
| **Total Pages** | 12 (10 project + home + 404) |
| **Total Projects** | 10 |
| **Lines of Code** | ~2,500+ |
| **Dependencies** | 8 production, 6 dev |
| **Bundle Size** | Optimized with tree-shaking |
| **Build Time** | ~12 seconds |
| **TypeScript** | 100% typed |

---

## License

This project is licensed under the **ISC License**.

---

<div align="center">

**Built with precision by [Girish Lade](https://github.com/girishlade111)**

[GitHub](https://github.com/girishlade111) · [LinkedIn](https://linkedin.com) · [Twitter](https://twitter.com)

</div>
