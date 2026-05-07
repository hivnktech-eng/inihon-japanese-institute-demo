# GEMINI.md — iNihon Japanese Language Institute

## Project Context, Architecture Rulebook & AI Development Guide

> This file is the authoritative system guide for all AI coding assistants (Gemini CLI, Claude Code, Cursor, etc.) working on this project. It documents the **actual implemented architecture** based on deep analysis of the codebase — not assumptions.

---

# Project Overview

**iNihon Japanese Language Institute** is a Japanese-language school marketing and enrollment website. It is a fully frontend-only, single-brand marketing application with no authentication, no CMS, and no backend. All content is centralized in a single typed data file.

| Property              | Value                                                            |
| --------------------- | ---------------------------------------------------------------- |
| **Application Type**  | Static marketing website + SPA                                   |
| **Primary Purpose**   | Course discovery, enrollment lead generation, brand storytelling |
| **Audience**          | International students seeking Japanese language education       |
| **Deployment Target** | Vercel (inferred from metadata)                                  |
| **Runtime**           | Next.js App Router, server components where applicable           |

### Tech Stack (Exact Versions)

| Library              | Version       | Role                       |
| -------------------- | ------------- | -------------------------- |
| Next.js              | 16.2.5        | Framework, App Router, SSG |
| React                | 19.2.4        | UI runtime                 |
| TypeScript           | ^5            | Type safety                |
| Tailwind CSS         | ^4 (v4 alpha) | Utility styling            |
| Framer Motion        | ^12.38.0      | Animations                 |
| Lucide React         | ^1.14.0       | Iconography                |
| clsx                 | ^2.1.1        | Conditional classnames     |
| tailwind-merge       | ^3.5.0        | Class deduplication        |
| @tailwindcss/postcss | ^4            | PostCSS integration        |

> **Important:** Tailwind CSS v4 is in use. This version uses `@theme {}` blocks in CSS rather than a `tailwind.config.js`. Do not generate a `tailwind.config.ts` or `tailwind.config.js` file. All theme customization lives in `src/styles/globals.css`.

---

# Architecture

## Frontend Architecture

This is a Next.js App Router application with a clean feature-based section structure. It renders as a single long-scroll home page (all sections stacked) plus a blog sub-route.

```
src/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, Navbar, Footer, ChatWidget
│   ├── page.tsx            # Home page: assembles all section components in order
│   └── blog/
│       ├── page.tsx        # Blog listing — SSG, no pagination
│       └── [id]/page.tsx   # Blog post detail — dynamic route, SSG
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Fixed scroll-aware nav, active section tracking
│   │   └── Footer.tsx      # 4-col footer with newsletter input
│   ├── chat/
│   │   └── ChatWidget.tsx  # Fixed-position mock chatbot (rule-based, no AI)
│   └── ui/
│       ├── Button.tsx      # Motion-enabled polymorphic button
│       ├── Container.tsx   # max-w-7xl responsive wrapper
│       └── SectionHeading.tsx  # Animated section title + subtitle + accent bar
├── sections/               # One file per home page section (all "use client")
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Courses.tsx
│   ├── Process.tsx
│   ├── Testimonials.tsx
│   ├── Team.tsx
│   ├── Gallery.tsx
│   ├── FAQ.tsx
│   ├── CTA.tsx
│   └── Contact.tsx
├── data/
│   └── data.ts             # Single source of truth — all content lives here
├── hooks/
│   └── useActiveSection.ts # IntersectionObserver-style scroll tracker (manual)
├── types/
│   └── index.ts            # Full TypeScript interface tree for InstituteData
├── utils/
│   └── cn.ts               # clsx + tailwind-merge helper
└── styles/
    └── globals.css         # Tailwind v4 @theme definitions + base styles
```

## Backend Architecture

**There is no backend.** This is intentional. All data is static.

- No API routes (`/api/`)
- No database connections
- No authentication layer
- Form submissions and chat use simulated async delays (`setTimeout`)
- Blog posts are programmatically generated using `Array.from({ length: 20 })`

Any future backend integration should be added as Next.js API routes or server actions, not mixed into client components.

## State Management

No global state library is used. State is entirely local React state (`useState`) at the component level:

