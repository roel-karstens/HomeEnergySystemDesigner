import { ArrowRight } from "lucide-react";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

type EliteButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "subtle";
};

/**
 * Primary action button — graphite gradient with an emerald arrow accent.
 * Rule: emerald never fills a button; it only appears as the arrow icon.
 *
 * "subtle" variant: translucent white fill for secondary actions.
 */
export function EliteButton({ children, variant = "primary", className = "", style, ...props }: EliteButtonProps) {
  const base =
    "group relative inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.06em] " +
    "transition-all duration-[200ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] " +
    "hover:-translate-y-0.5 active:scale-[0.98] " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 " +
    "disabled:pointer-events-none disabled:opacity-50 ";

  if (variant === "subtle") {
    return (
      <button
        {...props}
        className={`${base} overflow-hidden border border-[rgba(148,163,184,0.3)] bg-white/92 text-[#0F172A] shadow-[0_12px_24px_-22px_rgba(15,23,42,0.28)] ${className}`}
        style={style}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(180px circle at 50% -24px, rgba(16,185,129,0.15), rgba(16,185,129,0) 68%)",
          }}
        />
        <span className="relative">{children}</span>
        <ArrowRight className="relative h-3.5 w-3.5 text-[#059669] transition-transform duration-[200ms] group-hover:translate-x-[3px]" />
      </button>
    );
  }

  return (
    <button
      {...props}
      className={`${base} overflow-hidden border border-white/[0.08] text-white shadow-[0_18px_34px_-22px_rgba(15,23,42,0.58),inset_0_1px_0_rgba(255,255,255,0.06)] ${className}`}
      style={{ background: "linear-gradient(180deg, #27272A 0%, #09090B 100%)", ...style }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl p-px opacity-70"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 50%, rgba(255,255,255,0.14) 0deg, rgba(16,185,129,0.48) 78deg, rgba(255,255,255,0.1) 180deg, rgba(16,185,129,0.22) 258deg, rgba(255,255,255,0.14) 360deg)",
        }}
      >
        <span className="block h-full w-full rounded-[11px] bg-[linear-gradient(180deg,#27272A_0%,#09090B_100%)]" />
      </span>

      {/* Emerald glow that appears on hover — radial, top-center */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(200px circle at 50% -24px, rgba(16,185,129,0.24), transparent 68%)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[-24%] -z-10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.26), transparent 66%)" }}
      />
      <span className="relative">{children}</span>
      <ArrowRight
        aria-hidden
        className="relative h-3.5 w-3.5 text-[#10B981] transition-transform duration-[200ms] group-hover:translate-x-[3px]"
      />
    </button>
  );
}
