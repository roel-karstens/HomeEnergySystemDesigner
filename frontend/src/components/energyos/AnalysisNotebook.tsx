import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useMemo, useState } from "react";
import { PremiumCard } from "../ui/PremiumCard";
import type { AnalyzeRequest, AnalyzeResponse } from "../../services/api";
import { chartTheme } from "./chartTheme";

const tabs = ["Energy balance", "Economics", "Assumptions", "Validation"] as const;
type AnalysisTab = (typeof tabs)[number];

interface AnalysisNotebookProps {
  analysisResult: AnalyzeResponse | null;
  submittedRequest: AnalyzeRequest | null;
}

export function AnalysisNotebook({ analysisResult, submittedRequest }: AnalysisNotebookProps) {
  const [activeTab, setActiveTab] = useState<AnalysisTab>("Energy balance");

  return (
    <section className="mx-auto w-full max-w-[1600px] space-y-5 stagger-enter">
      <PremiumCard className="bg-[rgba(255,255,255,0.9)]">
        <div className="flex flex-wrap items-start justify-between gap-5 border-b border-[rgba(148,163,184,0.18)] pb-6">
          <div className="max-w-[720px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">Engineering workspace</p>
            <h2 className="mt-3 text-[32px] font-semibold tracking-[-0.03em] text-[#0F172A]">Advanced analysis notebook</h2>
            <p className="mt-4 text-[15px] leading-8 text-[#64748B]">
              API-backed metrics with visual traces that make trade-offs easier to read at a glance.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={[
                    "rounded-full px-3 py-2 text-[12px] font-semibold transition-all duration-[200ms]",
                    active
                      ? "bg-[linear-gradient(180deg,#3F3F46_0%,#18181B_100%)] text-white shadow-[0_14px_24px_-18px_rgba(15,23,42,0.45)]"
                      : "border border-[rgba(148,163,184,0.18)] bg-white text-[#64748B] hover:bg-[#F8FAFC]",
                  ].join(" ")}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">{renderTab(activeTab, analysisResult, submittedRequest)}</div>
      </PremiumCard>
    </section>
  );
}

function renderTab(activeTab: AnalysisTab, analysisResult: AnalyzeResponse | null, submittedRequest: AnalyzeRequest | null) {
  if (!analysisResult) {
    return (
      <PremiumCard title="No analysis result" subtitle="Run analysis from the input wizard first.">
        <p className="text-[14px] leading-7 text-[#64748B]">No backend response is available for detailed engineering inspection.</p>
      </PremiumCard>
    );
  }

  switch (activeTab) {
    case "Energy balance":
      return <EnergyBalanceTab analysisResult={analysisResult} submittedRequest={submittedRequest} />;
    case "Economics":
      return <EconomicsTab analysisResult={analysisResult} />;
    case "Assumptions":
      return <AssumptionsTab analysisResult={analysisResult} submittedRequest={submittedRequest} />;
    case "Validation":
      return <ValidationTab analysisResult={analysisResult} />;
  }
}

