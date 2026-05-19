"use client";

import { AlertTriangle, Activity, Ban, Pill as PillIcon } from "lucide-react";
import type { MedAlert } from "@/lib/types";
import { Pill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { cn, formatRelative } from "@/lib/utils";

const REASON_ICON = {
  allergy: AlertTriangle,
  interaction: Activity,
  contraindication: Ban,
  dose: PillIcon,
};

const SEVERITY_LABEL: Record<MedAlert["severity"], string> = {
  high: "Alta",
  medium: "Média",
  low: "Baixa",
};

const SEVERITY_PCT: Record<MedAlert["severity"], number> = {
  high: 92,
  medium: 60,
  low: 32,
};

export function AlertDetail({ alert }: { alert: MedAlert }) {
  return (
    <div className="border border-line-strong bg-bone-light rounded-sm shadow-[0_30px_80px_-40px_rgba(20,24,31,0.35)] overflow-hidden">
      {/* header */}
      <div className="px-6 py-4 border-b border-line flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-clay animate-pulse-soft" />
          <span className="label">MediGuard · Pré-administração</span>
        </div>
        <span
          className="num text-[11px] text-ink-mute"
          suppressHydrationWarning
        >
          {formatRelative(alert.detectedAt)}
        </span>
      </div>

      <div className="p-6 space-y-5">
        {/* patient + drug */}
        <div>
          <div className="flex items-baseline justify-between">
            <div>
              <div className="label text-ink-mute mb-1">
                Doente · MRN {alert.patient.mrn}
              </div>
              <div className="display text-[24px]">
                {alert.patient.name}{" "}
                <span className="display-italic text-ink-mute text-[18px]">
                  {alert.patient.age}a
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="label text-ink-mute mb-1">Severidade</div>
              <div
                className={cn(
                  "num text-[22px] tracking-tight",
                  alert.severity === "high"
                    ? "text-clay-deep"
                    : alert.severity === "medium"
                      ? "text-amber-700"
                      : "text-sage",
                )}
              >
                {SEVERITY_LABEL[alert.severity]}
              </div>
            </div>
          </div>
        </div>

        {/* drug card */}
        <div className="rounded-sm bg-bone-dark/50 border border-line p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="label text-ink-mute">Prescrição</div>
              <div className="display text-[26px] mt-1">
                {alert.drugName}{" "}
                <span className="display-italic">
                  {alert.dose} {alert.route}
                </span>
              </div>
            </div>
            <PillIcon className="w-7 h-7 text-clay" />
          </div>
        </div>

        {/* severity bar */}
        <div>
          <div className="flex items-center justify-between label text-ink-mute mb-1.5">
            <span>Severidade clínica</span>
            <span className="text-clay-deep">
              {SEVERITY_LABEL[alert.severity]}
            </span>
          </div>
          <div className="h-1.5 bg-bone-dark/60 rounded-full overflow-hidden">
            <div
              className="h-full bg-clay transition-all"
              style={{ width: `${SEVERITY_PCT[alert.severity]}%` }}
            />
          </div>
        </div>

        {/* reasons */}
        <ul className="space-y-2.5">
          {alert.reasons.map((r, i) => {
            const Icon = REASON_ICON[r.kind];
            const isHigh = r.kind === "allergy" || r.kind === "contraindication";
            return (
              <li
                key={i}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-sm",
                  isHigh
                    ? "bg-clay-light/30 border-l-2 border-clay"
                    : "border border-line",
                )}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 shrink-0 mt-0.5",
                    isHigh ? "text-clay-deep" : "text-sage",
                  )}
                />
                <div className="text-[12.5px] leading-snug min-w-0 flex-1">
                  <div className="font-medium text-ink">{r.label}</div>
                  <div className="text-ink-soft mt-1">{r.detail}</div>
                  {r.documented && (
                    <div className="marginalia mt-1">{r.documented}</div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {/* recommendation */}
        <div className="border-l-2 border-clay pl-4">
          <div className="label text-clay-deep mb-1.5">
            Recomendação · evidência {alert.recommendation.grade}
          </div>
          <p className="text-[14px] leading-snug text-ink-soft">
            {alert.recommendation.text}
          </p>
          <div className="mt-3 marginalia">
            Fontes: {alert.recommendation.sources.join(" · ")}
          </div>
        </div>

        {/* actions */}
        <div className="flex items-center gap-2 pt-2">
          <Button variant="primary" size="sm" className="flex-1">
            Reter dose
          </Button>
          <Button variant="secondary" size="sm" className="flex-1">
            Justificar e administrar
          </Button>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-line">
          <Pill dot="sage">14 fontes verificadas</Pill>
          <span className="num text-[11px] text-ink-mute">
            latência {alert.latencyMs}ms
          </span>
        </div>
      </div>
    </div>
  );
}
