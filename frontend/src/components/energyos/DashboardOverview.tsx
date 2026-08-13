import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, LabelList, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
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
  const goalKpi = buildGoalKpi(analysisResult);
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
                      {goalKpi.value}
                    </h3>
                    <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">{goalKpi.label}</p>
                    <p className="mt-4 max-w-[60ch] text-[15px] leading-8 text-[#64748B]">
                      {goalKpi.context}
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

              <PremiumCard title="Energy balance snapshot" subtitle="Side-by-side annual components (kWh)">
                <div className="chart-canvas-enter h-[260px] sm:h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={bars} layout="vertical" margin={{ top: 10, right: 52, left: 8, bottom: 8 }}>
                      <defs>
                        <filter id="balanceBarGlow" x="-20%" y="-20%" width="160%" height="160%">
                          <feGaussianBlur stdDeviation="2.6" result="blurred" />
                          <feColorMatrix
                            in="blurred"
                            type="matrix"
                            values="0 0 0 0 0.063 0 0 0 0 0.725 0 0 0 0 0.506 0 0 0 0.35 0"
                          />
                        </filter>
                        <linearGradient id="balanceSupply" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#10B981" stopOpacity={0.96} />
                          <stop offset="100%" stopColor="#059669" stopOpacity={0.84} />
                        </linearGradient>
                        <linearGradient id="balanceDemand" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#475569" stopOpacity={0.88} />
                          <stop offset="100%" stopColor="#1E293B" stopOpacity={0.76} />
                        </linearGradient>
                        <linearGradient id="balanceGrid" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.92} />
                          <stop offset="100%" stopColor="#0F766E" stopOpacity={0.82} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid horizontal={false} stroke={chartTheme.grid} strokeDasharray="3 8" />
                      <XAxis
                        type="number"
                        tick={{ fontSize: 10, fill: chartTheme.tick }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value) => formatCompactKwh(Number(value))}
                      />
                      <YAxis
                        type="category"
                        dataKey="label"
                        tick={{ fontSize: 11, fill: chartTheme.tick }}
                        axisLine={false}
                        tickLine={false}
                        width={88}
                      />
                      <Tooltip
                        contentStyle={chartTheme.tooltip}
                        cursor={{ fill: "rgba(148,163,184,0.08)" }}
                        formatter={(value) => [`${Math.round(Number(value)).toLocaleString("en-US")} kWh`, "Annual energy"]}
                      />
                      <Bar
                        dataKey="value"
                        radius={[999, 999, 999, 999]}
                        barSize={14}
                        filter="url(#balanceBarGlow)"
                        background={{ fill: "rgba(148,163,184,0.14)", radius: 999 }}
                      >
                        {bars.map((entry) => (
                          <Cell
                            key={entry.label}
                            fill={
                              entry.kind === "supply"
                                ? "url(#balanceSupply)"
                                : entry.kind === "grid"
                                  ? "url(#balanceGrid)"
                                  : "url(#balanceDemand)"
                            }
                          />
                        ))}
                        <LabelList
                          dataKey="value"
                          position="right"
                          offset={8}
                          formatter={(value: number) => formatCompactKwh(value)}
                          className="font-mono-num"
                          fill="#0F172A"
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </PremiumCard>

              <PremiumCard title="24-hour operating profile" subtitle="Model-derived dispatch estimate from annual API totals (solar, demand, battery, grid)">
                <div className="chart-canvas-enter h-[280px] sm:h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={dayProfile}>
                      <defs>
                        <filter id="solarAreaGlow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="3.2" result="blurred" />
                          <feColorMatrix
                            in="blurred"
                            type="matrix"
                            values="0 0 0 0 0.063 0 0 0 0 0.725 0 0 0 0 0.506 0 0 0 0.45 0"
                            result="emeraldGlow"
                          />
                          <feMerge>
                            <feMergeNode in="emeraldGlow" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <filter id="loadAreaGlow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="2.8" result="blurred" />
                          <feColorMatrix
                            in="blurred"
                            type="matrix"
                            values="0 0 0 0 0.118 0 0 0 0 0.161 0 0 0 0 0.231 0 0 0 0.28 0"
                            result="slateGlow"
                          />
                          <feMerge>
                            <feMergeNode in="slateGlow" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <filter id="gridLineGlow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="1.8" result="blurred" />
                          <feMerge>
                            <feMergeNode in="blurred" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <linearGradient id="daySolar" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" stopOpacity={0.62} />
                          <stop offset="42%" stopColor="#10B981" stopOpacity={0.24} />
                          <stop offset="100%" stopColor="#10B981" stopOpacity={0.03} />
                        </linearGradient>
                        <linearGradient id="dayHousehold" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.28} />
                          <stop offset="100%" stopColor="#38BDF8" stopOpacity={0.03} />
                        </linearGradient>
                        <linearGradient id="dayHeatPump" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6366F1" stopOpacity={0.24} />
                          <stop offset="100%" stopColor="#6366F1" stopOpacity={0.03} />
                        </linearGradient>
                        <linearGradient id="dayEv" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.22} />
                          <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.03} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid vertical={false} stroke={chartTheme.grid} strokeDasharray="4 4" />
                      <XAxis dataKey="hour" tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: chartTheme.tick }} axisLine={false} tickLine={false} width={40} />
                      <Tooltip contentStyle={chartTheme.tooltip} />
                      <Area
                        type="monotone"
                        dataKey="solar"
                        stroke={chartTheme.palette.emerald}
                        fill="url(#daySolar)"
                        strokeWidth={chartTheme.stroke.primary}
                        filter="url(#solarAreaGlow)"
                      />
                      <Area
                        type="monotone"
                        dataKey="household"
                        stroke={chartTheme.palette.sky}
                        fill="url(#dayHousehold)"
                        strokeWidth={1.8}
                        filter="url(#loadAreaGlow)"
                      />
                      <Area type="monotone" dataKey="heatPump" stroke={chartTheme.palette.indigo} fill="url(#dayHeatPump)" strokeWidth={1.7} />
                      <Area type="monotone" dataKey="ev" stroke={chartTheme.palette.violet} fill="url(#dayEv)" strokeWidth={1.7} />
                      <Line type="monotone" dataKey="batteryDischarge" stroke={chartTheme.palette.cyan} strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="batteryCharge" stroke={chartTheme.palette.cyan} strokeDasharray="4 4" strokeWidth={1.8} dot={false} />
                      <Line
                        type="monotone"
                        dataKey="grid"
                        stroke={chartTheme.palette.slateMid}
                        strokeDasharray="6 5"
                        strokeWidth={chartTheme.stroke.secondary}
                        dot={false}
                        filter="url(#gridLineGlow)"
                      />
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