| Component      | State                                                   |
| -------------- | ------------------------------------------------------- |
| `Navbar`       | `isOpen` (mobile menu), `isScrolled` (scroll detection) |
| `Testimonials` | `activeIndex` (current slide)                           |
| `Gallery`      | `selectedImage` (lightbox), `activeCategory` (filter)   |
| `FAQ`          | `openId` (accordion)                                    |
| `Contact`      | `isSubmitting`, `isSuccess` (form)                      |
| `ChatWidget`   | `isOpen`, `messages[]`, `inputText`, `isTyping`         |

No Zustand, Redux, Context API, or TanStack Query is used. This is appropriate for a static marketing site.

## Data Flow

```
data/data.ts (InstituteData typed singleton)
    ↓ imported directly into
sections/*.tsx + components/layout/*.tsx + app/blog/*.tsx
    ↓ rendered as
Static HTML at build time (SSG) or hydrated client components
```

All sections import `{ instituteData }` from `../data/data`. There is no prop drilling; sections consume data directly. This is acceptable at this scale but would need to change if multi-tenancy or CMS integration is added.

## Routing

| Route        | Type | Description                          |
| ------------ | ---- | ------------------------------------ |
| `/`          | SSG  | Home page (10 sections)              |
| `/blog`      | SSG  | Blog listing (20 programmatic posts) |
| `/blog/[id]` | SSG  | Blog post detail with related posts  |

There are footer links to `/visa`, `/privacy`, and `/terms` but **these pages do not exist**. They will 404.

---

# UI System

## Design Tokens (Tailwind v4 `@theme`)

Defined in `src/styles/globals.css`:

```css
@theme {
  --color-primary: #1a365d; /* Deep navy blue */
  --color-primary-foreground: #ffffff;
  --color-secondary: #2b6cb0; /* Mid blue */
  --color-accent: #ed8936; /* Orange (defined but barely used) */
}
```

**Critical Note:** `--color-accent` (`#ed8936`) is defined but almost never used in the actual UI. The secondary color (`#2b6cb0`) serves the role of accent in practice. This is a design inconsistency that should be resolved.

## Typography System

Two Google Fonts loaded via `next/font`:

| Font   | Variable        | Usage                                               |
| ------ | --------------- | --------------------------------------------------- |
| Inter  | `--font-inter`  | Body text, default `font-inter` via `body` class    |
| Outfit | `--font-outfit` | Headings, applied with `font-outfit` Tailwind class |

Scale in use (approximate, not formally defined):

- `text-sm` (14px) — labels, captions, card metadata
- `text-base` (16px) — body copy
- `text-lg` (18px) — subheadings
- `text-xl` (20px) — card titles
- `text-2xl` (24px) — section subtitles
- `text-3xl`/`text-4xl` — section headings
- `text-5xl`/`text-6xl`/`text-7xl` — hero heading

**There is no formal typographic scale or spacing scale defined.** Values are applied ad hoc throughout sections. This is a source of visual inconsistency.

## Color System

| Token         | Hex               | Usage                                                              |
| ------------- | ----------------- | ------------------------------------------------------------------ |
| `primary`     | `#1a365d`         | Headings, navbar background (on scroll), footer, CTA bg, hero text |
| `secondary`   | `#2b6cb0`         | CTAs, active states, links, icon accents, popular badges           |
| `accent`      | `#ed8936`         | Defined but unused — available for differentiation                 |
| Grays         | Tailwind defaults | `gray-50`, `gray-100`, `gray-200`, `gray-600`, `gray-500`          |
| Success       | `green-500`       | CheckCircle icons                                                  |
| Warning/Stars | `yellow-400`      | Testimonial stars                                                  |
| Error         | `red-500`         | Chat notification dot                                              |

## Styling Architecture

- **Tailwind CSS v4** with PostCSS — no `tailwind.config.js`
- One global utility class: `.glass` (white rgba blur card)
- `cn()` utility (clsx + tailwind-merge) used consistently for conditional classes
- No CSS modules, no styled-components, no CSS-in-JS
- No custom Tailwind plugins defined

## Animation System

Framer Motion v12 is the only animation library. Patterns in use:

