import { Shield, Landmark, HeartPulse, ChevronDown, Lock, AlertCircle } from "lucide-react";
import type { ComplianceCategory, CategoryId } from "../lib/types";
import { Checklist } from "./Checklist";
import { IncidentLog } from "./IncidentLog";
import { CountdownTimer } from "./CountdownTimer";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Landmark,
  HeartPulse,
};

const ACCENT_BAR: Record<string, string> = {
  blue: "from-blue-500 to-sky-400",
  amber: "from-amber-500 to-yellow-400",
  teal: "from-teal-500 to-emerald-400",
};

const ACCENT_TEXT: Record<string, string> = {
  blue: "text-blue-400",
  amber: "text-amber-400",
  teal: "text-teal-400",
};

interface PanelProps {
  category: ComplianceCategory;
  expanded: boolean;
  remaining: number;
  onToggle: (id: CategoryId) => void;
  onToggleItem: (catId: CategoryId, itemId: string) => void;
  onAddIncident: (catId: CategoryId, title: string) => void;
  onIncidentStatus: (catId: CategoryId, incidentId: string, status: import("../lib/types").Incident["status"]) => void;
  onTick: (catId: CategoryId) => void;
  onResetTimer: (catId: CategoryId) => void;
}

export function AccordionPanel({
  category,
  expanded,
  remaining,
  onToggle,
  onToggleItem,
  onAddIncident,
  onIncidentStatus,
  onTick,
  onResetTimer,
}: PanelProps) {
  const Icon = ICONS[category.icon] ?? Shield;
  const total = category.checklist.length;
  const done = category.checklist.filter((i) => i.checked).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const missed = total - done;
  const activeIncidents = category.incidents.filter((i) => i.status !== "resolved").length;
  const hasIssues = missed > 0 || activeIncidents > 0 || remaining <= 0;

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-slate-800/40 backdrop-blur transition-all duration-500 ${
        expanded
          ? "border-slate-600 shadow-2xl shadow-black/40"
          : hasIssues
            ? "animate-pulse border-rose-500/50"
            : "border-slate-700/60"
      }`}
    >
      {/* Header */}
      <button
        onClick={() => onToggle(category.id)}
        className="group relative flex w-full items-center gap-4 p-5 text-left transition hover:bg-slate-800/60"
      >
        <div className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${ACCENT_BAR[category.accent] ?? ACCENT_BAR.blue}`} />
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900/70 ${ACCENT_TEXT[category.accent] ?? ACCENT_TEXT.blue}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-white">{category.shortName}</h3>
            {hasIssues && expanded === false && (
              <AlertCircle className="h-4 w-4 text-rose-400" />
            )}
          </div>
          <p className="truncate text-xs text-slate-500">{category.description}</p>
        </div>
        <div className="hidden items-center gap-6 sm:flex">
          <div className="text-right">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">Compliance</p>
            <p className={`text-lg font-semibold tabular-nums ${pct === 100 ? "text-emerald-400" : ACCENT_TEXT[category.accent] ?? "text-blue-400"}`}>
              {pct}%
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">Open</p>
            <p className={`text-lg font-semibold tabular-nums ${activeIncidents > 0 ? "text-rose-400" : "text-slate-300"}`}>
              {activeIncidents}
            </p>
          </div>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      {/* Progress bar */}
      <div className="px-5">
        <div className="h-1 w-full overflow-hidden rounded-full bg-slate-700/50">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${ACCENT_BAR[category.accent] ?? ACCENT_BAR.blue} transition-all duration-700 ease-out`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Body */}
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-700/40 p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-700/50 bg-slate-900/40 p-4">
              <CountdownTimer
                remaining={remaining}
                total={category.timerDuration}
                accent={category.accent}
                onTick={() => onTick(category.id)}
                onReset={() => onResetTimer(category.id)}
              />
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Lock className="h-3.5 w-3.5" />
                <span>Vault locked to this session</span>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Checklist items={category.checklist} catId={category.id} accent={category.accent} onToggle={onToggleItem} />
              <IncidentLog
                incidents={category.incidents}
                catId={category.id}
                onAdd={onAddIncident}
                onStatusChange={onIncidentStatus}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
