import { useMemo } from "react";
import { ShieldCheck, Activity, AlertTriangle, Clock } from "lucide-react";
import { useVault } from "./lib/storage";
import { CATEGORY_ORDER } from "./lib/defaults";
import { AccordionPanel } from "./components/AccordionPanel";

export default function App() {
  const { state, togglePanel, toggleChecklistItem, addIncident, setIncidentStatus, resetTimer, tickTimer } = useVault();

  const stats = useMemo(() => {
    let totalChecks = 0;
    let doneChecks = 0;
    let activeIncidents = 0;
    let expiredTimers = 0;
    for (const id of CATEGORY_ORDER) {
      const cat = state.categories[id];
      totalChecks += cat.checklist.length;
      doneChecks += cat.checklist.filter((i) => i.checked).length;
      activeIncidents += cat.incidents.filter((i) => i.status !== "resolved").length;
      if (state.timers[id] <= 0) expiredTimers += 1;
    }
    return {
      totalChecks,
      doneChecks,
      activeIncidents,
      expiredTimers,
      overallPct: totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0,
    };
  }, [state]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Ambient gradient */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-teal-400 shadow-lg shadow-blue-500/20">
              <ShieldCheck className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                PrivacyGuard
              </h1>
              <p className="text-sm text-slate-500">Executive Regulatory Compliance Vault</p>
            </div>
          </div>

          {/* Stat cards */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard
              icon={<Activity className="h-4 w-4" />}
              label="Overall Compliance"
              value={`${stats.overallPct}%`}
              accent={stats.overallPct === 100 ? "emerald" : "blue"}
            />
            <StatCard
              icon={<ShieldCheck className="h-4 w-4" />}
              label="Checks Verified"
              value={`${stats.doneChecks}/${stats.totalChecks}`}
              accent="teal"
            />
            <StatCard
              icon={<AlertTriangle className="h-4 w-4" />}
              label="Active Incidents"
              value={String(stats.activeIncidents)}
              accent={stats.activeIncidents > 0 ? "rose" : "slate"}
            />
            <StatCard
              icon={<Clock className="h-4 w-4" />}
              label="Expired Timers"
              value={String(stats.expiredTimers)}
              accent={stats.expiredTimers > 0 ? "rose" : "slate"}
            />
          </div>
        </header>

        {/* Accordion Vault */}
        <section className="space-y-3">
          {CATEGORY_ORDER.map((id) => (
            <AccordionPanel
              key={id}
              category={state.categories[id]}
              expanded={state.expandedId === id}
              remaining={state.timers[id]}
              onToggle={togglePanel}
              onToggleItem={toggleChecklistItem}
              onAddIncident={addIncident}
              onIncidentStatus={setIncidentStatus}
              onTick={tickTimer}
              onResetTimer={resetTimer}
            />
          ))}
        </section>

        <footer className="mt-10 flex items-center justify-between text-xs text-slate-600">
          <span>Session persistence via browser localStorage</span>
          <span>PrivacyGuard Prototype</span>
        </footer>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: "blue" | "teal" | "emerald" | "rose" | "slate";
}

const ACCENT: Record<StatCardProps["accent"], string> = {
  blue: "text-blue-400",
  teal: "text-teal-400",
  emerald: "text-emerald-400",
  rose: "text-rose-400",
  slate: "text-slate-300",
};

function StatCard({ icon, label, value, accent }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 backdrop-blur transition hover:border-slate-700">
      <div className="flex items-center gap-2 text-slate-500">
        {icon}
        <span className="text-[11px] font-medium uppercase tracking-wider">{label}</span>
      </div>
      <p className={`mt-2 text-2xl font-semibold tabular-nums ${ACCENT[accent]}`}>{value}</p>
    </div>
  );
}
