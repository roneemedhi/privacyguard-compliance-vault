import { Check, AlertTriangle } from "lucide-react";
import type { ChecklistItem, CategoryId } from "../lib/types";

interface ChecklistProps {
  items: ChecklistItem[];
  catId: CategoryId;
  accent: string;
  onToggle: (catId: CategoryId, itemId: string) => void;
}

const CHECK_RING: Record<string, string> = {
  blue: "peer-checked:border-blue-500 peer-checked:bg-blue-500/10",
  amber: "peer-checked:border-amber-500 peer-checked:bg-amber-500/10",
  teal: "peer-checked:border-teal-500 peer-checked:bg-teal-500/10",
};

const CHECK_ICON: Record<string, string> = {
  blue: "text-blue-400",
  amber: "text-amber-400",
  teal: "text-teal-400",
};

export function Checklist({ items, catId, accent, onToggle }: ChecklistProps) {
  const missed = items.filter((i) => !i.checked).length;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Verification Checklist
        </h4>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium tabular-nums ${
            missed > 0
              ? "animate-pulse bg-rose-500/15 text-rose-400"
              : "bg-emerald-500/15 text-emerald-400"
          }`}
        >
          {missed > 0 ? `${missed} missed` : "All clear"}
        </span>
      </div>
      <ul className="space-y-2">
        {items.map((item) => {
          const isMissed = !item.checked;
          return (
            <li
              key={item.id}
              className={`rounded-lg border p-3 transition-all duration-300 ${
                isMissed
                  ? "animate-[flash_1.2s_ease-in-out_2] border-rose-500/40 bg-rose-500/5"
                  : "border-slate-700/60 bg-slate-800/40 hover:border-slate-600"
              }`}
            >
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => onToggle(catId, item.id)}
                  className="peer sr-only"
                />
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all ${
                    CHECK_RING[accent] ?? CHECK_RING.blue
                  } border-slate-600 bg-slate-900/60`}
                >
                  {item.checked && <Check className={`h-3.5 w-3.5 ${CHECK_ICON[accent] ?? CHECK_ICON.blue}`} strokeWidth={3} />}
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-200">{item.label}</span>
                    {isMissed && (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                    )}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">{item.description}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
