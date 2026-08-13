---
applyTo: "frontend/**"
---

# Frontend instructions — HES EnergyOS design system

## EnergyOS colour tokens (Tailwind classes)

Use only the tokens below. Do not introduce new colours.

| Class | Hex | When |
|---|---|---|
| `bg-eos-bg` | `#ffffff` | page background |
| `bg-eos-bg-alt` | `#f8fafc` | section / card surface |
| `bg-eos-sidebar` | `#0b0b0d` | sidebar, dark nav |
| `text-eos-text-primary` | `#0f172a` | headings, body copy |
| `text-eos-text-secondary` | `#64748b` | labels, supporting text |
| `text-eos-text-tertiary` | `#94a3b8` | overlines, placeholders |
| `text-eos-emerald` | `#059669` | primary action, positive metric |
| `bg-eos-emerald` | `#059669` | CTA button fill |
| `shadow-card` | — | card resting state |
| `shadow-card-hover` | — | card hover |

Avoid: `purple-*`, `violet-*`, `indigo-*`, `blue-*` for interactive elements or accent colour.

## Typography rules

```tsx
// Section overline
<p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">
  Section label
</p>

// Primary heading
<h2 className="text-balance text-[32px] font-semibold leading-tight tracking-[-0.03em] text-[#0F172A] sm:text-[48px]">

// Metric / number (tabular)
<span className="font-mono-num text-2xl font-semibold text-eos-text-primary">
  8.4 kWp
</span>
```

## Layout skeleton

```tsx
// Page section
<section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
  <div className="mx-auto w-full max-w-[1600px]">
    {/* content */}
  </div>
</section>
```

## Motion patterns

```tsx
// Entrance (use .reveal CSS class — defined in styles.css)
<div className="reveal" style={{ animationDelay: "100ms" }}>

// Screen transition (framer-motion, matches App.tsx pattern)
<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -10 }}
  transition={{ duration: 0.22, ease: "easeOut" }}
>
```

Always add `prefers-reduced-motion` coverage. The `.reveal` class already handles this via `@media (prefers-reduced-motion: reduce)` in `styles.css`.

## Component checklist

Every new component must have:

- [ ] loading state (skeleton or spinner, not blank)
- [ ] empty state (explicit message, not silence)
- [ ] error state (visible, not swallowed)
- [ ] hover + focus styles on interactive elements
- [ ] disabled state if element can be disabled
- [ ] ARIA label or role where semantics are unclear
- [ ] mobile-first layout (`sm:`, `lg:` breakpoints)

## Accessibility baseline

- All `<img>` must have `alt`
- `<button>` must have visible focus ring (`focus-visible:ring-2`)
- Form `<input>` must have associated `<label>`
- Icon-only buttons must have `aria-label`
- Colour contrast: text on bg must meet WCAG AA

## File conventions

- Screens live in `src/screens/` — one file per screen
- Shared UI primitives in `src/components/ui/`
- HES-specific composite components in `src/components/energyos/`
- Screen-level code splitting with `React.lazy` (see `App.tsx`)
- No barrel re-exports unless a folder has >5 public exports

## What not to do

- No purple / violet / indigo accent colours
- No heavy decorative gradients
- No `rounded-2xl`/`rounded-3xl` card stacks without hierarchy
- No identical 3-column KPI grid dumps
- No fake AI "thinking" spinners without real async backing
- No `grid-cols-3` layouts with no responsive handling
- No generic SaaS copy ("Supercharge your...", "Unlock the power of...")
