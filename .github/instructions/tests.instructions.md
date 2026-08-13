---
applyTo: "tests/**"
---

# Testing instructions — HES

## Test runner

```bash
# Run from repository root
.venv/bin/pytest tests/
```

Run this before marking any code change done.

## Style

- Use `unittest.TestCase` — do not mix with plain pytest functions in this repo
- Import the module under test directly; do not patch its internals unless necessary
- Assert the domain contract, not implementation details

## Naming

```python
class HeatPumpSimulationTests(unittest.TestCase):
    def test_cop_drops_at_low_outdoor_temperature(self) -> None:
        ...
    def test_annual_heat_output_positive_for_valid_input(self) -> None:
        ...
```

Pattern: `test_<what>_<expected_outcome>` or `test_<scenario>`.

## Energy domain tests

- Always test with realistic energy values (kWp, kWh, °C, COP)
- Assert direction: e.g. south-facing PV > east-facing for equal capacity
- Assert physical bounds: production ≥ 0, COP > 1, temperatures in range
- Use named constants for inputs — never embed magic numbers in assertions

## API tests

- Use `httpx` or `TestClient` from FastAPI
- Test the happy path first; then test boundary / invalid inputs
- Expect Pydantic validation errors to return HTTP 422

## What not to do

- Do not test private `_methods` directly
- Do not write tests that only verify mocked return values
- Do not skip bounds checking for numeric results
- Do not let tests pass with `0.0` outputs when non-zero is physically expected
