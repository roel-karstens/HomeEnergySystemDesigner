import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChevronLeft } from "lucide-react";
import { EliteButton } from "../ui/EliteButton";
import { PremiumCard } from "../ui/PremiumCard";
import type { AnalyzeResponse } from "../../services/api";
import { chartTheme } from "./chartTheme";

interface DashboardOverviewProps {
  onOpenAnalysis: () => void;
  onBack?: () => void;
  onRetry: () => void;
  onRestart: () => void;
  isAnalyzing: boolean;
  analysisResult: AnalyzeResponse | null;
  analysisError: string | null;
}

export function DashboardOverview({
  onOpenAnalysis,
  onBack,
  onRetry,
  onRestart,
  isAnalyzing,
  analysisResult,
  analysisError,
}: DashboardOverviewProps) {
  const canOpenAnalysis = analysisResult !== null;
  const reasons = (analysisResult?.reasons ?? []).map(normalizeReason);
  const headline = buildHeadline(analysisResult);
  const bars = buildBalanceBars(analysisResult);
  const dayProfile = buildDayProfile(analysisResult);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[linear-gradient(180deg,#3F3F46_0%,#18181B_100%)] px-5 py-5 text-white shadow-[0_18px_32px_-24px_rgba(15,23,42,0.6)] sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-4">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-[13px] text-white/76 transition-colors hover:text-white"
            >
              <ChevronLeft className="h-4 w-4 text-[#10B981]" />
              Back
            </button>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/55">Recommendation ready</p>
            <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-white sm:text-[30px]">Energy system recommendation</h2>
          </div>
          <span className="rounded-full border border-white/14 bg-white/8 px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-white/74">
            {canOpenAnalysis ? "Analysis available" : "Awaiting analysis"}
          </span>
          <div className="flex items-center gap-2">
            <EliteButton onClick={onOpenAnalysis} disabled={!canOpenAnalysis}>
              Open advanced analysis
            </EliteButton>
          </div>
        </div>
      </header>

      <main className="px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 stagger-enter">
          {analysisError && (
            <PremiumCard title="Analysis error" subtitle="The backend analysis request failed.">
              <p className="text-[14px] leading-7 text-[#0F172A]">{analysisError}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onRetry}
                  disabled={isAnalyzing}
                  className="inline-flex items-center justify-center rounded-xl bg-[#059669] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#10B981] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isAnalyzing ? "Retrying..." : "Retry analysis"}
                </button>
                <button
                  type="button"
                  onClick={onRestart}
                  className="inline-flex items-center justify-center rounded-xl border border-[rgba(148,163,184,0.3)] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
                >
                  Start new analysis
                </button>
              </div>
            </PremiumCard>
          )}

          {!analysisResult && !analysisError && (
            <PremiumCard title="No result yet" subtitle="Run a valid analysis from the input wizard first.">
              <p className="text-[14px] leading-7 text-[#64748B]">This screen will populate once the backend returns an analysis response.</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onRetry}
                  disabled={isAnalyzing}
                  className="inline-flex items-center justify-center rounded-xl bg-[#059669] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#10B981] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isAnalyzing ? "Running..." : "Run analysis now"}
                </button>
                <button
                  type="button"
                  onClick={onRestart}
                  className="inline-flex items-center justify-center rounded-xl border border-[rgba(148,163,184,0.3)] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
                >
                  Start new analysis
                </button>
              </div>
            </PremiumCard>
          )}

          {analysisResult && (
            <>
              <PremiumCard className="reveal" style={{ animationDelay: "0ms" }}>
                <div className="grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_0.85fr]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">Recommended package</p>
                    <h3 className="mt-3 max-w-[30ch] text-balance text-[32px] font-semibold leading-tight tracking-[-0.03em] text-[#0F172A] sm:text-[40px]">
                      {headline}
                    </h3>
                    <p className="mt-5 max-w-[60ch] text-[15px] leading-8 text-[#64748B]">
                      This summary is generated from API values and formatted for readability. Unsupported financial lifecycle outputs remain explicitly unavailable.
                    </p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      <SummaryMetric label="Self-sufficiency" value={formatPercent(analysisResult.self_sufficiency_ratio)} detail="share covered without grid import" />
                      <SummaryMetric label="Annual PV" value={formatKwh(analysisResult.annual_pv_kwh)} detail="modeled yearly solar output" />
                      <SummaryMetric label="Grid import" value={formatKwh(analysisResult.annual_grid_import_kwh)} detail="residual electricity demand" />
                    </div>
                  </div>

                  <div className="grid gap-3">
                    {reasons.length > 0 ? (
                      reasons.map((reason) => (
                        <div
                          key={reason}
                          className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#F8FAFC] px-4 py-4 text-[14px] leading-7 text-[#0F172A]"
                        >
                          {reason}
                        </div>
                      ))
                    ) : (
                      <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#F8FAFC] px-4 py-4 text-[14px] leading-7 text-[#64748B]">
                        No explanation reasons were returned.
                      </div>
                    )}
                  </div>
                </div>
              </PremiumCard>

              <PremiumCard title="Energy balance snapshot" subtitle="Quick visual split of annual demand and supply">
                <div className="chart-canvas-enter h-[260px] sm:h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={bars}>
                      <defs>
                        <linearGradient id="balanceBar" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" stopOpacity={0.95} />
                          <stop offset="100%" stopColor="#059669" stopOpacity={0.72} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="4 4" />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: chartTheme.tick }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: chartTheme.tick }} axisLine={false} tickLine={false} width={58} />
                      <Tooltip contentStyle={chartTheme.tooltip} />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="url(#balanceBar)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </PremiumCard>

              <PremiumCard title="24-hour operating profile" subtitle="Typical day curve inferred from annual balance">
                <div className="chart-canvas-enter h-[280px] sm:h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={dayProfile}>
                      <defs>
                        <linearGradient id="daySolar" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" stopOpacity={0.45} />
                          <stop offset="100%" stopColor="#10B981" stopOpacity={0.04} />
                        </linearGradient>
                        <linearGradient id="dayLoad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0F172A" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="#0F172A" stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="4 4" />
                      <XAxis dataKey="hour" tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} width={40} />
                      <Tooltip contentStyle={chartTheme.tooltip} />
                      <Area type="monotone" dataKey="solar" stroke={chartTheme.palette.emerald} fill="url(#daySolar)" strokeWidth={chartTheme.stroke.primary} />
                      <Area type="monotone" dataKey="load" stroke={chartTheme.palette.slateDeep} fill="url(#dayLoad)" strokeWidth={chartTheme.stroke.primary} />
                      <Line type="monotone" dataKey="grid" stroke={chartTheme.palette.slateMid} strokeDasharray="5 5" strokeWidth={chartTheme.stroke.secondary} dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </PremiumCard>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard label="Heat pump electric demand" value={formatKwh(analysisResult.annual_heat_pump_kwh)} context="device electricity use" />
                <MetricCard label="EV charging demand" value={formatKwh(analysisResult.annual_ev_kwh)} context="annual transport electricity" />
                <MetricCard label="Battery shifted energy" value={formatKwh(analysisResult.annual_battery_shifted_kwh)} context="load shifting contribution" />
                <MetricCard label="Total annual demand" value={formatKwh(analysisResult.annual_total_demand_kwh)} context="combined modeled demand" />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard label="Grid CO2 estimate" value={formatKg(analysisResult.estimated_grid_co2_kg)} context="estimated annual grid emissions" />
                <MetricCard label="Grid kWh for heat pump" value={formatKwh(analysisResult.annual_grid_kwh_for_heat_pump)} context="portion of heat demand from grid" />
                <MetricCard label="Heat pump grid cost" value={formatEur(analysisResult.annual_cost_eur_for_heat_pump)} context="annual electric cost estimate" />
                <MetricCard label="Lifecycle finance" value="-" context="investment, payback, ROI not in AnalyzeResponse" />
              </div>

              <PremiumCard title="Next move" subtitle="Continue or start a new design cycle">
                <div className="flex flex-wrap items-center gap-3">
                  <EliteButton onClick={onOpenAnalysis}>Open advanced analysis</EliteButton>
                  <button
                    type="button"
                    onClick={onRestart}
                    className="inline-flex items-center justify-center rounded-xl border border-[rgba(148,163,184,0.3)] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
                  >
                    Start new analysis
                  </button>
                </div>
              </PremiumCard>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function MetricCard({ label, value, context }: { label: string; value: string; context: string }) {
  return (
    <PremiumCard as="article">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">{label}</p>
      <p className="font-mono-num mt-4 text-[28px] font-semibold tracking-[-0.03em] text-[#0F172A]">{value}</p>
      <p className="mt-3 text-[13px] leading-6 text-[#64748B]">{context}</p>
    </PremiumCard>
  );
}

