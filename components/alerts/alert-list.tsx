"use client";

import { useState } from "react";
import type { MedAlert } from "@/lib/types";
import { cn, formatRelative } from "@/lib/utils";
import { Pill } from "@/components/ui/pill";
import { AlertDetail } from "./alert-detail";

const SEVERITY_DOT: Record<MedAlert["severity"], string> = {
  high: "bg-clay",
  medium: "bg-amber-500",
  low: "bg-sage",
};

const STATUS_LABEL: Record<MedAlert["status"], string> = {
  pending: "Pendente",
  acknowledged: "Aceite",
  deferred: "Diferido",
  overridden: "Justificado",
};

interface AlertListProps {
  alerts: MedAlert[];
}

export function AlertList({ alerts }: AlertListProps) {
  const [selectedId, setSelectedId] = useState<string>(alerts[0]?.id ?? "");
  const selected = alerts.find((a) => a.id === selectedId) ?? alerts[0];

  return (
    <div className="grid grid-cols-12 gap-6 px-8 lg:px-12 py-8">
      {/* List */}
      <div className="col-span-12 lg:col-span-7 bg-bone-light border border-line rounded-sm">
        <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-line label text-ink-mute">
          <div className="col-span-4">Doente</div>
          <div className="col-span-3">Medicamento</div>
          <div className="col-span-2">Severidade</div>
          <div className="col-span-2">Detectado</div>
          <div className="col-span-1 text-right">Estado</div>
        </div>

        <ul>
          {alerts.map((a) => {
            const isActive = a.id === selectedId;
            return (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(a.id)}
                  className={cn(
                    "w-full grid grid-cols-12 gap-4 items-center px-5 py-4 text-left border-b border-line transition-colors",
                    isActive
                      ? "bg-clay-light/20"
                      : "hover:bg-bone-dark/40",
                  )}
                >
                  <div className="col-span-4 min-w-0">
                    <div className="text-[14px] text-ink truncate">
                      {a.patient.name}
                    </div>
                    <div className="label text-ink-mute mt-0.5">
                      {a.patient.bed} · MRN {a.patient.mrn}
                    </div>
                  </div>
                  <div className="col-span-3 min-w-0">
                    <div className="text-[14px] text-ink truncate">
                      {a.drugName}
                    </div>
                    <div className="num text-[11px] text-ink-mute mt-0.5">
                      {a.dose} · {a.route}
                    </div>
                  </div>
                  <div className="col-span-2 flex items-center gap-2">
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        SEVERITY_DOT[a.severity],
                      )}
                    />
                    <span className="label text-ink-soft">
                      {a.severity === "high"
                        ? "Alta"
                        : a.severity === "medium"
                          ? "Média"
                          : "Baixa"}
                    </span>
                  </div>
                  <div
                    className="col-span-2 num text-[12px] text-ink-mute"
                    suppressHydrationWarning
                  >
                    {formatRelative(a.detectedAt)}
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <Pill
                      dot={
                        a.status === "pending"
                          ? "clay"
                          : a.status === "acknowledged"
                            ? "sage"
                            : "ink"
                      }
                      className="text-[9px]"
                    >
                      {STATUS_LABEL[a.status]}
                    </Pill>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Detail panel */}
      <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-20 self-start">
        {selected && <AlertDetail alert={selected} />}
      </div>
    </div>
  );
}
