import { ArrowDown, Bolt } from "lucide-react";
import { EliteButton } from "../ui/EliteButton";

interface HeroSectionProps {
  onStart: () => void;
}

const outputPreview = {
  config: "6.4 kWp solar · 10 kWh battery · 11 kW heat pump",
  rows: [
    { label: "Self-supply", value: "68%" },
    { label: "Annual saving", value: "€ 846" },
    { label: "Payback", value: "5.4 yr" },
  ] as { label: string; value: string }[],
};

const steps = [
  {
    index: "01",
    heading: "Define the objective first",
    body: "Savings, self-consumption or resilience lead to different configurations. The system needs to know which tradeoff matters before it can rank options.",
  },
  {
    index: "02",
    heading: "Simulate hour by hour",
    body: "The value of a battery or EV charger depends on when production, consumption and tariffs intersect. A daily load profile is built from your inputs to capture the timing.",
  },
  {
    index: "03",
    heading: "Read the reasoning, not just the score",
    body: "The output is a configuration with the logic attached — which assumption drives the result and where the main uncertainty sits.",
  },
];

const scenarios = [
  {
    tag: "Savings-first",
    value: "€ 1,246",
    valueLabel: "annual savings",
    detail: "Highest annual savings from coordinated PV usage, EV charging in low-cost hours, and evening battery discharge.",
  },
  {
    tag: "Independence-first",
    value: "68%",
    valueLabel: "self-supply ratio",
    detail: "Oversized solar and storage. More resilience, higher upfront cost.",
  },
  {
    tag: "Balanced",
    value: "5.6 yr",
    valueLabel: "payback period",
    detail: "Best overall return with lower system complexity.",
  },
];

const heroImageSrc = `${import.meta.env.BASE_URL}images/aerial-view-modern-eco-house-solar-panels-roof-electric-car-parked-lush-green-garden-sunset-ev-actively-422831190.jpg`;
const dashboardImageSrc = `${import.meta.env.BASE_URL}images/dashboard-energy-flow-isometric.jpeg`;
const systemImageSrc = `${import.meta.env.BASE_URL}images/dashboard-energy-flow-isometric.jpeg`;
const storyImageSrc = `${import.meta.env.BASE_URL}images/hero-house-ev.jpeg`;