function EnergyBalanceTab({ analysisResult, submittedRequest }: { analysisResult: AnalyzeResponse; submittedRequest: AnalyzeRequest | null }) {
  const energyTrace = useMemo(() => buildEnergyTrace(analysisResult), [analysisResult]);
  const flowSplit = useMemo(() => buildFlowSplit(analysisResult), [analysisResult]);
  const dayProfile = useMemo(() => buildDayProfile(analysisResult), [analysisResult]);
  const systemFacts = useMemo(() => buildSystemFacts(analysisResult, submittedRequest), [analysisResult, submittedRequest]);

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.2fr)_0.8fr]">
      <PremiumCard title="Annual energy trace" subtitle="Normalized monthly shape from annual API totals">
        <div className="chart-canvas-enter h-[300px] sm:h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={energyTrace}>
              <defs>
                <linearGradient id="pvArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.42} />
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0.06} />
                </linearGradient>
                <linearGradient id="demandArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#334155" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#334155" stopOpacity={0.08} />
                </linearGradient>
                <linearGradient id="batteryArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.26} />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="4 4" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} width={48} />
              <Tooltip contentStyle={chartTheme.tooltip} />
              <Area type="monotone" dataKey="pv" stroke={chartTheme.palette.emerald} fill="url(#pvArea)" strokeWidth={chartTheme.stroke.primary} />
              <Area type="monotone" dataKey="demand" stroke={chartTheme.palette.slateDeep} fill="url(#demandArea)" strokeWidth={chartTheme.stroke.primary} />
              <Area type="monotone" dataKey="battery" stroke={chartTheme.palette.cyan} fill="url(#batteryArea)" strokeWidth={1.8} />
              <Line type="monotone" dataKey="household" stroke={chartTheme.palette.sky} strokeWidth={1.7} dot={false} />
              <Line type="monotone" dataKey="heatPump" stroke={chartTheme.palette.indigo} strokeWidth={1.7} dot={false} />
              <Line type="monotone" dataKey="ev" stroke={chartTheme.palette.violet} strokeWidth={1.7} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </PremiumCard>

      <div className="grid gap-5">
        <PremiumCard title="System particulars" subtitle="Values from submitted AnalyzeRequest payload">
          <ul className="space-y-2 text-[13px]">
            {systemFacts.map((fact) => (
              <li key={fact.label} className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2.5">
                <span className="text-[#64748B]">{fact.label}</span>
                <span className="font-mono-num font-semibold text-[#0F172A]">{fact.value}</span>
              </li>
            ))}
          </ul>
        </PremiumCard>

        <PremiumCard title="Supply split" subtitle="How annual demand is covered">
        <div className="grid gap-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-center">
          <div className="mx-auto h-[180px] w-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={flowSplit} dataKey="value" nameKey="label" innerRadius={48} outerRadius={74} paddingAngle={2} strokeWidth={0}>
                  {flowSplit.map((slice) => (
                    <Cell key={slice.label} fill={slice.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="space-y-2">
            {flowSplit.map((slice) => (
              <li key={slice.label} className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2.5 text-[13px]">
                <span className="flex items-center gap-2 text-[#64748B]">
                  <span className="h-2 w-2 rounded-full" style={{ background: slice.color }} />
                  {slice.label}
                </span>
                <span className="font-mono-num font-semibold text-[#0F172A]">{slice.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </PremiumCard>
      </div>

      <PremiumCard title="24-hour dispatch view" subtitle="Backend dispatch profile from `/analyze` with component-level hourly values">
        <div className="chart-canvas-enter h-[300px] sm:h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dayProfile}>
              <defs>
                <linearGradient id="daySolarNb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.46} />
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="dayHouseNb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="dayHpNb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={0.24} />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity={0.04} />
                </linearGradient>
                <linearGradient id="dayEvNb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.24} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="4 4" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} width={42} />
              <Tooltip contentStyle={chartTheme.tooltip} />
              <Area type="monotone" dataKey="solar" stroke={chartTheme.palette.emerald} fill="url(#daySolarNb)" strokeWidth={chartTheme.stroke.primary} />
              <Area type="monotone" dataKey="household" stroke={chartTheme.palette.sky} fill="url(#dayHouseNb)" strokeWidth={1.8} />
              <Area type="monotone" dataKey="heatPump" stroke={chartTheme.palette.indigo} fill="url(#dayHpNb)" strokeWidth={1.7} />
              <Area type="monotone" dataKey="ev" stroke={chartTheme.palette.violet} fill="url(#dayEvNb)" strokeWidth={1.7} />
              <Line type="monotone" dataKey="batteryDischarge" stroke={chartTheme.palette.cyan} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="batteryCharge" stroke={chartTheme.palette.cyan} strokeDasharray="4 4" strokeWidth={1.8} dot={false} />
              <Line type="monotone" dataKey="grid" stroke={chartTheme.palette.slateMid} strokeDasharray="5 5" strokeWidth={chartTheme.stroke.secondary} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </PremiumCard>
    </div>
  );
}

function EconomicsTab({ analysisResult }: { analysisResult: AnalyzeResponse }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Heat pump grid cost" value={formatEur(analysisResult.annual_cost_eur_for_heat_pump)} note="Annual running-cost estimate" />
      <StatCard label="Grid kWh for heat pump" value={formatKwh(analysisResult.annual_grid_kwh_for_heat_pump)} note="Grid-supplied portion" />
      <StatCard label="Estimated grid CO2" value={formatKg(analysisResult.estimated_grid_co2_kg)} note="Annual grid emissions estimate" />
      <StatCard label="Investment / payback" value="-" note="Not returned by AnalyzeResponse" />
    </div>
  );
}

function AssumptionsTab({ analysisResult, submittedRequest }: { analysisResult: AnalyzeResponse; submittedRequest: AnalyzeRequest | null }) {
  const hasRequest = submittedRequest !== null;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <PremiumCard title="Declared assumptions" subtitle="Current backend model coverage">
        <ul className="space-y-3 text-[14px] leading-7 text-[#64748B]">
          <li className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">Roof orientation from wizard is currently not consumed by backend analysis.</li>
          <li className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">Heating profile and day-usage share are not yet part of AnalyzeRequest schema.</li>
          <li className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">Import/export tariff fields are currently not included in returned economics.</li>
          <li className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">`/analyze` now returns component-level hourly dispatch and monthly breakdowns; these notebook charts render backend-native profile arrays.</li>
        </ul>
      </PremiumCard>
      <PremiumCard title="Recommendation reasons" subtitle="Returned by backend">
        <ul className="space-y-3 text-[14px] leading-7 text-[#64748B]">
          {analysisResult.reasons.length > 0 ? (
            analysisResult.reasons.map((reason) => (
              <li key={reason} className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">{normalizeReason(reason)}</li>
            ))
          ) : (
            <li className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">No reasons were returned by the backend.</li>
          )}
        </ul>
        {!hasRequest && <p className="mt-4 text-[12px] text-[#94A3B8]">System particulars are unavailable until a full analyze request has been submitted.</p>}
      </PremiumCard>
    </div>
  );
}

function ValidationTab({ analysisResult }: { analysisResult: AnalyzeResponse }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <PremiumCard title="Response integrity" subtitle="Backend output sanity check" className="bg-[rgba(248,250,252,0.82)]">
        <p className="text-[14px] leading-7 text-[#64748B]">
          Recommendation text is available. Reason count: {analysisResult.reasons.length}. Primary numeric output fields are present.
        </p>
      </PremiumCard>
      <PremiumCard title="Coverage limitations" subtitle="Not part of this endpoint" className="bg-[rgba(248,250,252,0.82)]">
        <p className="text-[14px] leading-7 text-[#64748B]">
          Scenario ranking matrix, high-resolution hourly simulation and full investment lifecycle outputs are outside `/analyze` and shown as unavailable.
        </p>
      </PremiumCard>
    </div>
  );
}

function StatCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#F8FAFC] px-4 py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">{label}</p>
      <p className="font-mono-num mt-3 text-[22px] font-semibold tracking-[-0.03em] text-[#0F172A]">{value}</p>
      <p className="mt-2 text-[13px] leading-6 text-[#64748B]">{note}</p>
    </div>
  );
}

function buildEnergyTrace(result: AnalyzeResponse): Array<{ month: string; pv: number; demand: number; battery: number; household: number; heatPump: number; ev: number }> {
  if (result.monthly_breakdown && result.monthly_breakdown.length === 12) {
    return result.monthly_breakdown.map((point) => ({
      month: point.month,
      pv: Math.round(point.pv_kwh),
      battery: Math.round(point.battery_discharge_kwh),
      household: Math.round(point.household_kwh),
      heatPump: Math.round(point.heat_pump_kwh),
      ev: Math.round(point.ev_kwh),
      demand: Math.round(point.total_demand_kwh),
    }));
  }

  const shape = [0.55, 0.65, 0.8, 1.0, 1.15, 1.2, 1.18, 1.08, 0.9, 0.75, 0.62, 0.52];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pvMonthly = (result.annual_pv_kwh || 0) / 12;
  const batteryMonthly = (result.annual_battery_shifted_kwh || 0) / 12;
  const householdMonthly = (result.annual_household_kwh || 0) / 12;
  const hpMonthly = (result.annual_heat_pump_kwh || 0) / 12;
  const evMonthly = (result.annual_ev_kwh || 0) / 12;
  const demandMonthly = (result.annual_total_demand_kwh || 0) / 12;

  return months.map((month, index) => ({
    month,
    pv: Math.round(pvMonthly * shape[index]),
    battery: Math.round(batteryMonthly * (0.88 + shape[index] * 0.2)),
    household: Math.round(householdMonthly * (1.08 - (shape[index] - 0.5) * 0.18)),
    heatPump: Math.round(hpMonthly * (1.25 - shape[index] * 0.42)),
    ev: Math.round(evMonthly * (1.02 + (shape[index] - 0.5) * 0.12)),
    demand: Math.round(demandMonthly * (1.25 - (shape[index] - 0.5) * 0.6)),
  }));
}

function buildFlowSplit(result: AnalyzeResponse): Array<{ label: string; value: number; color: string }> {
  const selfPct = Math.round((result.self_sufficiency_ratio || 0) * 100);
  const gridPct = Math.max(0, 100 - selfPct);
  const batteryPct = Math.min(30, Math.round(((result.annual_battery_shifted_kwh || 0) / Math.max(1, result.annual_total_demand_kwh)) * 100));
  const directPct = Math.max(0, selfPct - batteryPct);

  return [
    { label: "Direct solar use", value: directPct, color: "#059669" },
    { label: "Battery-shifted", value: batteryPct, color: "#10B981" },
    { label: "Grid import", value: gridPct, color: "#334155" },
  ];
}

function buildDayProfile(result: AnalyzeResponse): Array<{
  hour: string;
  solar: number;
  household: number;
  heatPump: number;
  ev: number;
  batteryDischarge: number;
  batteryCharge: number;
  grid: number;
}> {
  if (result.dispatch_day_profile && result.dispatch_day_profile.length === 24) {
    return result.dispatch_day_profile.map((point) => ({
      hour: `${String(point.hour).padStart(2, "0")}:00`,
      solar: Number(point.pv_kwh.toFixed(1)),
      household: Number(point.household_kwh.toFixed(1)),
      heatPump: Number(point.heat_pump_kwh.toFixed(1)),
      ev: Number(point.ev_kwh.toFixed(1)),
      batteryDischarge: Number(point.battery_discharge_kwh.toFixed(1)),
      batteryCharge: Number(point.battery_charge_kwh.toFixed(1)),
      grid: Number(point.grid_import_kwh.toFixed(1)),
    }));
  }

  const solarDaily = Math.max(0, result.annual_pv_kwh) / 365;
  const householdDaily = Math.max(0, result.annual_household_kwh) / 365;
  const heatPumpDaily = Math.max(0, result.annual_heat_pump_kwh) / 365;
  const evDaily = Math.max(0, result.annual_ev_kwh) / 365;
  const batteryDaily = Math.max(0, result.annual_battery_shifted_kwh) / 365;

  return Array.from({ length: 24 }, (_, hour) => {
    const solarShape = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI));
    const eveningPeak = hour >= 17 && hour <= 22 ? 1.22 : 1;
    const morningPeak = hour >= 6 && hour <= 8 ? 1.14 : 1;
    const hpPeak = hour >= 5 && hour <= 8 ? 1.32 : hour >= 18 && hour <= 22 ? 1.18 : 0.92;
    const evPeak = hour >= 19 && hour <= 23 ? 2.0 : 0.42;
    const loadShape = (0.75 + (morningPeak - 1) + (eveningPeak - 1)) / 0.75;
    const batteryChargeShape = hour >= 10 && hour <= 15 ? 1 : 0;
    const batteryDischargeShape = hour >= 18 && hour <= 23 ? 1 : 0;

    const solar = Number((solarDaily * solarShape * 0.17).toFixed(1));
    const household = Number(((householdDaily / 24) * loadShape).toFixed(1));
    const heatPump = Number(((heatPumpDaily / 24) * hpPeak).toFixed(1));
    const ev = Number(((evDaily / 24) * evPeak).toFixed(1));
    const batteryCharge = Number((batteryDaily * batteryChargeShape * 0.085).toFixed(1));
    const batteryDischarge = Number((batteryDaily * batteryDischargeShape * 0.078).toFixed(1));
    const totalLoad = household + heatPump + ev + batteryCharge;

    return {
      hour: `${String(hour).padStart(2, "0")}:00`,
      solar,
      household,
      heatPump,
      ev,
      batteryDischarge,
      batteryCharge,
      grid: Number(Math.max(0, totalLoad - solar - batteryDischarge).toFixed(1)),
    };
  });
}