| Pattern                                         | Used In                                   |
| ----------------------------------------------- | ----------------------------------------- |
| `initial/whileInView/viewport={{ once: true }}` | All sections (scroll reveal)              |
| `initial/animate` (page entry)                  | Hero section                              |
| `AnimatePresence + mode="wait"`                 | Testimonials slide, ChatWidget open/close |
| `AnimatePresence + mode="popLayout"`            | Gallery filter transition                 |
| `layout` prop for reflow                        | Gallery items                             |
| `animate={{ y: [0, -15, 0] }}` infinite         | Hero floating cards                       |
| `whileHover/whileTap scale`                     | Button component                          |
| `height: 0 → auto` accordion                    | FAQ, mobile menu                          |

No scroll-linked animations. No GSAP. No useScroll/useTransform used.

## Reusable Component Patterns

### Button

- Extends `HTMLMotionProps<"button">` (Framer Motion)
- `React.forwardRef` pattern
- Variants: `primary`, `secondary`, `outline`, `ghost`
- Sizes: `sm`, `md`, `lg`
- Built-in `whileHover={{ scale: 1.02 }}` and `whileTap={{ scale: 0.98 }}`
- All buttons are `rounded-full`

### Container

- `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Accepts `as` prop for semantic element overrides

### SectionHeading

- `title` + optional `subtitle` + animated underline bar
- `align`: `left` | `center` | `right`
- `light` prop for dark backgrounds
- Built-in `whileInView` scroll animation
- Used in every section — critical shared component

---

# Existing Features

### Home Page Sections (in render order)

1. **Hero** — Split layout: headline + CTAs left, hero image right. Floating glassmorphism cards. Animated avatar stack. Live enrollment badge.
2. **About** — Two-col: mission/vision with icon cards left; stat grid + classroom image right.
3. **Courses** — 3-col card grid; 6 courses with image, level badge, duration, features, price, CTA.
4. **Process** — Full-width dark navy section; 4-step numbered flow with connecting line.
5. **Testimonials** — Single large card carousel; prev/next nav; dot indicators; 10 testimonials.
6. **Team** — 3-col grid; hover reveals social links via slide-up overlay.
7. **Gallery** — Filterable image grid; category filter pills; lightbox modal on click.
8. **FAQ** — Accordion with AnimatePresence; single-open-at-a-time.
9. **CTA** — Full-width dark section with glassmorphism box; discount offer.
10. **Contact** — Two-col: contact info + embedded Google Map left; form right. Form has simulated submit with success state.

### Additional Pages

- **Blog Listing** (`/blog`) — 20-post grid, category badges, no pagination, no search/filter
- **Blog Detail** (`/blog/[id]`) — Full article view, tags, share buttons (non-functional), sidebar CTA, related posts grid

### ChatWidget

- Fixed bottom-right FAB
- Mock rule-based responses (keyword matching: "course", "price", "location")
- Message timestamps, typing indicator, scroll-to-bottom on new message
- Animated open/close state

---

# Navigation Flow

```
/ (Home)
├── #about
├── #courses
├── #testimonials
├── #gallery
├── #faq
├── #contact
└── /blog
    └── /blog/[id]