function SummaryMetric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#F8FAFC] px-4 py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">{label}</p>
      <p className="font-mono-num mt-3 text-[20px] font-semibold text-[#0F172A]">{value}</p>
      <p className="mt-2 text-[13px] leading-6 text-[#64748B]">{detail}</p>
    </div>
  );
}

function buildHeadline(result: AnalyzeResponse | null): string {
  if (!result) {
    return "Recommendation not available yet";
  }
  const selfSufficiency = formatPercent(result.self_sufficiency_ratio);
  const pv = formatKwh(result.annual_pv_kwh);
  const grid = formatKwh(result.annual_grid_import_kwh);
  return `Target ${selfSufficiency} self-sufficiency with ${pv} annual PV and ${grid} grid import.`;
}

function normalizeReason(reason: string): string {
  const normalized = reason
    .replace("Webapp-first analyze flow draait op dezelfde backend domeinlogica als notebooks.", "The analysis flow uses the same backend domain logic as notebook validation.")
    .replace("Resultaat gebruikt expliciete aannames voor prijzen en componentstatussen.", "The result uses explicit assumptions for prices and component statuses.")
    .replace("Zelfvoorzieningsratio is indicatief en bedoeld voor scenariovergelijking.", "The self-sufficiency ratio is indicative and intended for scenario comparison.");

  return normalized;
}

