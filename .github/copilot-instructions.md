# GymPatagonia – Copilot Instructions

## Project Overview

Single-page landing site for **Patagonia Fitness**, a gym in Puerto Madryn, Argentina. The entire app lives in one file: `app.jsx` (~1150 lines). There is no build tool, package.json, or bundler configured yet — the file is a self-contained React component tree.

## Tech Stack & Dependencies

- **React 18** (hooks: `useState`, `useEffect`, `useRef`, `useMemo`)
- **Framer Motion** (`motion`, `useScroll`, `useTransform`) for scroll/entrance animations
- **Tailwind CSS** utility classes (loaded externally; no `tailwind.config`)
- **Inline `<style>` block** inside the root component defines CSS custom properties, neo-brutalism utilities, and global resets

## Architecture — Single-File Convention

Everything is in `app.jsx`. Components are defined as plain functions above the default export `App`:

| Component | Purpose |
|---|---|
| `FlameBackground` | Canvas-based particle + blob animation (z-0 background) |
| `FlameHalo` | Animated glow wrapper for CTA buttons |
| `BrutalDivider` | Section separator with diamond motif |
| `App` (default export) | Layout shell: Nav → Hero → Plans → Contact → Footer |

**Do not split into separate files** unless the user explicitly asks. Follow the existing pattern of defining helper components as siblings above `App`.

## Design System — Neo-Brutalism

All styling follows a strict neo-brutalist visual language:

- **Colors** — use CSS vars: `--clr-bg: #0e0e0e`, `--clr-orange: #e8601a`, `--clr-orange-light: #ff8c42`, `--clr-white: #fefefe`
- **Borders** — always `3px solid #fefefe` (or `#0e0e0e` on orange backgrounds)
- **Shadows** — use utility classes: `.neo-shadow` (6px), `.neo-shadow-sm` (3px), `.neo-shadow-lg` (10px), `.neo-shadow-w` (white)
- **Typography** — `var(--font-display)` = Bebas Neue for headings; `var(--font-body)` = DM Sans for body
- **Buttons** — always use `.btn-brutal` base + `.btn-primary` / `.btn-secondary` / `.btn-ghost` variant

## Language & Locale

All UI text is in **Argentine Spanish** (vos form: "Entrená", "Unite", "Elegí"). Phone numbers use Argentine format (`280 429 0520`). Prices are in ARS with dot separators (`$38.000`).

## Key Patterns

- **Animation**: entrance animations use `initial`/`animate`/`whileInView` Framer Motion props. Stagger via `delay: i * 0.12`. Always add `viewport={{ once: true }}` for scroll-triggered animations.
- **Accessibility**: skip-link (`#main-content`), `aria-label` on interactive elements, `role="navigation"` / `role="contentinfo"`, semantic `<address>` tag. Preserve these when editing.
- **Data as inline arrays**: plans, contact info, nav links, and hours are plain arrays/objects inside the `App` function body — not fetched or imported.
- **Responsive**: uses Tailwind breakpoints (`sm:`, `md:`, `lg:`) and CSS `clamp()` for fluid typography. Mobile menu is toggle-based with Framer Motion animated hamburger.

## Adding New Sections

1. Define content data as a const array inside `App`.
2. Add a `<BrutalDivider />` before the new `<section>`.
3. Use `id="section-name"` and add the nav link to the `navLinks` array.
4. Wrap content in `<motion.div>` with `whileInView` entrance animation.
5. Follow the existing grid pattern: `max-w-7xl mx-auto px-6 py-20`.
