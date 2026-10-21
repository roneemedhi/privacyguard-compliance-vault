import { useState, useEffect, useCallback } from "react";
import type { VaultState } from "./types";
import { DEFAULT_STATE, DEFAULT_CATEGORIES, STORAGE_KEY, CATEGORY_ORDER } from "./defaults";

function loadState(): VaultState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<VaultState>;
    // Merge defaults with persisted to guard against missing keys after schema changes.
    const categories = { ...DEFAULT_CATEGORIES };
    for (const id of CATEGORY_ORDER) {
      const saved = parsed.categories?.[id];
      if (saved) {
        categories[id] = { ...DEFAULT_CATEGORIES[id], ...saved };
      }
    }
    return {
      expandedId: parsed.expandedId ?? DEFAULT_STATE.expandedId,
      categories,
      timers: { ...DEFAULT_STATE.timers, ...(parsed.timers ?? {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useVault() {
  const [state, setState] = useState<VaultState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be full or blocked; fail silently in a prototype.
    }
  }, [state]);

  const togglePanel = useCallback((id: import("./types").CategoryId) => {
    setState((prev) => ({ ...prev, expandedId: prev.expandedId === id ? null : id }));
  }, []);

  const toggleChecklistItem = useCallback(
    (catId: import("./types").CategoryId, itemId: string) => {
      setState((prev) => {
        const cat = prev.categories[catId];
        const checklist = cat.checklist.map((item) =>
          item.id === itemId ? { ...item, checked: !item.checked } : item,
        );
        return {
          ...prev,
          categories: { ...prev.categories, [catId]: { ...cat, checklist } },
        };
      });
    },
    [],
  );

  const addIncident = useCallback(
    (catId: import("./types").CategoryId, title: string) => {
      if (!title.trim()) return;
      const incident = {
        id: `${catId[0]}-${Date.now()}`,
        title: title.trim(),
        severity: "medium" as const,
        status: "open" as const,
        timestamp: Date.now(),
      };
      setState((prev) => {
        const cat = prev.categories[catId];
        return {
          ...prev,
          categories: {
            ...prev.categories,
            [catId]: { ...cat, incidents: [incident, ...cat.incidents] },
          },
        };
      });
    },
    [],
  );

  const setIncidentStatus = useCallback(
    (catId: import("./types").CategoryId, incidentId: string, status: import("./types").Incident["status"]) => {
      setState((prev) => {
        const cat = prev.categories[catId];
        const incidents = cat.incidents.map((inc) =>
          inc.id === incidentId ? { ...inc, status } : inc,
        );
        return {
          ...prev,
          categories: { ...prev.categories, [catId]: { ...cat, incidents } },
        };
      });
    },
    [],
  );

  const resetTimer = useCallback((catId: import("./types").CategoryId) => {
    setState((prev) => ({
      ...prev,
      timers: { ...prev.timers, [catId]: prev.categories[catId].timerDuration },
    }));
  }, []);

  const tickTimer = useCallback((catId: import("./types").CategoryId) => {
    setState((prev) => {
      const remaining = prev.timers[catId];
      if (remaining <= 0) return prev;
      return { ...prev, timers: { ...prev.timers, [catId]: remaining - 1 } };
    });
  }, []);

  return { state, togglePanel, toggleChecklistItem, addIncident, setIncidentStatus, resetTimer, tickTimer };
}
