import { useEffect, useRef } from "react";

interface CountdownTimerProps {
  remaining: number;
  total: number;
  accent: string;
  onTick: () => void;
  onReset: () => void;
}

const ACCENT_TEXT: Record<string, string> = {
  blue: "text-blue-400",
  amber: "text-amber-400",
  teal: "text-teal-400",
};

const ACCENT_RING: Record<string, string> = {
  blue: "stroke-blue-500",
  amber: "stroke-amber-500",
  teal: "stroke-teal-500",
};

function format(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export function CountdownTimer({ remaining, total, accent, onTick, onReset }: CountdownTimerProps) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (remaining <= 0) return;
    intervalRef.current = setInterval(onTick, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [remaining <= 0, onTick]); // eslint-disable-line react-hooks/exhaustive-deps

  const pct = total > 0 ? remaining / total : 0;
  const R = 26;
  const C = 2 * Math.PI * R;
  const expired = remaining <= 0;

  return (
    <div className="flex items-center gap-3">
      <div className="relative h-16 w-16 shrink-0">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r={R} className="stroke-slate-700/60" strokeWidth="5" fill="none" />
          <circle
            cx="32"
            cy="32"
            r={R}
            className={`${ACCENT_RING[accent] ?? "stroke-blue-500"} transition-all duration-1000 ease-linear`}
            strokeWidth="5"
            fill="none"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - pct)}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          {expired ? "END" : "SEC"}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Security Timer
        </p>
        <p
          className={`font-mono text-2xl font-semibold tabular-nums ${
            expired ? "text-rose-400" : ACCENT_TEXT[accent] ?? "text-blue-400"
          }`}
        >
          {format(Math.max(0, remaining))}
        </p>
        <button
          onClick={onReset}
          className="mt-0.5 text-xs font-medium text-slate-400 transition hover:text-white"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
