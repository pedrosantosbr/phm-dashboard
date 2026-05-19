"use client";

import { Check, Crosshair, X, FileSearch } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCoding } from "./coding-context";
import { cn } from "@/lib/utils";

export function SuggestionPanel() {
  const {
    suggestions,
    setHighlightedEvidence,
    acceptSuggestion,
    rejectSuggestion,
    highlightedEvidence,
  } = useCoding();

  const pending = suggestions.filter((s) => s.status === "pending");

  if (pending.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <FileSearch className="w-7 h-7 text-ink-mute mb-3" />
        <div className="display text-[20px] mb-1">Nada por sugerir.</div>
        <p className="text-[13px] text-ink-mute max-w-[36ch]">
          O CodiCare processou todos os excertos. Reveja os códigos selecionados
          ou submeta para validação.
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <ul className="space-y-3 p-4">
        {pending.map((s) => {
          const isLinked = s.evidenceSpans.some(
            (e) => e.id === highlightedEvidence?.id,
          );
          const conf = Math.round(s.confidenceScore * 100);

          return (
            <li
              key={s.id}
              className={cn(
                "border border-line rounded-sm bg-bone-light transition-colors",
                isLinked && "ring-1 ring-clay/40 border-line-strong",
              )}
            >
              <div className="px-4 py-3.5">
                {/* Code header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="num text-[14px] font-medium text-ink">
                        {s.code}
                      </span>
                      <span className="label text-ink-mute">
                        {s.codingSystem.toUpperCase()}
                      </span>
                      <span
                        className={cn("label", {
                          "text-clay-deep": s.suggestionType === "primary",
                          "text-sage": s.suggestionType === "secondary",
                          "text-ink": s.suggestionType === "procedure",
                        })}
                      >
                        {s.suggestionType === "primary"
                          ? "Principal"
                          : s.suggestionType === "secondary"
                            ? "Secundário"
                            : "Procedimento"}
                      </span>
                    </div>
                    <p className="text-[13px] leading-snug text-ink-soft mt-1.5">
                      {s.display}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="num display text-[22px] leading-none text-ink">
                      {conf}
                      <span className="text-[13px] text-ink-mute align-top">
                        %
                      </span>
                    </div>
                    <div className="label text-ink-mute mt-1">conf.</div>
                  </div>
                </div>

                {/* Rationale */}
                <p className="mt-3 text-[12.5px] leading-[1.55] text-ink-mute italic">
                  {s.rationale}
                </p>

                {/* Evidence preview */}
                {s.evidenceSpans[0] && (
                  <button
                    type="button"
                    onClick={() => setHighlightedEvidence(s.evidenceSpans[0])}
                    className="mt-3 w-full text-left text-[12px] text-ink-soft px-3 py-2 bg-bone-dark/40 hover:bg-bone-dark/70 border-l-2 border-clay rounded-sm transition-colors"
                  >
                    <span className="label text-ink-mute mr-2">excerto:</span>
                    &ldquo;{s.evidenceSpans[0].text}&rdquo;
                  </button>
                )}

                {/* Actions */}
                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => acceptSuggestion(s.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-8 rounded-full bg-ink text-bone-light text-[12px] hover:bg-clay-deep transition-colors"
                  >
                    <Check className="w-3 h-3" /> Aceitar
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      s.evidenceSpans[0] &&
                      setHighlightedEvidence(s.evidenceSpans[0])
                    }
                    className="h-8 w-8 rounded-full border border-line-strong text-ink-soft hover:text-clay-deep transition-colors flex items-center justify-center"
                    title="Localizar"
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => rejectSuggestion(s.id)}
                    className="h-8 w-8 rounded-full border border-line-strong text-ink-soft hover:text-clay-deep transition-colors flex items-center justify-center"
                    title="Rejeitar"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </ScrollArea>
  );
}
