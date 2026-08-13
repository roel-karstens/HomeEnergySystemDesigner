# CLAUDE.md — HES

## Context loading order

Read these files in order before making any change:

1. `AGENTS.md` — canonical agent rules, working mode, definition of ready/done
2. `docs/spec/technical_product_spec.md` — product spec and domain model
3. `docs/spec/progress_checklist.md` — current sprint status
4. Relevant `docs/spec/input/part_XX_*.md` chapter for the area being changed
5. The actual code surface being modified

## Validation before finishing

```bash
# Python changes (run from repo root)
.venv/bin/pytest tests/

# Frontend changes
cd frontend && npm run build
```

Both must pass before a task is marked done.

## Claude-specific workflow notes

### Before touching code

Answer these questions (from `AGENTS.md` Definition of Ready):
- What exact behaviour should change?
- Which file currently controls that behaviour?
- What is the smallest change that proves the idea?
- What is the cheapest check that could disconfirm the hypothesis?

### Change size discipline

- Prefer a single-file change over a multi-file refactor
- If a change touches `home_energy/domain.py` or `backend/app/schemas/`: verify alignment with spec section 3 first
- Do not rename modules or reorganise packages unless explicitly requested

### Self-review checklist

Before presenting a result:
- [ ] Does the change match the spec intent, not just the user's literal words?
- [ ] Are there no unrelated files changed?
- [ ] Do tests still pass?
- [ ] Are there no new magic numbers or unnamed constants?
- [ ] For frontend: does the result follow the EnergyOS design system?
- [ ] For API: does the response model match the existing schema pattern?

## Repository structure (quick reference)

```
AGENTS.md              ← start here
backend/app/           FastAPI routes + services
home_energy/           Pure Python domain logic (no HTTP)
frontend/src/          React + TypeScript + Tailwind
tests/                 pytest test suite
docs/spec/             Product spec (canonical)
notebooks/             Jupyter validation (not production code)
deprecated/            Legacy reference only
```

## Design system summary (frontend)

EnergyOS palette: white background (`#ffffff`), slate typography (`#0f172a`), emerald accent (`#059669`), near-black sidebar (`#0b0b0d`).
Fonts: Inter for UI, JetBrains Mono for numbers.
No purple, no gradient-heavy layouts, no decorative card stacks.
See `.github/copilot-instructions.md` for the full design token table.
