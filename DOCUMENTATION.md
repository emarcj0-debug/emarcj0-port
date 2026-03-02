# 📄 Project Documentation

## Jay Marc C. Merilo — Personal Portfolio Website

> A modern, dark-themed, single-page portfolio website showcasing projects, skills, experience, and education. Built with React and enriched with motion-driven UI interactions.

---

## 📌 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack & Dependencies](#2-tech-stack--dependencies)
3. [Design Methodology](#3-design-methodology)
4. [Architecture & Project Structure](#4-architecture--project-structure)
5. [Component Breakdown](#5-component-breakdown)
6. [Styling Approach](#6-styling-approach)
7. [Animation & Motion System](#7-animation--motion-system)
8. [Color System & Design Tokens](#8-color-system--design-tokens)
9. [Typography](#9-typography)
10. [Responsive Design](#10-responsive-design)
11. [Deployment](#11-deployment)
12. [Getting Started](#12-getting-started)

---

## 1. Project Overview

| Field            | Detail                                           |
| ---------------- | ------------------------------------------------ |
| **Project Name** | Portfolio                                        |
| **Version**      | 0.1.0                                            |
| **Author**       | Jay Marc C. Merilo                               |
| **Role**         | UI/UX Designer & Front-End Developer             |
| **Type**         | Single-Page Application (SPA)                    |
| **Framework**    | React 19 (Create React App)                      |
| **Deployment**   | Netlify                                          |
| **Repository**   | `emarcj0-debug/emarcj0-port` (GitHub)            |
| **Live URL**     | https://jay-marc-merilo-portfolio.netlify.app/   |

---

## 2. Tech Stack & Dependencies

### Core Framework

| Package          | Version   | Purpose                              |
| ---------------- | --------- | ------------------------------------ |
| `react`          | ^19.2.4   | UI component library                 |
| `react-dom`      | ^19.2.4   | DOM rendering for React              |
| `react-scripts`  | 5.0.1     | Create React App build toolchain     |

### Animation & Motion

| Package                 | Version   | Purpose                                    |
| ----------------------- | --------- | ------------------------------------------ |
| `framer-motion`         | ^12.34.3  | Declarative animations, scroll-linked motion, transitions |
| `lenis`                 | ^1.3.17   | Smooth scroll engine (replaces native scroll) |
| `react-type-animation`  | ^3.2.0    | Typewriter / typing text effect            |

### UI Utilities

| Package          | Version   | Purpose                                  |
| ---------------- | --------- | ---------------------------------------- |
| `react-icons`    | ^5.5.0    | Icon library (Feather, Font Awesome, etc.) |
| `react-scroll`   | ^1.9.3    | Smooth anchor-link scrolling & scroll spy |

### Services

| Package            | Version   | Purpose                                  |
| ------------------ | --------- | ---------------------------------------- |
| `@emailjs/browser` | ^4.4.1    | Client-side email sending for the contact form |

### CSS Framework

> **None.** This project does **not** use Tailwind CSS, Bootstrap, Material UI, or any CSS framework. All styling is **hand-written custom CSS** using CSS Custom Properties (CSS Variables), Flexbox, and CSS Grid.
>
> *Note:* Tailwind CSS is listed in the Skills section of the portfolio as a known skill, but it is **not installed** or used in this project's codebase.

---

## 3. Design Methodology

### 3.1 Overall Design Approach

| Aspect                   | Method Used                                               |
| ------------------------ | --------------------------------------------------------- |
| **Design System**        | Custom design tokens via CSS Variables (`:root`)          |
| **Styling Method**       | Hand-written vanilla CSS with BEM-like naming conventions |
| **Layout System**        | CSS Flexbox + CSS Grid                                    |
| **Component Pattern**    | Component-scoped CSS files (one `.css` per `.js`)         |
| **CSS Framework**        | None — fully custom                                       |
| **Responsive Strategy**  | Mobile-first with `@media` breakpoints                    |
| **Animation Framework**  | Framer Motion (declarative, scroll-aware)                 |
| **Scroll Behavior**      | Lenis smooth scroll engine                                |

### 3.2 UI/UX Design Patterns

| Pattern                       | Description                                                                 |
| ----------------------------- | --------------------------------------------------------------------------- |
| **Dark Theme**                | Deep navy/purple background (`#0c0a1a`) with light text for high contrast   |
| **Glassmorphism**             | `.glass` class applies `backdrop-filter: blur(12px)` with semi-transparent backgrounds on cards |
| **Gradient Accents**          | Purple gradient (`#7c6aef → #b06aef`) used on buttons, headings, and accents |
| **Scroll-linked Grid**        | Animated SVG-like grid lines that fade in/out as sections enter the viewport (via `ScrollGrid` component) |
| **Flickering Text Effect**    | Custom per-character animation with random delays and glow (via `FlickerText` component) |
| **Typing Animation**          | Hero section features rotating typewriter text                              |
| **Custom Cursor**             | Custom dot + ring cursor that reacts to hoverable elements                  |
| **Ambient Background**        | Floating gradient orbs with noise texture overlay                           |
| **Particle System**           | Canvas-based floating particles with mouse-reactive connections             |
| **Sidebar Navigation**        | Desktop: fixed left sidebar with scroll-spy active states; Mobile: hamburger overlay |
| **Motion-driven Reveals**     | All sections animate in on scroll using `useInView` + Framer Motion        |
| **Status Indicator**          | Animated pulsing green dot ("Available for new opportunities")              |

### 3.3 Design Philosophy

- **Motion as communication** — Animations are intentional, not decorative. They guide the user's eye and provide feedback.
- **User-first approach** — Accessibility (semantic HTML, `aria-label`, `noscript` fallback) and responsive layouts across all devices.
- **Typographic hierarchy** — Massive display headings (up to `8rem`) with outlined/accent variants create a bold, editorial feel.
- **Minimal color palette** — A focused purple accent against a dark background avoids visual clutter.

---

## 4. Architecture & Project Structure

```
portfolio/
├── public/                         # Static assets served as-is
│   ├── index.html                  # HTML entry point
│   ├── manifest.json               # PWA manifest
│   ├── favicon.ico                 # Favicon
│   ├── _redirects                  # Netlify SPA redirect rules
│   ├── Merilo, Jay Marc C.pdf      # Downloadable CV
│   └── *.png                       # Project screenshot images
│
├── src/
│   ├── index.js                    # React entry point (ReactDOM.createRoot)
│   ├── index.css                   # Global styles, CSS variables, resets, utilities
│   ├── App.js                      # Root component — assembles all sections + Lenis
│   ├── App.css                     # App-level layout styles
│   │
│   └── components/                 # All UI components (each with its own .css file)
│       ├── Navbar.js / .css        # Sidebar (desktop) + hamburger menu (mobile)
│       ├── Hero.js / .css          # Hero/landing section with typing animation
│       ├── About.js / .css         # About me section with capability cards carousel
│       ├── Experience.js / .css    # Work experience timeline
│       ├── Projects.js / .css      # Project showcase with gallery modal
│       ├── Skills.js / .css        # Tech stack / expertise grid
│       ├── Education.js / .css     # Education, certifications, languages
│       ├── Contact.js / .css       # Contact form + info cards
│       ├── Footer.js / .css        # Footer with nav links and socials
│       ├── ScrollGrid.js           # Scroll-animated grid line background (no CSS file — inline styles)
│       ├── FlickerText.js / .css   # Character-by-character flicker animation
│       ├── CustomCursor.js / .css  # Custom cursor with hover detection
│       ├── Loader.js / .css        # Loading screen with progress bar
│       ├── AmbientBackground.js/.css # Floating gradient orbs + noise overlay
│       └── ParticlesBackground.js/.css # Canvas particle system
│
├── build/                          # Production build output (generated by `npm run build`)
├── package.json                    # Project metadata & dependencies
├── package-lock.json               # Locked dependency tree
└── README.md                       # Basic readme
```

### Design Pattern: **Component-Scoped Architecture**

Each visual section of the page is an independent React component with its own co-located CSS file. There is no global state management library (Redux, Zustand, etc.) — the app uses React's built-in `useState`, `useEffect`, `useRef`, and `useCallback` hooks for local state.

---

## 5. Component Breakdown

| Component              | Role                                                                 | Key Libraries Used                          |
| ---------------------- | -------------------------------------------------------------------- | ------------------------------------------- |
| `App`                  | Root shell; initializes Lenis smooth scroll; composes all sections    | `lenis`                                     |
| `Navbar`               | Desktop sidebar + mobile hamburger; scroll-spy active link tracking  | `framer-motion`, `react-scroll`, `react-icons` |
| `Hero`                 | Landing/hero area; typing animation; CTA buttons; social links       | `framer-motion`, `react-type-animation`, `react-scroll`, `react-icons` |
| `About`                | Bio, capabilities carousel (mobile swipe), personal info cards       | `framer-motion`, `react-icons`              |
| `Experience`           | Work history cards with tags                                         | `framer-motion`, `react-icons`              |
| `Projects`             | Project cards; fullscreen gallery modal with Lenis scroll             | `framer-motion`, `lenis`, `react-icons`     |
| `Skills`               | Tech stack grid organized by category                                | `framer-motion`, `react-icons`              |
| `Education`            | Degree info, certifications list, language proficiency bars           | `framer-motion`, `react-icons`              |
| `Contact`              | Contact form + info cards + social links                             | `framer-motion`, `react-icons`              |
| `Footer`               | Navigation links, social links, branding                             | `react-scroll`, `react-icons`               |
| `ScrollGrid`           | Decorative: scroll-linked grid lines with directional fade masks     | `framer-motion` (`useScroll`, `useTransform`) |
| `FlickerText`          | Decorative: per-character staggered flicker-in animation with glow   | `framer-motion`                             |
| `CustomCursor`         | UX: custom dot + ring cursor; enlarges on hoverable elements         | None (vanilla JS events)                    |
| `Loader`               | UX: initial loading screen with animated logo + progress bar         | `framer-motion`                             |
| `AmbientBackground`    | Decorative: CSS-only floating gradient orbs + noise texture          | None (CSS only)                             |
| `ParticlesBackground`  | Decorative: Canvas-based floating particles with line connections    | None (Canvas API)                           |

---

## 6. Styling Approach

### Method: **Vanilla CSS with CSS Custom Properties**

- **No CSS preprocessor** (no Sass/LESS)
- **No CSS-in-JS** (no styled-components / Emotion)
- **No utility framework** (no Tailwind / Bootstrap)

### File Organization

- **`index.css`** — Global resets, CSS custom properties (`:root`), font imports, scrollbar styling, reusable utility classes (`.container`, `.glass`, `.btn-primary`, `.btn-outline`, `.tag`, `.section-label`, `.section-big-title`, `.section-description`), and the `ScrollGrid` CSS variants.
- **`App.css`** — Minimal layout for the root `.App` container.
- **`[Component].css`** — Component-specific styles, co-located next to their `.js` file.

### Naming Convention

Follows a **BEM-like (Block Element Modifier)** convention:
```
.hero                         /* Block */
.hero-container               /* Block-Element */
.hero-content                 /* Block-Element */
.hero-headline                /* Block-Element */
.hero-big-text                /* Block-Element */
.hero-big-solid               /* Element variant */
.hero-big-outline             /* Element variant */
.hero-big-accent              /* Element variant */
```

### Reusable CSS Classes

| Class                 | Purpose                                                  |
| --------------------- | -------------------------------------------------------- |
| `.container`          | Centered max-width wrapper (`1200px`)                    |
| `.glass`              | Glassmorphism effect (blur + semi-transparent bg + border) |
| `.btn-primary`        | Gradient-filled CTA button with hover shine effect       |
| `.btn-outline`        | Ghost/outline button with hover glow                     |
| `.tag`                | Pill-shaped tag/chip                                     |
| `.section-label`      | Small monospace section label with decorative line        |
| `.section-big-title`  | Massive bold heading (up to 8rem) with accent variants   |
| `.section-description`| Centered paragraph under section headings                |
| `.clickable`          | Marker class for custom cursor hover detection           |

---

## 7. Animation & Motion System

### Framer Motion

Used across **every section** for:

| Technique                  | Implementation                                                         |
| -------------------------- | ---------------------------------------------------------------------- |
| **Scroll-triggered reveals** | `useInView` hook + conditional `animate` prop                        |
| **Staggered entrances**    | Incremental `delay` values on sibling elements                         |
| **Scroll-linked parallax** | `useScroll` + `useTransform` (used in `ScrollGrid`)                    |
| **Page transitions**       | `AnimatePresence` + `exit` props (Loader, mobile menu, project gallery)|
| **Hover micro-interactions** | `whileHover` prop on cards, buttons, and skill chips                 |
| **Spring physics**         | `type: 'spring'` transitions on mobile menu overlay                    |

### Lenis Smooth Scroll

Initialized in `App.js` with:
- `duration: 1.2` — scroll animation duration
- `easing: exponential ease-out` — custom easing curve
- `smoothWheel: true` — intercepts native wheel events
- `touchMultiplier: 2` — enhanced touch scroll speed

Also used **independently** inside the `Projects` gallery modal for smooth scrolling within the overlay.

### Custom Animations

| Animation          | Where                | Method                                     |
| ------------------ | -------------------- | ------------------------------------------ |
| Flicker text       | Section headings     | Per-character opacity keyframes + text-shadow glow |
| Typing effect      | Hero section         | `react-type-animation` library             |
| Status pulse       | Hero "Available" dot | CSS `@keyframes statusPulse`               |
| Loading bar        | Loader               | Framer Motion `width: 0% → 100%`          |
| Cursor ring        | Global               | CSS transitions following mouse position   |
| Gradient orbs      | Background           | CSS `@keyframes` floating animation        |
| Particle system    | Background           | Canvas API with `requestAnimationFrame`    |

---

## 8. Color System & Design Tokens

All colors are defined as CSS Custom Properties in `:root` (`index.css`):

### Backgrounds

| Variable            | Value        | Usage                            |
| ------------------- | ------------ | -------------------------------- |
| `--bg-primary`      | `#0c0a1a`    | Page background                  |
| `--bg-secondary`    | `#110f24`    | Alternate section background     |
| `--bg-tertiary`     | `#1a1735`    | Elevated surface                 |
| `--bg-card`         | `#14122a`    | Card background                  |
| `--bg-card-hover`   | `#1c1940`    | Card hover state                 |

### Text

| Variable            | Value        | Usage                            |
| ------------------- | ------------ | -------------------------------- |
| `--text-primary`    | `#e8e6f0`    | Main body text                   |
| `--text-secondary`  | `#9d9bb8`    | Secondary / muted text           |
| `--text-muted`      | `#6b6985`    | Very subtle text                 |

### Accents

| Variable              | Value                                       | Usage                    |
| --------------------- | ------------------------------------------- | ------------------------ |
| `--accent-primary`    | `#7c6aef`                                   | Primary purple           |
| `--accent-secondary`  | `#9b8df7`                                   | Lighter purple           |
| `--accent-gradient`   | `linear-gradient(135deg, #7c6aef, #b06aef)` | Buttons, highlights      |
| `--accent-glow`       | `rgba(124, 106, 239, 0.15)`                 | Hover glow effects       |

### Semantic Colors

| Variable    | Value       | Usage                       |
| ----------- | ----------- | --------------------------- |
| `--gold`    | `#f59e0b`   | Decorative accent           |
| `--green`   | `#10b981`   | Status indicators, success  |
| `--purple`  | `#9b6aef`   | Alt purple accent           |
| `--pink`    | `#ec4899`   | Decorative accent           |
| `--cyan`    | `#06b6d4`   | Decorative accent           |

### Borders

| Variable          | Value                          |
| ----------------- | ------------------------------ |
| `--border-color`  | `rgba(255, 255, 255, 0.06)`    |
| `--border-hover`  | `rgba(124, 106, 239, 0.3)`    |

---

## 9. Typography

### Font Stack

| Font               | Weight Range    | Usage                                     |
| ------------------ | --------------- | ----------------------------------------- |
| **Inter**          | 300–900         | Body text, buttons, descriptions          |
| **Space Grotesk**  | 400–700         | Section headings, hero headline           |
| **JetBrains Mono** | 400–700         | Monospace: labels, tags, typing animation |

All fonts are loaded from **Google Fonts** via `@import url(...)` in `index.css`.

### Type Scale

| Element               | Size                              | Weight |
| --------------------- | --------------------------------- | ------ |
| Section big title      | `clamp(3.5rem, 10vw, 8rem)`     | 900    |
| Section title          | `clamp(2rem, 5vw, 3.5rem)`      | 700    |
| Hero subtitle          | `clamp(0.85rem, 1.8vw, 1.1rem)` | 600    |
| Body / description     | `1.05rem`                        | 400    |
| Section label          | `0.75rem`                        | 600    |
| Tags                   | `0.8rem`                         | 500    |
| Status text            | `0.78rem`                        | 500    |

---

## 10. Responsive Design

### Strategy: **Desktop-first with mobile overrides**

The sidebar navigation is designed for desktop and hidden on mobile (replaced by a hamburger menu). Media queries handle breakpoints:

| Breakpoint        | Behavior                                               |
| ----------------- | ------------------------------------------------------ |
| `> 1024px`        | Desktop sidebar visible; full grid layouts             |
| `≤ 1024px`        | Sidebar hidden; mobile top bar + hamburger overlay     |
| `≤ 768px`         | Reduced section padding; smaller font sizes; stacked layouts |

### Mobile-Specific Features

- **Touch carousel** — About section capabilities become a swipeable carousel on mobile with auto-advance
- **Hamburger menu** — Full-screen animated overlay with spring physics
- **Responsive typography** — `clamp()` used extensively for fluid type scaling
- **Touch-optimized** — Custom cursor disabled on touch devices (`ontouchstart` detection)

---

## 11. Deployment

| Platform    | Configuration                                          |
| ----------- | ------------------------------------------------------ |
| **Netlify** | Auto-deployed from GitHub (`main` branch)              |
| **Redirects** | `public/_redirects` with `/* /index.html 200` for SPA routing |
| **Build**   | `npm run build` → outputs to `build/` directory        |

---

## 12. Getting Started

### Prerequisites

- **Node.js** (v16 or higher recommended)
- **npm** (v8+)

### Installation

```bash
# Clone the repository
git clone https://github.com/emarcj0-debug/emarcj0-port.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

Output is generated in the `build/` directory, ready for deployment.

---

## Summary

| Aspect              | What's Used                                                        |
| -------------------- | ------------------------------------------------------------------ |
| **Framework**        | React 19 (Create React App)                                       |
| **CSS Method**       | Hand-written vanilla CSS with CSS Custom Properties (design tokens)|
| **CSS Framework**    | ❌ None (no Tailwind, Bootstrap, or Material UI)                   |
| **CSS Preprocessor** | ❌ None (no Sass/LESS)                                             |
| **CSS-in-JS**        | ❌ None (no styled-components/Emotion)                             |
| **Animation**        | Framer Motion + Lenis + CSS Keyframes + Canvas API                 |
| **State Management** | React built-in hooks (`useState`, `useEffect`, `useRef`)           |
| **Icons**            | react-icons (Feather Icons, Font Awesome, Simple Icons)            |
| **Design Style**     | Dark theme, glassmorphism, gradient accents, motion-driven UI      |
| **Typography**       | Inter + Space Grotesk + JetBrains Mono (Google Fonts)              |
| **Deployment**       | Netlify (auto-deploy from GitHub)                                  |