```

- Navbar uses `useActiveSection` hook to highlight the active section on scroll
- Mobile menu is animated slide-down panel
- Navbar background transitions from transparent → frosted glass on scroll (20px threshold)
- All nav anchors are in `instituteData.navigation`

---

# Authentication Flow

**There is no authentication.** This is a public marketing site. No login, no enrollment portal, no user accounts. The "Enroll Now" and "Get Started" CTAs have no target route — they link nowhere meaningful.

If authentication is added in the future, it should be implemented via:

- Next.js middleware for route protection
- A proper auth provider (Clerk, NextAuth, Supabase Auth)
- Separate `/dashboard` or `/portal` routes

---

# Database / Data Layer

## Current Implementation

All data lives in `/src/data/data.ts` as a single exported constant `instituteData: InstituteData`.

| Entity           | Count | Source                                      |
| ---------------- | ----- | ------------------------------------------- |
| Navigation items | 8     | Static                                      |
| Stats            | 4     | Static                                      |
| Courses          | 6     | Static                                      |
| Testimonials     | 10    | Static                                      |
| Team members     | 6     | Static                                      |
| FAQs             | 8     | Static                                      |
| Blog posts       | 20    | Programmatically generated via `Array.from` |
| Gallery items    | 6     | Static                                      |
| Reviews          | 3     | Static (unused in UI)                       |
| Process steps    | 4     | Static                                      |

**Note:** The `reviews` array is defined in the type and data but **not rendered anywhere in the UI**. It is dead data.

## Future Data Layer Guidelines

If a CMS or database is added:

- Prefer content to come from server components (eliminate `"use client"` on data-heavy sections)
- Use Next.js `fetch` with `revalidate` for ISR
- Keep `data.ts` as a fallback/seed file
- Blog posts especially need real content — the current mock generator creates cyclical, low-quality content

---

# Component Patterns

## Smart vs Dumb Components

All section components are "smart" — they import `instituteData` directly. UI primitives (`Button`, `Container`, `SectionHeading`) are "dumb" — they accept only props.

This is fine at current scale. If the app grows, sections should receive data via props from page-level server components.

## Composition Patterns

- **Layout composition:** `RootLayout → Navbar + main + Footer + ChatWidget`
- **Section composition:** `page.tsx → [Section1, Section2, ...]` — flat, ordered
- **Card patterns:** image overlay + content below — consistent across Courses, Team, Blog
- **Icon-as-prop pattern absent:** Team and Footer use `socialIcons` lookup objects (not typed enums) — this works but is fragile

## Provider Hierarchy

None. No Context providers, no Zustand stores, no React Query providers. The `html` element in `layout.tsx` accepts font CSS variables but there is no ThemeProvider or similar.

---

# Current UI/UX Problems

These are specific, observed issues — not generic critiques.

## Generic / AI-Pattern Issues

1. **Oversized rounded corners everywhere** — `rounded-3xl`, `rounded-[3rem]`, `rounded-full` used indiscriminately. Every card, every section break, every modal uses maximum rounding. This reads as AI-generated template output, not a considered design system.

2. **Glassmorphism on the Hero floating cards** — The `.glass` effect is applied to decorative floaty cards that serve no functional purpose. They add visual noise and feel like Dribbble shot decoration.

3. **CTA section is a generic SaaS pattern** — Colored full-width section with a glassmorphism rounded box inside, two buttons, a badge. This pattern appears on thousands of SaaS templates unchanged.

4. **Section heading bar** — Every single section uses the exact same `SectionHeading` with the same blue underbar. Zero differentiation across sections. There is no visual language to distinguish section types.

5. **Process section** — 4 numbered boxes on a dark background with a decorative connecting line. This is the most overused pattern in template UIs. The visual execution is weak.

6. **Hero floating cards** — Infinite bounce animation with no real information value. "98% JLPT Success" and "Native Senseis" are marketing noise with no data context.

## Spacing Issues

7. **All sections use `py-24` (96px top/bottom)** — No breathing variation. There is no rhythm or hierarchy in vertical space. The page feels mechanical.

8. **Stat cards use `p-8` with `rounded-3xl`** — The inner padding-to-content ratio creates awkward whitespace on the stat cards.

## Typography Issues

9. **No heading hierarchy signal beyond size** — H1, H2, and H3 all use the same visual treatment (bold Outfit, primary color). There is no weight variation, no letterspacing strategy, no optical sizing.

10. **`uppercase tracking-wider` used inconsistently** — Applied to level badges, role labels, category filters, and star ratings with different values each time.

11. **Blog posts are typographically weak** — The detail page uses `prose prose-lg` from Tailwind Typography but the content is thin HTML with no styling differentiation. No drop cap, no pull quotes, no reading experience thinking.

## Interaction / UX Issues

12. **Testimonials carousel has no auto-play, no swipe support** — On mobile, 10 testimonials require 10+ manual taps to navigate. No progress indication beyond the dot bar.

13. **Gallery lightbox is primitive** — No keyboard navigation (Escape to close, arrow keys to browse). No image counter. No caption visible in lightbox.

14. **Contact form has no field validation feedback** — `required` HTML attribute is the only validation. No inline error messages, no field-level feedback.

15. **Chat widget sends on Enter but there is no visual affordance** — The send button has no tooltip. There is no character limit or empty-state handling.

16. **Mobile menu closes on item click** — Good. But there is no back-to-top navigation anywhere on the page.

17. **"Enroll Now" CTA has no destination** — Clicking it does nothing useful (no href, no form, no modal). This is a broken UX dead-end.

## Accessibility Issues

18. **Gallery filter buttons have no ARIA roles** — They look like buttons but lack `aria-pressed` or `aria-selected` attributes.

19. **Gallery lightbox lacks focus trap** — When the modal opens, focus is not trapped inside it. Screen readers and keyboard users cannot navigate it.

20. **FAQ accordion buttons lack `aria-expanded`** — The accordion state is not communicated to assistive technology.

21. **Color contrast gap** — `text-gray-500` on white and `text-white/70` on colored backgrounds may not meet WCAG AA contrast ratios.

22. **Images use Unsplash URLs** — All images are hotlinked from Unsplash. In production, these must be either hosted, or Unsplash domains added to `next.config.js` remotePatterns (currently no `next.config.ts` is present).

## Performance / Technical Issues

23. **No `next.config.ts` file exists** — Next.js Image requires `remotePatterns` for external image domains. The current setup likely works in dev but may fail in strict production builds.

24. **Blog posts generated at module evaluation time** — The `Array.from({ length: 20 })` call runs every time the module is imported. Should be a static `const`.

25. **`"use client"` on all sections** — This prevents RSC benefits. Data-only sections (About, Process, FAQ) do not need to be client components unless they use hooks. Only interactive sections (Gallery, Testimonials, Contact, FAQ, ChatWidget) need `"use client"`.

---

# Engineering Standards

## Naming Conventions (Current)

- **Files:** PascalCase for components (`Hero.tsx`, `Button.tsx`), camelCase for utils/hooks (`cn.ts`, `useActiveSection.ts`)
- **Components:** PascalCase functional components with `export default`
- **Data keys:** camelCase in TypeScript objects
- **CSS classes:** Tailwind utilities only; custom classes minimal (`.glass` is the only one)
- **IDs:** kebab-case in HTML (`id="about"`, `id="courses"`)

## What to Continue

- Keep all content in `data/data.ts`
- Use `cn()` for all conditional className construction
- Keep `Container` as the universal width constraint
- Keep `Button` as the only button primitive (extend variants, never create new button components)
- Import `lucide-react` for all icons — no other icon library
- Use Framer Motion for all animations — no CSS keyframe animations
- Use Tailwind v4 — no tailwind.config.js

## What to Fix Going Forward

- Add `next.config.ts` with proper Unsplash `remotePatterns`
- Move non-interactive sections to server components (remove `"use client"`)
- Add `aria-expanded`, `aria-pressed`, `role` attributes to interactive UI
- Formalize spacing scale (use multiples of 4: 4, 8, 12, 16, 24, 32, 48, 64)
- Define a typographic scale in `@theme` rather than relying on Tailwind defaults
- Create the missing pages (`/visa`, `/privacy`, `/terms`) or remove the links

---

# Future Development Guidelines

## For AI Coding Assistants

When generating new code for this project:

1. **Always check `data.ts` first.** If a new feature needs content (e.g., a pricing page, an events section), add the data to `InstituteData` in `data.ts` and the corresponding TypeScript interface to `types/index.ts` before building the UI.

2. **Never hardcode content in components.** Even one-off strings like CTAs, legal disclaimers, or tooltip text should come from `data.ts` or be passed as props.

3. **Maintain Tailwind v4.** Do not generate `tailwind.config.js`. Theme customization goes in `globals.css` under `@theme {}`.

4. **Respect the component hierarchy.** New UI primitives go in `components/ui/`. New page-level sections go in `sections/`. New layout wrappers go in `components/layout/`. New pages go in `app/`.

5. **Framer Motion only.** Do not add CSS animations, `@keyframes`, or other animation libraries. Wrap new animated elements with `motion.*` components.

6. **Use `cn()` for all className logic.** Never concatenate strings manually for class construction.

7. **Mark interactive components `"use client"` only when needed.** If a component uses `useState`, `useEffect`, `useRef`, or event handlers, it needs `"use client"`. If it only renders data, make it a server component.

8. **Preserve the single-page scroll architecture.** The home page is a long scroll. Do not introduce client-side routing within the home page or tab-based navigation unless explicitly designed for it.

9. **New sections must follow the pattern:**
   - Import `Container` and `SectionHeading` from `../components/ui/`
   - Use `whileInView` scroll animations (not `animate` on mount, which fires even off-screen)
   - Apply `viewport={{ once: true }}` to prevent re-firing
   - Accept a section `id` prop for navbar anchor targeting

10. **Image handling:** Use `next/image` with `fill` + parent `relative` container for all images. Never use `<img>` tags. All external image domains require `remotePatterns` in `next.config.ts`.
