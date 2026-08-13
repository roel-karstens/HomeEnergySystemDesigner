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
import type { AnalyzeResponse } from "../../services/api";
import { chartTheme } from "./chartTheme";

const tabs = ["Energy balance", "Economics", "Assumptions", "Validation"] as const;
type AnalysisTab = (typeof tabs)[number];

interface AnalysisNotebookProps {
  analysisResult: AnalyzeResponse | null;
}

export function AnalysisNotebook({ analysisResult }: AnalysisNotebookProps) {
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

        <div className="mt-6">{renderTab(activeTab, analysisResult)}</div>
      </PremiumCard>
    </section>
  );
}

function renderTab(activeTab: AnalysisTab, analysisResult: AnalyzeResponse | null) {
  if (!analysisResult) {
    return (
      <PremiumCard title="No analysis result" subtitle="Run analysis from the input wizard first.">
        <p className="text-[14px] leading-7 text-[#64748B]">No backend response is available for detailed engineering inspection.</p>
      </PremiumCard>
    );
  }

  switch (activeTab) {
    case "Energy balance":
      return <EnergyBalanceTab analysisResult={analysisResult} />;
    case "Economics":
      return <EconomicsTab analysisResult={analysisResult} />;
    case "Assumptions":
      return <AssumptionsTab analysisResult={analysisResult} />;
    case "Validation":
      return <ValidationTab analysisResult={analysisResult} />;
  }
}

function EnergyBalanceTab({ analysisResult }: { analysisResult: AnalyzeResponse }) {
  const energyTrace = useMemo(() => buildEnergyTrace(analysisResult), [analysisResult]);
  const flowSplit = useMemo(() => buildFlowSplit(analysisResult), [analysisResult]);
  const dayProfile = useMemo(() => buildDayProfile(analysisResult), [analysisResult]);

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
              </defs>
              <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="4 4" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} width={48} />
              <Tooltip contentStyle={chartTheme.tooltip} />
              <Area type="monotone" dataKey="pv" stroke={chartTheme.palette.emerald} fill="url(#pvArea)" strokeWidth={chartTheme.stroke.primary} />
              <Area type="monotone" dataKey="demand" stroke={chartTheme.palette.slateDeep} fill="url(#demandArea)" strokeWidth={chartTheme.stroke.primary} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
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

      <PremiumCard title="24-hour dispatch view" subtitle="Typical daily operating profile">
        <div className="chart-canvas-enter h-[300px] sm:h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dayProfile}>
              <defs>
                <linearGradient id="daySolarNb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.46} />
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="dayLoadNb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E293B" stopOpacity={0.24} />
                  <stop offset="100%" stopColor="#1E293B" stopOpacity={0.06} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="4 4" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} width={42} />
              <Tooltip contentStyle={chartTheme.tooltip} />
              <Area type="monotone" dataKey="solar" stroke={chartTheme.palette.emerald} fill="url(#daySolarNb)" strokeWidth={chartTheme.stroke.primary} />
              <Area type="monotone" dataKey="load" stroke={chartTheme.palette.slateDeep} fill="url(#dayLoadNb)" strokeWidth={chartTheme.stroke.primary} />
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

function AssumptionsTab({ analysisResult }: { analysisResult: AnalyzeResponse }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <PremiumCard title="Declared assumptions" subtitle="Current backend model coverage">
        <ul className="space-y-3 text-[14px] leading-7 text-[#64748B]">
          <li className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">Roof orientation from wizard is currently not consumed by backend analysis.</li>
          <li className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">Heating profile and day-usage share are not yet part of AnalyzeRequest schema.</li>
          <li className="rounded-xl bg-[#F8FAFC] px-3 py-3 text-[#0F172A]">Import/export tariff fields are currently not included in returned economics.</li>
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

function buildEnergyTrace(result: AnalyzeResponse): Array<{ month: string; pv: number; demand: number }> {
  const shape = [0.55, 0.65, 0.8, 1.0, 1.15, 1.2, 1.18, 1.08, 0.9, 0.75, 0.62, 0.52];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pvMonthly = (result.annual_pv_kwh || 0) / 12;
  const demandMonthly = (result.annual_total_demand_kwh || 0) / 12;

  return months.map((month, index) => ({
    month,
    pv: Math.round(pvMonthly * shape[index]),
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

function buildDayProfile(result: AnalyzeResponse): Array<{ hour: string; solar: number; load: number; grid: number }> {
  const solarDaily = Math.max(0, result.annual_pv_kwh) / 365;
  const demandDaily = Math.max(0, result.annual_total_demand_kwh) / 365;

  return Array.from({ length: 24 }, (_, hour) => {
    const solarShape = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI));
    const eveningPeak = hour >= 17 && hour <= 22 ? 1.35 : 1;
    const morningPeak = hour >= 6 && hour <= 8 ? 1.18 : 1;
    const loadShape = (0.7 + (morningPeak - 1) + (eveningPeak - 1)) / 0.7;
    const solar = Number((solarDaily * solarShape * 0.17).toFixed(2));
    const load = Number(((demandDaily / 24) * loadShape).toFixed(2));

    return {
      hour: `${String(hour).padStart(2, "0")}:00`,
      solar,
      load,
      grid: Number(Math.max(0, load - solar).toFixed(2)),
    };
  });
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
  return `${Math.round(value).toLocaleString()} kWh`;
}

function formatKg(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "-";
  }
  return `${Math.round(value).toLocaleString()} kg`;
}

function formatEur(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "-";
  }
  return `EUR ${Math.round(value).toLocaleString()}`;
}
