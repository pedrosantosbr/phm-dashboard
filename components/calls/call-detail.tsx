"use client";

import { Phone, Calendar, Mic, Stethoscope } from "lucide-react";
import type { MediCallEntry, TranscriptTurn } from "@/lib/types";
import { Pill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { cn, formatRelative, formatTime } from "@/lib/utils";

const PRIORITY_BAR: Record<MediCallEntry["priority"], number> = {
  vermelho: 1,
  laranja: 2,
  amarelo: 3,
  verde: 4,
  azul: 5,
};

const PRIORITY_LABEL: Record<MediCallEntry["priority"], string> = {
  vermelho: "Vermelho · Emergente",
  laranja: "Laranja · Muito urgente",
  amarelo: "Amarelo · Urgente",
  verde: "Verde · Pouco urgente",
  azul: "Azul · Não urgente",
};

const PRIORITY_TEXT: Record<MediCallEntry["priority"], string> = {
  vermelho: "text-clay-deep",
  laranja: "text-clay-deep",
  amarelo: "text-amber-700",
  verde: "text-sage",
  azul: "text-ink-soft",
};

const WAVE = [
  0.3, 0.7, 0.5, 0.9, 0.6, 0.4, 0.85, 0.5, 0.3, 0.7, 0.95, 0.6, 0.4, 0.7,
  0.5, 0.8, 0.4, 0.6, 0.9, 0.5, 0.3, 0.7, 0.5, 0.85, 0.4, 0.6, 0.7, 0.4,
];

export function CallDetail({ call }: { call: MediCallEntry }) {
  return (
    <div className="border border-line-strong bg-bone-light rounded-sm shadow-[0_30px_80px_-40px_rgba(20,24,31,0.35)] overflow-hidden">
      {/* header */}
      <header className="px-6 py-4 border-b border-line flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "w-2 h-2 rounded-full",
              call.status === "in_progress"
                ? "bg-clay animate-pulse-soft"
                : "bg-ink-mute",
            )}
          />
          <span className="label">
            MediCall ·{" "}
            {call.status === "in_progress"
              ? "em curso"
              : call.status === "scheduled"
                ? "agendada"
                : "concluída"}
          </span>
        </div>
        <span
          className="num text-[11px] text-ink-mute"
          suppressHydrationWarning
        >
          {formatRelative(call.startedAt)} · {Math.floor((call.durationSec ?? 0) / 60)}:
          {String((call.durationSec ?? 0) % 60).padStart(2, "0")}
        </span>
      </header>

      {/* patient + complaint */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <div className="label text-ink-mute mb-1">Doente</div>
            <div className="display text-[24px] truncate">
              {call.patientName}
            </div>
            <div className="num text-[12px] text-ink-mute mt-1 flex items-center gap-2">
              <Phone className="w-3 h-3" />
              {call.patientPhone}
            </div>
          </div>
          {call.scheduledFor && (
            <div className="text-right shrink-0">
              <div className="label text-ink-mute mb-1">Agendado</div>
              <div className="display text-[18px]">
                {call.scheduledFor.includes("·")
                  ? call.scheduledFor.split("·")[0].trim()
                  : call.scheduledFor}
              </div>
              {call.scheduledFor.includes("·") && (
                <div className="display-italic text-clay-deep text-[18px]">
                  {call.scheduledFor.split("·")[1].trim()}
                </div>
              )}
            </div>
          )}
        </div>

        <p className="mt-4 text-[14px] text-ink-soft border-l-2 border-clay pl-3">
          {call.presentingComplaint}
        </p>
      </div>

      {/* waveform */}
      {call.status === "in_progress" && (
        <div className="px-6 pb-4">
          <div className="flex items-end gap-1 h-10">
            {WAVE.map((h, i) => (
              <span
                key={i}
                className="flex-1 bg-ink rounded-full origin-center"
                style={{
                  height: `${h * 100}%`,
                  animation: `pulse-soft ${1 + (i % 3) * 0.2}s ease-in-out ${
                    i * 0.05
                  }s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* priority bar */}
      <div className="px-6 pb-5">
        <div className="flex items-center justify-between label text-ink-mute mb-2">
          <span>Prioridade · Manchester</span>
          <span className={PRIORITY_TEXT[call.priority]}>
            {PRIORITY_LABEL[call.priority]}
          </span>
        </div>
        <div className="flex gap-1 h-1.5">
          {(["vermelho", "laranja", "amarelo", "verde", "azul"] as const).map(
            (p) => {
              const active = PRIORITY_BAR[p] <= PRIORITY_BAR[call.priority];
              return (
                <div
                  key={p}
                  className={cn(
                    "flex-1 rounded-full transition-opacity",
                    p === "vermelho" && (active ? "bg-clay-deep" : "bg-clay-deep opacity-25"),
                    p === "laranja" && (active ? "bg-clay" : "bg-clay opacity-25"),
                    p === "amarelo" && (active ? "bg-amber-500" : "bg-amber-500 opacity-25"),
                    p === "verde" && (active ? "bg-sage" : "bg-sage opacity-25"),
                    p === "azul" && (active ? "bg-ink-soft" : "bg-ink-soft opacity-25"),
                  )}
                />
              );
            },
          )}
        </div>
      </div>

      {/* vitals collected */}
      {call.vitalsCollected && call.vitalsCollected.length > 0 && (
        <div className="px-6 pb-5">
          <div className="label text-ink-mute mb-2.5 flex items-center gap-2">
            <Stethoscope className="w-3 h-3" />— Recolhido pelo agente
          </div>
          <div className="grid grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden">
            {call.vitalsCollected.map((v) => (
              <div key={v.label} className="bg-bone-light p-3">
                <div className="label text-ink-mute mb-1">{v.label}</div>
                <div className="text-[14px] text-ink truncate">{v.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* extracted symptoms */}
      {call.extractedSymptoms.length > 0 && (
        <div className="px-6 pb-5">
          <div className="label text-ink-mute mb-2.5">— Sintomas extraídos</div>
          <div className="flex flex-wrap gap-2">
            {call.extractedSymptoms.map((s) => (
              <Pill key={s} dot="clay">
                {s}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {/* transcript */}
      <div className="px-6 pb-6">
        <div className="label text-ink-mute mb-3 flex items-center gap-2">
          <Mic className="w-3 h-3" />— Transcrito · PT-PT
        </div>
        <ol className="space-y-3">
          {call.transcript.map((t) => (
            <TranscriptBubble key={t.id} turn={t} />
          ))}
        </ol>
      </div>

      {/* footer actions */}
      <div className="border-t border-line px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-ink-mute" />
          <span className="text-[12.5px] text-ink-soft">
            {call.scheduledService ?? "Sem encaminhamento"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm">
            Reproduzir áudio
          </Button>
          <Button variant="primary" size="sm">
            Abrir ficha do doente
          </Button>
        </div>
      </div>
    </div>
  );
}

function TranscriptBubble({ turn }: { turn: TranscriptTurn }) {
  const isAgent = turn.role === "agent";

  /* Build the highlighted text */
  type Frag =
    | { kind: "text"; text: string; key: string }
    | { kind: "mark"; text: string; tag: string; key: string };

  const fragments: Frag[] = [];
  if (turn.highlights && turn.highlights.length > 0) {
    const sorted = [...turn.highlights].sort(
      (a, b) => a.startOffset - b.startOffset,
    );
    let cursor = 0;
    for (const h of sorted) {
      if (h.startOffset > cursor) {
        fragments.push({
          kind: "text",
          text: turn.text.slice(cursor, h.startOffset),
          key: `t-${cursor}`,
        });
      }
      fragments.push({
        kind: "mark",
        text: turn.text.slice(h.startOffset, h.endOffset),
        tag: h.tag,
        key: `m-${h.startOffset}`,
      });
      cursor = h.endOffset;
    }
    if (cursor < turn.text.length) {
      fragments.push({
        kind: "text",
        text: turn.text.slice(cursor),
        key: `t-${cursor}`,
      });
    }
  } else {
    fragments.push({ kind: "text", text: turn.text, key: "t-0" });
  }

  return (
    <li className="grid grid-cols-12 gap-3">
      <div className="col-span-2 label text-ink-mute pt-1 text-right">
        <span suppressHydrationWarning>{formatTime(turn.startedAt)}</span>
        <br />
        <span
          className={cn(
            "text-[10px]",
            isAgent ? "text-sage" : "text-clay-deep",
          )}
        >
          {isAgent ? "agente" : "doente"}
        </span>
      </div>
      <div className="col-span-10">
        <div
          className={cn(
            "rounded-sm px-3.5 py-2.5 text-[14px] leading-[1.55] border-l-2",
            isAgent
              ? "bg-bone-dark/30 border-sage text-ink-soft"
              : "bg-bone border-clay text-ink",
          )}
        >
          {fragments.map((f) =>
            f.kind === "text" ? (
              <span key={f.key}>{f.text}</span>
            ) : (
              <mark
                key={f.key}
                className="bg-clay-light/70 underline decoration-clay decoration-[1.5px] underline-offset-2 px-0.5 rounded-sm cursor-help"
                title={f.tag}
              >
                {f.text}
              </mark>
            ),
          )}
        </div>
      </div>
    </li>
  );
}
