# GitHub Copilot Instructions — HES

## Canonical context

Read `AGENTS.md` at the repository root first. It is the authoritative source for:
- product scope and domain model
- delivery strategy and working mode
- definition of ready and done
- code style and validation rules

This file adds Copilot-specific context for the VS Code environment.

---

## Repository structure

```
backend/          FastAPI app — analysis orchestration
home_energy/      Python domain logic — PV, heat pump, battery, EV
frontend/         React + TypeScript + Tailwind UI
tests/            pytest tests for Python domain and API
notebooks/        Jupyter validation notebooks (not production code)
docs/spec/        Canonical product spec and chapter inputs
deprecated/       Legacy reference — do not treat as implementation target
```

The frontend and backend are independent. Backend logic must never depend on frontend concerns.

---

## Python conventions

- Python 3.11+; use `from __future__ import annotations`
- Pydantic v2 for all data models in `backend/app/schemas/`
- Domain logic lives in `home_energy/`; FastAPI services in `backend/app/services/`
- Keep energy calculations explicit: no magic numbers, name every constant
- Tests: `unittest.TestCase` style, run with `pytest`
- Type hints required; pass `mypy --strict` or document why not

Validation commands:
```bash
# Run from repo root
.venv/bin/pytest tests/
```

---

## TypeScript / React conventions

- React 18 with `lazy` + `Suspense` for screen-level code splitting (see `App.tsx`)
- Tailwind CSS v3 — use design tokens defined in `tailwind.config.js` and CSS vars in `styles.css`
- framer-motion for transitions; follow existing `spring-gentle` timing
- lucide-react for icons
- No additional state management library; use `useState` + prop drilling for shallow state
- Strict TypeScript (`tsconfig.json`); no `any` unless you have a documented reason

Build / lint:
```
cd frontend && npm run build
```

---

## EnergyOS design system

The frontend uses a defined design language. Always follow it — do not invent new visual patterns.

**Palette**
| Token | Value | Usage |
|---|---|---|
| `eos-bg` | `#ffffff` | Page background |
| `eos-bg-alt` | `#f8fafc` | Surface / section background |
| `eos-sidebar` | `#0b0b0d` | Dark sidebar / nav |
| `eos-emerald` | `#059669` | Primary action, positive metric |
| `eos-emerald-light` | `#10b981` | Hover, highlight |
| `eos-text-primary` | `#0f172a` | Headings, body |
| `eos-text-secondary` | `#64748b` | Labels, supporting text |
| `eos-text-tertiary` | `#94a3b8` | Placeholder, overlines |

**Typography**
- Font: Inter (body + UI), JetBrains Mono (metrics, numbers)
- Headings: `tracking-[-0.02em]` to `tracking-[-0.03em]`; `text-balance` for multi-line
- Overlines: `text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]`
- Numeric metrics: `.font-mono-num` utility class (tabular, monospace)

**Spacing and layout**
- Container: `max-w-[1600px] mx-auto`
- Horizontal padding: `px-5 sm:px-8 lg:px-12`
- Section vertical padding: `py-20 lg:py-28`
- Card gap: `space-y-8` or `gap-6`

**Motion**
- Entrance: `.reveal` class (revealUp keyframe, 520ms, spring-gentle)
- Screen transitions: `opacity/y ±10`, `duration: 0.22`
- Always add `prefers-reduced-motion` fallback

**Shadows**
- Card: `shadow-card` (`0 16px 32px -20px rgba(15,23,42,0.12)`)
- Hover: `shadow-card-hover`

---

## Frontend quality — what to avoid

Do **not** generate generic AI-style interfaces. Specifically avoid:

- purple / violet / indigo colour schemes (this product uses emerald + slate)
- heavy gradient backgrounds or gradient text for decoration
- `rounded-2xl` / `rounded-3xl` card stacks with no hierarchy
- decorative icons or illustrations without semantic purpose
- `grid grid-cols-3` dashboard dumps with identical KPI cards
- fake "progress" or "AI thinking" spinner theatrics
- spacing collapse — every element needs breathing room
- generic SaaS copy ("Unlock the power of...", "Supercharge your...")

Instead, produce:

- clear visual hierarchy (size, weight, colour)
- purposeful whitespace
- explicit loading/empty/error states for every async surface
- accessible focus styles and ARIA labels
- mobile-first responsive layout
- interaction states (hover, active, disabled) for all interactive elements
- information architecture that matches the user's mental model

---

## Security rules

- Validate all inputs at API boundaries using Pydantic; never trust raw request data
- No secrets in source code; use environment variables via `backend/app/config/settings.py`
- CORS is configured in `main.py`; do not widen `allow_origins` without review
- No `eval()`, `exec()`, or `pickle` in production paths
- Dependencies: flag any new direct dependency for review

---

## When to ask vs. act

- For single-file changes: act directly
- For cross-cutting changes (new domain object, new API route + frontend integration): state the plan first
- If a change touches `home_energy/domain.py` or `backend/app/schemas/`: confirm it aligns with `docs/spec/technical_product_spec.md` section 3
