"use client";

import { useState } from "react";
import type { MediCallEntry } from "@/lib/types";
import { cn, formatRelative } from "@/lib/utils";
import { CallDetail } from "./call-detail";

const PRIORITY: Record<
  MediCallEntry["priority"],
  { label: string; bg: string; text: string }
> = {
  vermelho: { label: "Vermelho · Emergente", bg: "bg-clay-deep", text: "text-bone-light" },
  laranja: { label: "Laranja · Muito urgente", bg: "bg-clay", text: "text-bone-light" },
  amarelo: { label: "Amarelo · Urgente", bg: "bg-amber-500", text: "text-ink" },
  verde: { label: "Verde · Pouco urgente", bg: "bg-sage", text: "text-bone-light" },
  azul: { label: "Azul · Não urgente", bg: "bg-ink-soft", text: "text-bone-light" },
};

const STATUS: Record<
  MediCallEntry["status"],
  { label: string; tone: string }
> = {
  in_progress: { label: "Em curso", tone: "text-clay-deep" },
  scheduled: { label: "Agendada", tone: "text-sage" },
  completed: { label: "Concluída", tone: "text-ink-mute" },
};

export function CallList({ calls }: { calls: MediCallEntry[] }) {
  const [selectedId, setSelectedId] = useState<string>(calls[0]?.id ?? "");
  const selected = calls.find((c) => c.id === selectedId) ?? calls[0];

  return (
    <div className="grid grid-cols-12 gap-6 px-8 lg:px-12 py-8">
      <div className="col-span-12 lg:col-span-5">
        <div className="bg-bone-light border border-line rounded-sm">
          <div className="px-5 py-3 border-b border-line label text-ink-mute">
            Hoje · {calls.length} chamadas
          </div>
          <ul>
            {calls.map((c) => {
              const p = PRIORITY[c.priority];
              const isActive = c.id === selectedId;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={cn(
                      "w-full text-left px-5 py-4 border-b border-line transition-colors",
                      isActive
                        ? "bg-clay-light/20"
                        : "hover:bg-bone-dark/40",
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="text-[14px] text-ink truncate">
                        {c.patientName}
                      </div>
                      <span
                        className="num text-[11px] text-ink-mute shrink-0"
                        suppressHydrationWarning
                      >
                        {formatRelative(c.startedAt)}
                      </span>
                    </div>
                    <div className="text-[12.5px] text-ink-soft mt-1 line-clamp-1">
                      {c.presentingComplaint}
                    </div>
                    <div className="flex items-center gap-2 mt-2.5">
                      <span
                        className={cn(
                          "inline-block px-2 py-0.5 rounded-sm label text-[9px]",
                          p.bg,
                          p.text,
                        )}
                      >
                        {p.label}
                      </span>
                      <span
                        className={cn(
                          "label text-[9px]",
                          STATUS[c.status].tone,
                        )}
                      >
                        {STATUS[c.status].label}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-7">
        {selected && <CallDetail call={selected} />}
      </div>
    </div>
  );
}
