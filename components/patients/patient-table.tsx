"use client";

import { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  Search,
  ShieldCheck,
  Siren,
  Pill as PillIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/pill";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn, formatRelative } from "@/lib/utils";
import {
  formatPhone,
  formatPostalCode,
  formatUtente,
  maskPhone,
  maskPostalCode,
  maskUtente,
} from "@/lib/pii";
import type { Patient, PatientRiskFlag } from "@/lib/types";

const FLAG_LABEL: Record<PatientRiskFlag, string> = {
  polifarmacia: "Polifarmácia",
  "idoso-fragil": "Idoso frágil",
  "alto-risco": "Alto risco",
  frequentador: "Frequentador",
  "alergia-grave": "Alergia grave",
  gravida: "Grávida",
};

const FLAG_TONE: Record<PatientRiskFlag, "clay" | "sage" | "ink"> = {
  polifarmacia: "ink",
  "idoso-fragil": "clay",
  "alto-risco": "clay",
  frequentador: "ink",
  "alergia-grave": "clay",
  gravida: "sage",
};

interface PatientTableProps {
  patients: Patient[];
}

export function PatientTable({ patients }: PatientTableProps) {
  const [reveal, setReveal] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter((p) =>
      [p.name, p.fullName, p.mrn, p.utenteSns, p.district, p.subsistema]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(q)),
    );
  }, [patients, query]);

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-mute pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Procurar por nome, MRN, utente, distrito…"
              className={cn(
                "h-10 w-full md:w-[360px] pl-10 pr-3 rounded-full",
                "bg-bone-light border border-line text-[14px] text-ink",
                "placeholder:text-ink-mute focus:outline-none focus:border-line-strong",
              )}
            />
          </div>
          <span className="label text-ink-mute hidden md:inline">
            {filtered.length}/{patients.length} utentes
          </span>
        </div>

        <RevealToggle reveal={reveal} onToggle={() => setReveal((v) => !v)} />
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="label text-ink-mute border-b border-line">
                <Th>Utente</Th>
                <Th>Nº Utente · SNS</Th>
                <Th>Idade · Sexo</Th>
                <Th>Distrito</Th>
                <Th>Contacto</Th>
                <Th>Subsistema</Th>
                <Th>Médico de família</Th>
                <Th>Última visita</Th>
                <Th>Sinalizadores</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((p) => (
                <PatientRow key={p.mrn} patient={p} reveal={reveal} />
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="px-5 py-12 text-center text-[13px] text-ink-mute"
                  >
                    Sem resultados para “{query}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-3 font-normal whitespace-nowrap">{children}</th>;
}

function Td({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <td className={cn("px-5 py-4 text-[13px] text-ink-soft align-top", className)}>
      {children}
    </td>
  );
}

function PatientRow({ patient, reveal }: { patient: Patient; reveal: boolean }) {
  const displayName = reveal && patient.fullName ? patient.fullName : patient.name;

  return (
    <tr className="hover:bg-bone-dark/30 transition-colors">
      <Td>
        <div className="text-[14px] text-ink truncate">{displayName}</div>
        <div className="label text-ink-mute mt-1">MRN {patient.mrn}</div>
      </Td>

      <Td>
        <span className="num text-[13px] text-ink-soft">
          {patient.utenteSns
            ? reveal
              ? formatUtente(patient.utenteSns)
              : maskUtente(patient.utenteSns)
            : "—"}
        </span>
      </Td>

      <Td>
        <span className="num text-ink">{patient.age}a</span>
        <span className="text-ink-mute"> · {patient.sex}</span>
        {patient.bed && (
          <div className="label text-ink-mute mt-1">{patient.bed}</div>
        )}
      </Td>

      <Td>
        <div>{patient.district ?? "—"}</div>
        {patient.postalCode && (
          <div className="num label text-ink-mute mt-1">
            {reveal
              ? formatPostalCode(patient.postalCode)
              : maskPostalCode(patient.postalCode)}
          </div>
        )}
      </Td>

      <Td>
        <span className="num text-[13px]">
          {patient.phone
            ? reveal
              ? formatPhone(patient.phone)
              : maskPhone(patient.phone)
            : "—"}
        </span>
      </Td>

      <Td>{patient.subsistema ?? "SNS"}</Td>

      <Td>
        <div className="truncate max-w-[200px]">
          {patient.familyDoctor ?? "—"}
        </div>
        {patient.healthCenter && (
          <div className="label text-ink-mute mt-1 truncate max-w-[200px]">
            {patient.healthCenter}
          </div>
        )}
      </Td>

      <Td>
        <span
          className="num text-[12px] text-ink-mute"
          suppressHydrationWarning
        >
          {patient.lastEncounterAt
            ? formatRelative(patient.lastEncounterAt)
            : "—"}
        </span>
      </Td>

      <Td>
        <FlagCluster patient={patient} />
      </Td>
    </tr>
  );
}

function FlagCluster({ patient }: { patient: Patient }) {
  const flags = patient.riskFlags ?? [];
  const hasAllergy = (patient.allergies?.length ?? 0) > 0;
  const polyMeds = (patient.chronicConditions?.length ?? 0) >= 3;

  if (flags.length === 0 && !hasAllergy && !polyMeds) {
    return <span className="text-ink-mute text-[12px]">—</span>;
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {hasAllergy && (
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-clay/10 text-clay-deep">
              <Siren className="w-3 h-3" />
            </span>
          </TooltipTrigger>
          <TooltipContent>
            Alergias · {patient.allergies!.join(", ")}
          </TooltipContent>
        </Tooltip>
      )}
      {polyMeds && (
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-bone-dark/60 text-ink-soft">
              <PillIcon className="w-3 h-3" />
            </span>
          </TooltipTrigger>
          <TooltipContent>
            {patient.chronicConditions!.length} condições crónicas
          </TooltipContent>
        </Tooltip>
      )}
      {flags.map((f) => (
        <Pill key={f} dot={FLAG_TONE[f]} className="text-[9px] py-1 px-2">
          {FLAG_LABEL[f]}
        </Pill>
      ))}
    </div>
  );
}

function RevealToggle({
  reveal,
  onToggle,
}: {
  reveal: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={cn(
              "inline-flex items-center gap-2 px-3 py-1.5 rounded-full",
              "border font-mono text-[10px] tracking-[0.12em] uppercase whitespace-nowrap",
              reveal
                ? "bg-clay/10 border-clay/40 text-clay-deep"
                : "bg-bone-light border-line-strong text-ink-soft",
            )}
          >
            <ShieldCheck className="w-3 h-3" />
            {reveal ? "RGPD · PII visível" : "RGPD · pseudonimizado"}
          </span>
        </TooltipTrigger>
        <TooltipContent>
          {reveal
            ? "Acesso a PII registado em auditoria · Art.º 30.º RGPD"
            : "Vista por defeito · minimização de dados"}
        </TooltipContent>
      </Tooltip>

      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "inline-flex items-center gap-2 h-9 px-4 rounded-full text-[13px] transition-colors",
          reveal
            ? "bg-ink text-bone-light hover:bg-clay-deep"
            : "bg-bone-light border border-line-strong text-ink hover:bg-bone-dark/60",
        )}
      >
        {reveal ? (
          <>
            <EyeOff className="w-4 h-4" /> Ocultar PII
          </>
        ) : (
          <>
            <Eye className="w-4 h-4" /> Mostrar PII completo
          </>
        )}
      </button>
    </div>
  );
}
