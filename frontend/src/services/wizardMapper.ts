/**
 * Maps wizard user input to the AnalyzeRequest shape expected by the backend API.
 *
 * Fields not collected by the wizard use backend defaults or documented estimates.
 * Unmapped wizard fields (roofOrientation, heatingProfile, dayUsageShare,
 * importPrice, exportPrice) are not part of the current AnalyzeRequest schema.
 */

import type { WizardState } from "../components/energyos/OnboardingWizard";
import type { AnalyzeRequest } from "./api";

/**
 * Parse a build-year string ("2000-2015", "Pre-1945", "2015+") into a single year
 * for the backend construction_year field.
 */
function parseBuildYear(buildYear: string): number {
  if (buildYear.startsWith("Pre-")) {
    return parseInt(buildYear.slice(4), 10) - 5;
  }
  if (buildYear.endsWith("+")) {
    return parseInt(buildYear, 10) + 5;
  }
  const parts = buildYear.split("-");
  if (parts.length === 2) {
    const start = parseInt(parts[0], 10);
    const end = parseInt(parts[1], 10);
    return Math.floor((start + end) / 2);
  }
  const y = parseInt(buildYear, 10);
  return isNaN(y) ? 2000 : y;
}

/**
 * Parse a budget band label into the EUR ceiling expected by max_budget_eur.
 * "No hard cap" maps to a very large value so the backend imposes no constraint.
 */
function parseBudgetBand(band: string): number {
  const map: Record<string, number> = {
    "No hard cap": 200000,
    "Below EUR 10k": 10000,
    "EUR 10k - EUR 20k": 20000,
    "EUR 20k - EUR 35k": 35000,
    "Above EUR 35k": 50000,
  };
  return map[band] ?? 200000;
}

/**
 * Map the completed wizard state to a fully-typed AnalyzeRequest.
 *
 * The `solarFreedom`, `batteryFreedom`, `heatPumpFreedom`, and `evFreedom`
 * values map directly to the corresponding `status` fields in the request.
 * The `present` booleans are already validated upstream (absent+fixed is
 * blocked before submission), so the freedom value is always valid here.
 *
 * EV km are set to zero when the EV is excluded from the model entirely.
 */
export function mapWizardToRequest(state: WizardState): AnalyzeRequest {
  const annualKm = state.evFreedom !== "excluded" ? state.evDistance : 0;
  const heatPumpSystemType = state.heatingProfile.toLowerCase().replace(/\s+/g, "-");

  return {
    home: {
      home_type: state.propertyType.toLowerCase(),
      construction_year: parseBuildYear(state.buildYear),
      surface_area_m2: parseFloat(state.floorArea) || 140,
      residents: 3, // not collected by the wizard — use backend default
      energy_label: state.energyLabel,
      location: "Netherlands",
    },
    energy_profile: {
      annual_household_kwh: parseFloat(state.annualElectricity) || 3500,
      annual_heat_demand_kwh: 10000, // not collected — use backend default
      annual_km: annualKm,
    },
    solar: {
      status: state.solarFreedom,
      panel_count: 12, // default panel count; optimizer overrides when status="optimize"
      panel_power_wp: 420,
    },
    heat_pump: {
      status: state.heatPumpFreedom,
      annual_heat_demand_kwh: 10000, // not collected — use backend default
      seasonal_cop: 4.0,
      system_type: heatPumpSystemType,
    },
    ev: {
      status: state.evFreedom,
      annual_km: annualKm,
      consumption_kwh_per_km: 0.18,
      charging_strategy: "normal",
    },
    battery: {
      status: state.batteryFreedom,
      capacity_kwh: 8.0,
      roundtrip_efficiency: 0.92,
    },
    optimization: {
      objective: state.objective,
      preferred_contract: "variable",
      max_budget_eur: parseBudgetBand(state.budgetBand),
      min_self_sufficiency_ratio: 0.45,
    },
    goal: state.objective,
  };
}