export function HeroSection({ onStart }: HeroSectionProps) {
  const scrollToStory = () => {
    document.getElementById("landing-story")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="relative min-h-[100vh] snap-start overflow-hidden bg-[#0B0B0D] text-white">
        <img
          src={heroImageSrc}
          alt="Aerial view of a modern home with solar panels and an electric vehicle"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,13,0.22)_0%,rgba(11,11,13,0.46)_42%,rgba(11,11,13,0.84)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_18%,rgba(16,185,129,0.18),transparent_22%),radial-gradient(circle_at_18%_82%,rgba(255,255,255,0.08),transparent_26%)]" />

        <div className="relative mx-auto flex min-h-[100vh] w-full max-w-[1600px] flex-col justify-between px-5 pb-8 pt-6 sm:px-8 lg:px-12 lg:pb-10 lg:pt-8">
          <div className="reveal flex items-center justify-between" style={{ animationDelay: "0ms" }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/78 backdrop-blur-sm">
              <Bolt className="h-3.5 w-3.5 text-[#10B981]" />
              EnergyOS
            </div>
            <button
              type="button"
              onClick={scrollToStory}
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[11px] uppercase tracking-[0.08em] text-white/70 backdrop-blur-sm transition-colors hover:text-white sm:inline-flex"
            >
              Explore
              <ArrowDown className="h-3.5 w-3.5 text-[#10B981]" />
            </button>
          </div>

          <div className="grid items-end gap-10 pb-4 lg:grid-cols-[minmax(0,760px)_1fr] lg:pb-8">
            <div className="reveal" style={{ animationDelay: "70ms" }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/72">
                Whole-home energy intelligence
              </p>
              <h1 className="mt-4 max-w-[12ch] text-balance text-[42px] font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-[68px] lg:text-[92px]">
                One decision for your whole home.
              </h1>
              <p className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-white/78 sm:text-[18px]">
                Model solar, battery, EV charging and heat pump behavior together, then see which setup actually wins before you spend.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <EliteButton onClick={onStart}>Start home analysis</EliteButton>
                <button
                  type="button"
                  onClick={scrollToStory}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/18 bg-white/8 px-5 py-2.5 text-[13px] font-semibold text-white/88 backdrop-blur-sm transition-all duration-[200ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  See how it works
                  <ArrowDown className="h-3.5 w-3.5 text-[#10B981]" />
                </button>
              </div>
            </div>

            <div className="reveal self-end justify-self-end" style={{ animationDelay: "140ms" }}>
              <div className="rounded-xl border border-white/12 bg-black/40 p-4 backdrop-blur-md sm:min-w-[300px]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40">Example output</p>
                <p className="mt-2 text-[12px] leading-5 text-white/62">{outputPreview.config}</p>
                <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {outputPreview.rows.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4">
                      <span className="text-[12px] text-white/50">{row.label}</span>
                      <span className="font-mono-num text-[15px] font-semibold text-white">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="landing-story" className="min-h-[100vh] snap-start bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1600px] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-start lg:gap-10">
          <div className="reveal" style={{ animationDelay: "0ms" }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">The problem with how upgrades get sold</p>
            <h2 className="mt-3 max-w-[14ch] text-balance text-[32px] font-semibold leading-tight tracking-[-0.03em] text-[#0F172A] sm:text-[46px]">
              Energy upgrades are still bought in fragments.
            </h2>
            <div className="reveal mt-5 grid gap-4 text-[16px] leading-7 text-[#475569]" style={{ animationDelay: "70ms" }}>
              <p>
                A battery is quoted without the EV. Solar is sized without the heat pump. Payback is shown without the actual timing of your usage. The homeowner gets product advice, not system advice.
              </p>
              <p>
                EnergyOS is built to answer the harder question: which configuration is technically and financially most logical for this specific home, given the way the household actually lives and consumes energy.
              </p>
              <div className="rounded-xl border border-[rgba(148,163,184,0.22)] bg-[#F8FAFC] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">What changes</p>
                <p className="mt-2 text-[14px] leading-6 text-[#0F172A]">One objective, one full-house model, one recommendation with assumptions visible.</p>
              </div>
            </div>
          </div>
          <div className="reveal overflow-hidden rounded-xl border border-[rgba(148,163,184,0.2)] bg-[#F8FAFC]" style={{ animationDelay: "110ms" }}>
            <img src={storyImageSrc} alt="Home and EV context for integrated energy planning" className="h-full min-h-[340px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="snap-start bg-[#F8FAFC] px-5 pb-20 pt-20 sm:px-8 lg:px-12 lg:pb-28 lg:pt-28">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="grid gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
            <div className="reveal relative min-h-[480px] overflow-hidden rounded-xl bg-[#0B0B0D]" style={{ animationDelay: "0ms" }}>
              <img
                src={systemImageSrc}
                alt="Whole-home energy system layout"
                className="absolute inset-0 h-full w-full object-contain bg-[#0B0B0D] p-4 sm:p-6"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,13,0.18)_0%,rgba(11,11,13,0.68)_100%)]" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/62">Whole-home model</p>
                <p className="mt-2 max-w-[20ch] text-[28px] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[38px]">
                  Solar, storage, charging and heating treated as one system.
                </p>
              </div>
            </div>

            <div className="divide-y divide-[rgba(148,163,184,0.14)]">
              {steps.map((step, i) => (
                <div
                  key={step.index}
                  className="reveal grid gap-3 py-8 lg:py-10"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-start gap-5">
                    <span className="font-mono-num mt-0.5 shrink-0 text-[12px] font-semibold tracking-[0.06em] text-[#94A3B8]">{step.index}</span>
                    <div>
                      <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.02em] text-[#0F172A]">{step.heading}</h3>
                      <p className="mt-2.5 text-[14px] leading-7 text-[#64748B]">{step.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-[100vh] snap-start bg-[#0B0B0D] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1600px] gap-10 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-16">
          <div className="reveal" style={{ animationDelay: "0ms" }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/55">Explainable advice</p>
            <h2 className="mt-3 max-w-[11ch] text-balance text-[32px] font-semibold leading-tight tracking-[-0.03em] sm:text-[48px]">
              See the system think before you trust the answer.
            </h2>
            <p className="mt-5 max-w-[34rem] text-[16px] leading-8 text-white/70">
              Recommendations feel credible when the reasoning is visible: energy flows, costs, assumptions, confidence and scenario tradeoffs all live in the same view.
            </p>
          </div>

          <div className="reveal rounded-xl border border-white/10 bg-white/5 p-4 shadow-[0_22px_44px_-28px_rgba(0,0,0,0.58)] backdrop-blur-sm" style={{ animationDelay: "70ms" }}>
            <div className="rounded-lg border border-white/10 bg-[#0F172A]/70 p-4">
              <p className="text-[11px] uppercase tracking-[0.08em] text-white/60">Example analysis view</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-md bg-white/8 p-3">
                  <p className="text-[10px] uppercase tracking-[0.08em] text-white/55">Dispatch snapshot</p>
                  <svg viewBox="0 0 220 80" className="mt-2 h-16 w-full">
                    <defs>
                      <linearGradient id="heroDispatch" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.72" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.08" />
                      </linearGradient>
                    </defs>
                    <path d="M0,62 C22,58 38,44 58,46 C83,48 96,63 120,54 C145,45 162,23 184,30 C202,35 212,42 220,44 L220,80 L0,80 Z" fill="url(#heroDispatch)" />
                    <path d="M0,62 C22,58 38,44 58,46 C83,48 96,63 120,54 C145,45 162,23 184,30 C202,35 212,42 220,44" fill="none" stroke="#38BDF8" strokeWidth="2" />
                    <path d="M0,66 C26,67 46,60 69,58 C91,57 116,63 138,60 C162,57 182,50 220,52" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
                  </svg>
                </div>
                <div className="rounded-md bg-white/8 p-3">
                  <p className="text-[10px] uppercase tracking-[0.08em] text-white/55">Result summary</p>
                  <ul className="mt-2 space-y-1.5 text-[12px] text-white/78">
                    <li className="flex justify-between"><span>Self-supply</span><span className="font-mono-num">68%</span></li>
                    <li className="flex justify-between"><span>Annual PV</span><span className="font-mono-num">8,272 kWh</span></li>
                    <li className="flex justify-between"><span>Grid import</span><span className="font-mono-num">5,028 kWh</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-[100vh] snap-start bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="reveal max-w-[720px]" style={{ animationDelay: "0ms" }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">Three configurations, one home</p>
            <h2 className="mt-3 text-balance text-[32px] font-semibold leading-tight tracking-[-0.03em] text-[#0F172A] sm:text-[48px]">
              Compare the tradeoffs before you commit.
            </h2>
            <p className="mt-5 text-[16px] leading-8 text-[#64748B]">
              Different households want different outcomes. The right answer is rarely the biggest system. It is the one that fits the objective best.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
            <article className="reveal rounded-xl border-l-[3px] border-l-[#059669] bg-[#F8FAFC] p-8 lg:p-10" style={{ animationDelay: "70ms" }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#059669]">{scenarios[0].tag}</p>
              <p className="font-mono-num mt-6 text-[52px] font-semibold leading-none tracking-[-0.04em] text-[#0F172A]">{scenarios[0].value}</p>
              <p className="mt-1 text-[13px] text-[#94A3B8]">{scenarios[0].valueLabel}</p>
              <p className="mt-8 max-w-[40ch] text-[15px] leading-7 text-[#64748B]">{scenarios[0].detail}</p>
              <div className="mt-7 rounded-lg border border-[rgba(148,163,184,0.24)] bg-white p-4">
                <p className="text-[10px] uppercase tracking-[0.08em] text-[#94A3B8]">Example goal performance</p>
                <svg viewBox="0 0 320 84" className="mt-2 h-20 w-full">
                  <defs>
                    <linearGradient id="scenarioFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.42" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.04" />
                    </linearGradient>
                  </defs>
                  <path d="M0,70 C38,67 58,56 84,49 C106,44 132,48 156,37 C177,28 206,20 230,26 C258,34 278,40 320,38 L320,84 L0,84 Z" fill="url(#scenarioFill)" />
                  <path d="M0,70 C38,67 58,56 84,49 C106,44 132,48 156,37 C177,28 206,20 230,26 C258,34 278,40 320,38" fill="none" stroke="#059669" strokeWidth="2.2" />
                  <path d="M0,72 C39,73 68,63 96,62 C128,61 156,63 184,58 C214,53 260,50 320,48" fill="none" stroke="#475569" strokeWidth="1.9" strokeDasharray="5 4" />
                </svg>
              </div>
            </article>

            <div className="grid gap-4">
              {scenarios.slice(1).map((sc, i) => (
                <article
                  key={sc.tag}
                  className="reveal rounded-xl border border-[rgba(148,163,184,0.18)] bg-white p-6"
                  style={{ animationDelay: `${140 + i * 70}ms` }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">{sc.tag}</p>
                  <p className="font-mono-num mt-4 text-[34px] font-semibold tracking-[-0.03em] text-[#0F172A]">{sc.value}</p>
                  <p className="text-[12px] text-[#94A3B8]">{sc.valueLabel}</p>
                  <p className="mt-4 text-[14px] leading-7 text-[#64748B]">{sc.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-[100vh] snap-start bg-[#F8FAFC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto w-full max-w-[1200px] overflow-hidden rounded-xl bg-[#0B0B0D] px-6 py-12 text-white sm:px-10 lg:px-16 lg:py-16">
          <div className="reveal mx-auto max-w-[720px] text-center" style={{ animationDelay: "0ms" }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/56">Start with your home</p>
            <h2 className="mt-4 text-balance text-[32px] font-semibold leading-tight tracking-[-0.03em] sm:text-[50px]">
              Know the smartest energy upgrade before you spend.
            </h2>
            <p className="mt-5 text-[16px] leading-8 text-white/70">
              Build a full home profile, simulate the options and get one clear recommendation with the reasoning attached.
            </p>
            <div className="mt-8 flex justify-center">
              <EliteButton onClick={onStart}>Start home analysis</EliteButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