function buildGoalKpi(result: AnalyzeResponse | null): { value: string; label: string; context: string } {
  if (!result) {
    return {
      value: "Recommendation pending",
      label: "Waiting for objective output",
      context: "Run the analysis to generate the objective-linked recommendation.",
    };
  }

  const objective = result.system_particulars?.optimization_objective ?? "balanced";

  if (objective === "independence") {
    return {
      value: formatPercent(result.self_sufficiency_ratio),
      label: "self-sufficiency for independence objective",
      context: "This recommendation prioritizes reducing grid reliance while maintaining technical feasibility.",
    };
  }

  if (objective === "financial") {
    return {
      value: formatEur(result.annual_cost_eur_for_heat_pump),
      label: "estimated annual heat-pump electricity cost",
      context: "This recommendation prioritizes annual operating cost reduction with current tariff assumptions.",
    };
  }

  return {
    value: formatPercent(result.self_sufficiency_ratio),
    label: "self-sufficiency under balanced objective",
    context: "This recommendation balances cost, autonomy, and system practicality for year-round operation.",
  };
}

function normalizeReason(reason: string): string {
  const normalized = reason
    .replace("Webapp-first analyze flow draait op dezelfde backend domeinlogica als notebooks.", "The analysis flow uses the same backend domain logic as notebook validation.")
    .replace("Resultaat gebruikt expliciete aannames voor prijzen en componentstatussen.", "The result uses explicit assumptions for prices and component statuses.")
    .replace("Zelfvoorzieningsratio is indicatief en bedoeld voor scenariovergelijking.", "The self-sufficiency ratio is indicative and intended for scenario comparison.");

  return normalized;
}