function buildBalanceBars(result: AnalyzeResponse | null): Array<{ label: string; value: number }> {
  if (!result) {
    return [];
  }

  return [
    { label: "PV", value: Math.round(result.annual_pv_kwh) },
    { label: "Household", value: Math.round(result.annual_household_kwh) },
    { label: "Heat pump", value: Math.round(result.annual_heat_pump_kwh) },
    { label: "EV", value: Math.round(result.annual_ev_kwh) },
    { label: "Grid import", value: Math.round(result.annual_grid_import_kwh) },
  ];
}

function buildDayProfile(result: AnalyzeResponse | null): Array<{ hour: string; solar: number; load: number; grid: number }> {
  if (!result) {
    return [];
  }

  const solarAnnual = Math.max(0, result.annual_pv_kwh);
  const demandAnnual = Math.max(0, result.annual_total_demand_kwh);
  const solarDaily = solarAnnual / 365;
  const demandDaily = demandAnnual / 365;

  const hours = Array.from({ length: 24 }, (_, hour) => {
    const solarShape = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI));
    const eveningPeak = hour >= 17 && hour <= 22 ? 1.35 : 1;
    const morningPeak = hour >= 6 && hour <= 8 ? 1.18 : 1;
    const baseLoadShape = (0.7 + (morningPeak - 1) + (eveningPeak - 1)) / 0.7;
    const loadShare = 1 / 24;
    const solar = Number((solarDaily * solarShape * 0.17).toFixed(2));
    const load = Number((demandDaily * loadShare * baseLoadShape).toFixed(2));
    const grid = Number(Math.max(0, load - solar).toFixed(2));

    return {
      hour: `${String(hour).padStart(2, "0")}:00`,
      solar,
      load,
      grid,
    };
  });

  return hours;
}

function formatKwh(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "-";
  }
  return `${Math.round(value).toLocaleString()} kWh`;
}

function formatPercent(ratio: number | null | undefined): string {
  if (ratio === null || ratio === undefined || Number.isNaN(ratio)) {
    return "-";
  }
  return `${Math.round(ratio * 100)}%`;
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