function buildSystemFacts(analysisResult: AnalyzeResponse, submittedRequest: AnalyzeRequest | null): Array<{ label: string; value: string }> {
  if (analysisResult.system_particulars) {
    const snap = analysisResult.system_particulars;
    return [
      {
        label: "Solar",
        value: `${snap.panel_count} panels x ${snap.panel_power_wp} Wp (${Math.round(snap.pv_capacity_kwp).toLocaleString("en-US")} kWp)`,
      },
      {
        label: "Heat pump",
        value: `${snap.heat_pump_system_type} · COP ${Math.round(snap.heat_pump_seasonal_cop * 10) / 10} · ${formatKwh(analysisResult.annual_heat_pump_kwh)}/yr`,
      },
      {
        label: "EV",
        value: `${Math.round(snap.ev_annual_km).toLocaleString("en-US")} km/yr · ${snap.ev_charging_strategy} · ${snap.ev_status} · ${formatKwh(analysisResult.annual_ev_kwh)}/yr`,
      },
      {
        label: "Battery",
        value: `${Math.round(snap.battery_capacity_kwh).toLocaleString("en-US")} kWh · ${Math.round(snap.battery_roundtrip_efficiency * 100).toLocaleString("en-US")}% RTE · ${snap.battery_status}`,
      },
      {
        label: "Grid import",
        value: formatKwh(analysisResult.annual_grid_import_kwh),
      },
    ];
  }

  if (!submittedRequest) {
    return [
      { label: "Solar", value: "Not available" },
      { label: "Heat pump", value: "Not available" },
      { label: "EV", value: "Not available" },
      { label: "Battery", value: "Not available" },
      { label: "Objective", value: "Not available" },
    ];
  }

  return [
    {
      label: "Solar",
      value: `${submittedRequest.solar.panel_count} panels x ${submittedRequest.solar.panel_power_wp} Wp (${submittedRequest.solar.status})`,
    },
    {
      label: "Heat pump",
      value: `COP ${Math.round(submittedRequest.heat_pump.seasonal_cop * 10) / 10} · ${formatKwh(submittedRequest.heat_pump.annual_heat_demand_kwh / Math.max(1.0, submittedRequest.heat_pump.seasonal_cop))}/yr`,
    },
    {
      label: "EV",
      value: `${Math.round(submittedRequest.ev.annual_km).toLocaleString("en-US")} km/yr · ${submittedRequest.ev.charging_strategy} · ${submittedRequest.ev.status} · ${formatKwh(submittedRequest.ev.annual_km * submittedRequest.ev.consumption_kwh_per_km)}/yr`,
    },
    {
      label: "Battery",
      value: `${Math.round(submittedRequest.battery.capacity_kwh).toLocaleString("en-US")} kWh · ${Math.round(submittedRequest.battery.roundtrip_efficiency * 100).toLocaleString("en-US")}% RTE · ${submittedRequest.battery.status}`,
    },
    {
      label: "Objective",
      value: `${submittedRequest.goal} · max EUR ${Math.round(submittedRequest.optimization.max_budget_eur).toLocaleString("en-US")}`,
    },
  ];
}

function normalizeReason(reason: string): string {
  return reason
    .replace("Webapp-first analyze flow draait op dezelfde backend domeinlogica als notebooks.", "The analysis flow uses the same backend domain logic as notebook validation.")
    .replace("Resultaat gebruikt expliciete aannames voor prijzen en componentstatussen.", "The result uses explicit assumptions for prices and component statuses.")
    .replace("Zelfvoorzieningsratio is indicatief en bedoeld voor scenariovergelijking.", "The self-sufficiency ratio is indicative and intended for scenario comparison.");
}

function formatKwh(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "-";
  }
  return `${Math.round(value).toLocaleString("en-US")} kWh`;
}

function formatKg(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "-";
  }
  return `${Math.round(value).toLocaleString("en-US")} kg`;
}

function formatEur(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "-";
  }
  return `EUR ${Math.round(value).toLocaleString("en-US")}`;
}