function buildBalanceBars(result: AnalyzeResponse | null): Array<{ label: string; value: number; kind: "supply" | "demand" | "grid" }> {
  if (!result) {
    return [];
  }

  return [
    { label: "PV", value: Math.round(result.annual_pv_kwh), kind: "supply" },
    { label: "Battery", value: Math.round(result.annual_battery_shifted_kwh), kind: "supply" },
    { label: "Household", value: Math.round(result.annual_household_kwh), kind: "demand" },
    { label: "Heat pump", value: Math.round(result.annual_heat_pump_kwh), kind: "demand" },
    { label: "EV", value: Math.round(result.annual_ev_kwh), kind: "demand" },
    { label: "Grid", value: Math.round(result.annual_grid_import_kwh), kind: "grid" },
  ];
}

function formatCompactKwh(value: number): string {
  if (value >= 1000) {
    return `${Math.round(value / 1000)}k`;
  }
  return `${Math.round(value).toLocaleString("en-US")}`;
}

function buildDayProfile(result: AnalyzeResponse | null): Array<{
  hour: string;
  solar: number;
  household: number;
  heatPump: number;
  ev: number;
  batteryDischarge: number;
  batteryCharge: number;
  grid: number;
}> {
  if (!result) {
    return [];
  }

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

  const solarAnnual = Math.max(0, result.annual_pv_kwh);
  const householdAnnual = Math.max(0, result.annual_household_kwh);
  const heatPumpAnnual = Math.max(0, result.annual_heat_pump_kwh);
  const evAnnual = Math.max(0, result.annual_ev_kwh);
  const batteryAnnual = Math.max(0, result.annual_battery_shifted_kwh);
  const solarDaily = solarAnnual / 365;
  const householdDaily = householdAnnual / 365;
  const heatPumpDaily = heatPumpAnnual / 365;
  const evDaily = evAnnual / 365;
  const batteryDaily = batteryAnnual / 365;

  const hours = Array.from({ length: 24 }, (_, hour) => {
    const solarShape = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI));
    const eveningPeak = hour >= 17 && hour <= 22 ? 1.22 : 1;
    const morningPeak = hour >= 6 && hour <= 8 ? 1.14 : 1;
    const hpPeak = hour >= 5 && hour <= 8 ? 1.32 : hour >= 18 && hour <= 22 ? 1.18 : 0.92;
    const evPeak = hour >= 19 && hour <= 23 ? 2.0 : 0.42;
    const baseLoadShape = (0.75 + (morningPeak - 1) + (eveningPeak - 1)) / 0.75;
    const batteryChargeShape = hour >= 10 && hour <= 15 ? 1 : 0;
    const batteryDischargeShape = hour >= 18 && hour <= 23 ? 1 : 0;

    const solar = Number((solarDaily * solarShape * 0.17).toFixed(1));
    const household = Number(((householdDaily / 24) * baseLoadShape).toFixed(1));
    const heatPump = Number(((heatPumpDaily / 24) * hpPeak).toFixed(1));
    const ev = Number(((evDaily / 24) * evPeak).toFixed(1));

    const batteryCharge = Number((batteryDaily * batteryChargeShape * 0.085).toFixed(1));
    const batteryDischarge = Number((batteryDaily * batteryDischargeShape * 0.078).toFixed(1));

    const totalLoad = household + heatPump + ev + batteryCharge;
    const grid = Number(Math.max(0, totalLoad - solar - batteryDischarge).toFixed(1));

    return {
      hour: `${String(hour).padStart(2, "0")}:00`,
      solar,
      household,
      heatPump,
      ev,
      batteryDischarge,
      batteryCharge,
      grid,
    };
  });

  return hours;
}

function formatKwh(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "-";
  }
  return `${Math.round(value).toLocaleString("en-US")} kWh`;
}

function formatPercent(ratio: number | null | undefined): string {
  if (ratio === null || ratio === undefined || Number.isNaN(ratio)) {
    return "-";
  }
  return `${Math.round(ratio * 100).toLocaleString("en-US")}%`;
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
