/* ──────────────────────────────────────────────────────────────────────
   Shared domain types (ported & extended from cac-lite-app)
   ────────────────────────────────────────────────────────────────────── */

export type Severity = "high" | "medium" | "low";

/* ─── Patient (canonical registry) ──────────────────────────────────
   Sensitive fields below are PII under RGPD. Render through the
   helpers in `lib/pii.ts` (mask by default, reveal as audit action).
   ────────────────────────────────────────────────────────────────── */

export type BloodType =
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-";

export type PatientRiskFlag =
  | "polifarmacia"
  | "idoso-fragil"
  | "alto-risco"
  | "frequentador"
  | "alergia-grave"
  | "gravida";

export type Subsistema =
  | "SNS"
  | "ADSE"
  | "SAMS"
  | "Multicare"
  | "Médis"
  | "AdvanceCare"
  | "Future Healthcare";

export interface Patient {
  /** Internal Medical Record Number — local to the institution. */
  mrn: string;
  /** Pseudonymised display name (e.g. "R. Almeida, Sra.") — safe-by-default. */
  name: string;
  age: number;
  sex: "M" | "F";
  bed?: string;

  /* ── PT identifiers (PII) ── */
  /** Número de Utente do SNS — 9 digits. Primary clinical identifier in PT. */
  utenteSns?: string;
  /** Número de Identificação Fiscal — 9 digits. */
  nif?: string;
  /** Full unredacted name (e.g. "Rita Maria de Almeida"). Reveal-only. */
  fullName?: string;
  /** ISO date (YYYY-MM-DD). */
  dob?: string;

  /* ── Contact (PII) ── */
  /** E.164 PT mobile, normalised "+3519XXXXXXXX". */
  phone?: string;
  email?: string;
  /** Código postal "XXXX-XXX". */
  postalCode?: string;
  district?: string;
  parish?: string;

  /* ── Clinical context ── */
  bloodType?: BloodType;
  allergies?: string[];
  chronicConditions?: string[];
  subsistema?: Subsistema;
  familyDoctor?: string;
  /** USF / Centro de Saúde de inscrição. */
  healthCenter?: string;
  lastEncounterAt?: string;
  riskFlags?: PatientRiskFlag[];
}

/* ─── MediGuard ─────────────────────────────────────────────────────── */

export type AlertStatus =
  | "pending"
  | "acknowledged"
  | "deferred"
  | "overridden";

export interface MedAlert {
  id: string;
  patient: Patient;
  drugName: string;
  dose: string;
  route: string;
  severity: Severity;
  detectedAt: string;
  status: AlertStatus;
  reasons: {
    kind: "allergy" | "interaction" | "contraindication" | "dose";
    label: string;
    detail: string;
    documented?: string;
  }[];
  recommendation: {
    grade: "A" | "B" | "C";
    text: string;
    sources: string[];
  };
  latencyMs: number;
}

/* ─── CodiCare (CID coding) ─────────────────────────────────────────── */

export type CodingSystem = "icd10cm" | "icd10pcs" | "icd11";
export type SuggestionType = "primary" | "secondary" | "procedure";
export type SuggestionStatus = "pending" | "accepted" | "rejected";
export type EpisodeStatus =
  | "in_progress"
  | "ready_to_review"
  | "coded"
  | "billed";

export interface EvidenceSpan {
  id: string;
  documentId: string;
  sectionId: string;
  text: string;
  startOffset: number;
  endOffset: number;
}

export interface DocumentSection {
  id: string;
  title: string;
  authoredAt: string;
  author: string;
  content: string;
  evidenceSpans: EvidenceSpan[];
}

export interface ClinicalDocument {
  id: string;
  episodeId: string;
  type: "admission" | "evolution" | "discharge" | "lab" | "imaging";
  title: string;
  authoredAt: string;
  sections: DocumentSection[];
}

export interface CodeSuggestion {
  id: string;
  episodeId: string;
  code: string;
  display: string;
  codingSystem: CodingSystem;
  suggestionType: SuggestionType;
  confidenceScore: number;
  rationale: string;
  evidenceSpans: EvidenceSpan[];
  missingSpecificity?: string[];
  status: SuggestionStatus;
}

export interface CodeSelection {
  id: string;
  episodeId: string;
  code: string;
  display: string;
  codingSystem: CodingSystem;
  role: SuggestionType;
  evidenceSpans: EvidenceSpan[];
  acceptedAt: string;
  acceptedBy?: string;
}

export interface ReviewIssue {
  id: string;
  episodeId: string;
  severity: "blocker" | "warning" | "info";
  title: string;
  detail: string;
  suggestion?: string;
}

export interface Episode {
  id: string;
  patient: Patient;
  serviceLine: string;
  admittedAt: string;
  dischargedAt?: string;
  status: EpisodeStatus;
  primaryDiagnosis?: string;
  documentIds: string[];
}

/* ─── MediCall (voice triage) ───────────────────────────────────────── */

export type ManchesterPriority =
  | "vermelho"
  | "laranja"
  | "amarelo"
  | "verde"
  | "azul";

export type CallStatus = "in_progress" | "scheduled" | "completed";

export interface TranscriptTurn {
  id: string;
  role: "agent" | "patient";
  text: string;
  startedAt: string;
  highlights?: { startOffset: number; endOffset: number; tag: string }[];
}

export interface MediCallEntry {
  id: string;
  patientName: string;
  patientPhone: string;
  startedAt: string;
  durationSec?: number;
  status: CallStatus;
  priority: ManchesterPriority;
  presentingComplaint: string;
  scheduledFor?: string;
  scheduledService?: string;
  transcript: TranscriptTurn[];
  extractedSymptoms: string[];
  vitalsCollected?: { label: string; value: string }[];
}
