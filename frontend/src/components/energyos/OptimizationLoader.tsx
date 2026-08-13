import { useEffect, useState } from "react";
import { PremiumCard } from "../ui/PremiumCard";

interface OptimizationLoaderProps {
  isAnalyzing: boolean;
  onForceExit: () => void;
}

export function OptimizationLoader({ isAnalyzing, onForceExit }: OptimizationLoaderProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!isAnalyzing) {
      return undefined;
    }

    setElapsedSeconds(0);
    const timer = window.setInterval(() => {
      setElapsedSeconds((value) => value + 1);
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [isAnalyzing]);

  return (
    <section className="grid min-h-[78vh] place-items-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-6xl space-y-6">
        <PremiumCard className="bg-[rgba(255,255,255,0.9)]">
          <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">Engineering run</p>
              <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.03em] text-[#0F172A]">Running backend analysis.</h2>
              <p className="mt-4 text-[15px] leading-7 text-[#64748B]">
                This state is tied to the real `/analyze` request. The app navigates automatically when the backend response arrives.
              </p>
              <div className="mt-6 rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                  <span>Request status</span>
                  <span className="font-mono-num text-[#0F172A]">{isAnalyzing ? "In progress" : "Complete"}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-[12px] sm:grid-cols-3">
                  <PhaseMetric label="Backend endpoint" value="/api/v1/analyze" />
                  <PhaseMetric label="Elapsed" value={`${elapsedSeconds}s`} />
                  <PhaseMetric label="Source" value="Live response" />
                </div>
                {isAnalyzing && elapsedSeconds >= 10 && (
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={onForceExit}
                      className="inline-flex items-center justify-center rounded-xl border border-[rgba(148,163,184,0.3)] bg-white px-3 py-2 text-[12px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
                    >
                      Continue with retry options
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <StatusRow
                title="Payload submitted"
                detail="Wizard data was mapped and sent to the backend contract."
                status="done"
              />
              <StatusRow
                title="Awaiting compute response"
                detail="The app is waiting for recommendation and metric values from the backend."
                status={isAnalyzing ? "active" : "done"}
              />
              <StatusRow
                title="Navigation"
                detail="Results screen opens immediately after the API promise resolves."
                status={isAnalyzing ? "queued" : "done"}
              />
            </div>
          </div>
        </PremiumCard>
      </div>
    </section>
  );
}

function PhaseMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white px-3 py-3 shadow-[0_8px_18px_-18px_rgba(15,23,42,0.2)]">
      <p className="text-[10px] uppercase tracking-[0.08em] text-[#94A3B8]">{label}</p>
      <p className="font-mono-num mt-2 text-[16px] font-semibold text-[#0F172A]">{value}</p>
    </div>
  );
}

function StatusRow({ title, detail, status }: { title: string; detail: string; status: "done" | "active" | "queued" }) {
  return (
    <div
      className={[
        "rounded-2xl border px-4 py-4 transition-all duration-300",
        status === "done"
          ? "border-[rgba(15,23,42,0.14)] bg-white"
          : status === "active"
            ? "border-[rgba(5,150,105,0.22)] bg-[rgba(248,250,252,0.92)]"
            : "border-[rgba(148,163,184,0.18)] bg-[rgba(248,250,252,0.72)]",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[14px] font-semibold text-[#0F172A]">{title}</p>
          <p className="mt-1 text-[13px] leading-6 text-[#64748B]">{detail}</p>
        </div>
        <span className="font-mono-num text-[12px] uppercase tracking-[0.08em] text-[#94A3B8]">{status}</span>
      </div>
    </div>
  );
}
