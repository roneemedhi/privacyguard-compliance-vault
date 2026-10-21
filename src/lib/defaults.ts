import type { ComplianceCategory, CategoryId, VaultState } from "./types";

export const CATEGORY_ORDER: CategoryId[] = ["gdpr", "fca", "hipaa"];

export const DEFAULT_CATEGORIES: Record<CategoryId, ComplianceCategory> = {
  gdpr: {
    id: "gdpr",
    name: "General Data Protection Regulation",
    shortName: "GDPR",
    description: "European Union data privacy & protection framework (EU 2016/679)",
    accent: "blue",
    icon: "Shield",
    timerDuration: 7200,
    checklist: [
      {
        id: "gdpr-1",
        label: "Data Subject Consent Recorded",
        description: "Verified opt-in consent logs for all processing activities.",
        checked: true,
      },
      {
        id: "gdpr-2",
        label: "Right to Erasure Procedure Active",
        description: "30-day deletion pipeline operational for subject requests.",
        checked: true,
      },
      {
        id: "gdpr-3",
        label: "Cross-Border Transfer Mechanism Filed",
        description: "SCCs or adequacy decisions documented for non-EU flows.",
        checked: false,
      },
      {
        id: "gdpr-4",
        label: "DPO Appointment Registered",
        description: "Data Protection Officer registered with supervisory authority.",
        checked: true,
      },
      {
        id: "gdpr-5",
        label: "72-Hour Breach Notification Drill",
        description: "Last tabletop exercise completed within 90 days.",
        checked: false,
      },
    ],
    incidents: [
      {
        id: "g-i1",
        title: "Unencrypted backup tape located offsite",
        severity: "high",
        status: "investigating",
        timestamp: Date.now() - 86400000 * 2,
      },
      {
        id: "g-i2",
        title: "Marketing list lacks granular opt-in",
        severity: "medium",
        status: "open",
        timestamp: Date.now() - 86400000,
      },
    ],
  },
  fca: {
    id: "fca",
    name: "Financial Conduct Authority",
    shortName: "FCA",
    description: "UK financial services conduct & reporting standards",
    accent: "amber",
    icon: "Landmark",
    timerDuration: 3600,
    checklist: [
      {
        id: "fca-1",
        label: "Client Money Segregation Audited",
        description: "Quarterly reconciliation of client vs firm accounts.",
        checked: true,
      },
      {
        id: "fca-2",
        label: "SMCR Statements of Responsibility Filed",
        description: "Senior Managers & Certification Regime records current.",
        checked: true,
      },
      {
        id: "fca-3",
        label: "Transaction Reports Submitted (MiFID II)",
        description: "RTS 22 reports filed within T+1 deadline.",
        checked: false,
      },
      {
        id: "fca-4",
        label: "Financial Crime Risk Assessment Refreshed",
        description: "Annual AML/CTF assessment reviewed by board.",
        checked: true,
      },
      {
        id: "fca-5",
        label: "Vulnerable Customer Policy Reviewed",
        description: "FG 21/1 guidance reflected in operational procedures.",
        checked: false,
      },
    ],
    incidents: [
      {
        id: "f-i1",
        title: "Late transaction report to FCA",
        severity: "critical",
        status: "open",
        timestamp: Date.now() - 86400000 * 3,
      },
    ],
  },
  hipaa: {
    id: "hipaa",
    name: "Health Insurance Portability & Accountability Act",
    shortName: "HIPAA",
    description: "US protected health information security & privacy rules",
    accent: "teal",
    icon: "HeartPulse",
    timerDuration: 5400,
    checklist: [
      {
        id: "hipaa-1",
        label: "Encryption at Rest Validated",
        description: "AES-256 verified across all PHI storage volumes.",
        checked: true,
      },
      {
        id: "hipaa-2",
        label: "BAA Signed with All Subcontractors",
        description: "Business Associate Agreements current for every vendor.",
        checked: true,
      },
      {
        id: "hipaa-3",
        label: "Access Logs Retained 6 Years",
        description: "Audit controls meet §164.312(b) retention requirement.",
        checked: true,
      },
      {
        id: "hipaa-4",
        label: "Workforce Sanction Policy Enforced",
        description: "Documented sanctions for PHI misuse applied uniformly.",
        checked: false,
      },
      {
        id: "hipaa-5",
        label: "Annual Risk Analysis Completed",
        description: "§164.308(a)(1)(ii)(A) risk assessment refreshed yearly.",
        checked: false,
      },
    ],
    incidents: [
      {
        id: "h-i1",
        title: "Clinician accessed record without treatment relationship",
        severity: "high",
        status: "investigating",
        timestamp: Date.now() - 86400000 * 5,
      },
      {
        id: "h-i2",
        title: "Fax containing PHI misdirected to wrong clinic",
        severity: "medium",
        status: "resolved",
        timestamp: Date.now() - 86400000 * 8,
      },
    ],
  },
};

export const DEFAULT_STATE: VaultState = {
  expandedId: "gdpr",
  categories: DEFAULT_CATEGORIES,
  timers: {
    gdpr: DEFAULT_CATEGORIES.gdpr.timerDuration,
    fca: DEFAULT_CATEGORIES.fca.timerDuration,
    hipaa: DEFAULT_CATEGORIES.hipaa.timerDuration,
  },
};

export const STORAGE_KEY = "privacyguard.vault.v1";
