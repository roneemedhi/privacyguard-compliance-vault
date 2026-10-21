import { useState } from "react";
import { Plus, ShieldAlert } from "lucide-react";
import type { Incident, CategoryId, Severity } from "../lib/types";

interface IncidentLogProps {
  incidents: Incident[];
  catId: CategoryId;
  onAdd: (catId: CategoryId, title: string) => void;
  onStatusChange: (catId: CategoryId, incidentId: string, status: Incident["status"]) => void;
}

const SEVERITY_STYLE: Record<Severity, string> = {
  low: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  high: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  critical: "bg-rose-500/15 text-rose-400 border-rose-500/30",
};

const STATUS_LABEL: Record<Incident["status"], string> = {
  open: "Open",
  investigating: "Investigating",
  resolved: "Resolved",
};

function relativeTime(ts: number): string {
  const diff = Date.now() - ts;
  const d = Math.floor(diff / 86400000);
  if (d >= 1) return `${d}d ago`;
  const h = Math.floor(diff / 3600000);
  if (h >= 1) return `${h}h ago`;
  const m = Math.floor(diff / 60000);
  return `${Math.max(1, m)}m ago`;
}

export function IncidentLog({ incidents, catId, onAdd, onStatusChange }: IncidentLogProps) {
  const [draft, setDraft] = useState("");
  const open = incidents.filter((i) => i.status !== "resolved").length;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(catId, draft);
    setDraft("");
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <ShieldAlert className="h-4 w-4" /> Vulnerability Incident Log
        </h4>
        <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-medium text-rose-400 tabular-nums">
          {open} active
        </span>
      </div>

      <form onSubmit={submit} className="mb-3 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Log a new vulnerability…"
          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500"
        />
        <button
          type="submit"
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-600"
        >
          <Plus className="h-4 w-4" /> Log
        </button>
      </form>

      {incidents.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-700 px-3 py-6 text-center text-sm text-slate-600">
          No incidents logged.
        </p>
      ) : (
        <ul className="space-y-2">
          {incidents.map((inc) => (
            <li
              key={inc.id}
              className="rounded-lg border border-slate-700/60 bg-slate-800/40 p-3 transition hover:border-slate-600"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-200">{inc.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{relativeTime(inc.timestamp)}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${SEVERITY_STYLE[inc.severity]}`}
                >
                  {inc.severity}
                </span>
              </div>
              <div className="mt-2 flex gap-1.5">
                {(["open", "investigating", "resolved"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => onStatusChange(catId, inc.id, st)}
                    className={`rounded-md px-2 py-1 text-xs font-medium transition ${
                      inc.status === st
                        ? "bg-slate-200 text-slate-900"
                        : "bg-slate-700/50 text-slate-400 hover:bg-slate-700"
                    }`}
                  >
                    {STATUS_LABEL[st]}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
