"use client";

import { Crosshair, X } from "lucide-react";
import type { CodeSelection } from "@/lib/types";
import { useCoding } from "./coding-context";
import { cn } from "@/lib/utils";

const ROLE_BORDER: Record<CodeSelection["role"], string> = {
  primary: "border-l-clay",
  secondary: "border-l-sage",
  procedure: "border-l-ink",
};

const ROLE_LABEL: Record<CodeSelection["role"], string> = {
  primary: "Principal",
  secondary: "Secundário",
  procedure: "Procedimento",
};

export function CodeCard({ code }: { code: CodeSelection }) {
  const { setHighlightedEvidence, removeSelectedCode, highlightedEvidence } =
    useCoding();

  const isLinked = code.evidenceSpans.some(
    (s) => s.id === highlightedEvidence?.id,
  );

  return (
    <div
      className={cn(
        "border border-line border-l-2 rounded-sm bg-bone-light transition-colors",
        ROLE_BORDER[code.role],
        isLinked && "ring-1 ring-clay/50",
      )}
    >
      <div className="px-4 py-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="num text-[14px] font-medium text-ink">
              {code.code}
            </span>
            <span className="label text-ink-mute">
              {code.codingSystem.toUpperCase()}
            </span>
          </div>
          <span className="label text-clay">{ROLE_LABEL[code.role]}</span>
        </div>

        <p className="text-[13px] leading-snug text-ink-soft mt-2">
          {code.display}
        </p>

        <div className="mt-3 pt-3 border-t border-line flex items-center justify-between">
          <span className="label text-ink-mute">
            {code.evidenceSpans.length} excerto(s) · {code.acceptedBy}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                code.evidenceSpans[0] &&
                setHighlightedEvidence(code.evidenceSpans[0])
              }
              className="h-7 w-7 rounded-sm hover:bg-bone-dark/60 text-ink-mute hover:text-clay-deep transition-colors flex items-center justify-center"
              title="Localizar evidência"
            >
              <Crosshair className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => removeSelectedCode(code.id)}
              className="h-7 w-7 rounded-sm hover:bg-bone-dark/60 text-ink-mute hover:text-clay-deep transition-colors flex items-center justify-center"
              title="Remover código"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
