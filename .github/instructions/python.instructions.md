---
applyTo: "**/*.py"
---

# Python instructions — HES backend and domain logic

## Language and tooling

- Python 3.11+
- Always include `from __future__ import annotations` at the top of every module
- Pydantic v2 for all schema/model classes in `backend/app/schemas/`
- FastAPI for HTTP layer in `backend/app/`
- Domain logic belongs in `home_energy/` — no FastAPI imports there
- Tests use `unittest.TestCase` style; run with `pytest`

## Module boundaries

```
home_energy/      Pure domain logic — no HTTP, no Pydantic schemas
backend/app/      FastAPI layer — depends on home_energy, not the other way round
tests/            Tests for both layers
notebooks/        Exploration only — do not move logic here
```

## Naming and style

- Snake_case for all variables, functions, modules
- Class names: PascalCase
- Constants: UPPER_SNAKE_CASE — never embed magic numbers in calculations
- Energy values: always include the unit in the name (`capacity_kwp`, `hourly_kwh`, `annual_co2_kg`)
- Prefer explicit parameter names over positional-only in public functions
- Keep functions small and testable: one responsibility per function

## FastAPI patterns

```python
# Route handlers are thin — delegate to service functions
@app.post(f"{settings.api_prefix}/analyze")
def analyze(request: AnalyzeRequest) -> AnalyzeResponse:
    return run_analysis(request)

# Service functions own the orchestration
def run_analysis(request: AnalyzeRequest) -> AnalyzeResponse:
    ...
```

- Validate all input at the Pydantic model boundary
- Never pass raw dicts through API boundaries
- Return typed Pydantic response models, not plain dicts
- Do not add routes that bypass the schema layer

## Security

- No `eval()`, `exec()`, `pickle`, or `subprocess` in production code paths
- No secrets in source; settings come from `backend/app/config/settings.py` via environment variables
- CORS is set in `main.py` — do not widen `allow_origins` without explicit review
- Validate numeric inputs have sensible bounds in Pydantic validators

## Testing

```python
class SolarSimulationTests(unittest.TestCase):
    def test_name_describes_what_and_expected(self) -> None:
        result = function_under_test(...)
        self.assertEqual(result.field, expected_value)
        self.assertGreater(result.metric, 0.0)
```

- One test class per module under test
- Test names describe what is tested and what is expected
- No mocking of the domain layer — test real calculations
- Run before marking any change done: `pytest tests/`

## What not to do

- Do not import FastAPI or Pydantic into `home_energy/`
- Do not put calculation logic in route handlers or service orchestrators
- Do not use `Any` in type annotations without a comment explaining why
- Do not swallow exceptions silently
- Do not add dependencies without flagging them for review
