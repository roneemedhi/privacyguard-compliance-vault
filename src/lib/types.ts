export type Severity = "low" | "medium" | "high" | "critical";

export interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  checked: boolean;
}

export interface Incident {
  id: string;
  title: string;
  severity: Severity;
  status: "open" | "investigating" | "resolved";
  timestamp: number;
}

export interface ComplianceCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  icon: string;
  checklist: ChecklistItem[];
  incidents: Incident[];
  timerDuration: number;
}

export type CategoryId = "gdpr" | "fca" | "hipaa";

export interface VaultState {
  expandedId: CategoryId | null;
  categories: Record<CategoryId, ComplianceCategory>;
  timers: Record<CategoryId, number>;
}
