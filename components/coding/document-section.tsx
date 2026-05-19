"use client";

import { useEffect, useRef } from "react";
import type { DocumentSection } from "@/lib/types";
import { useCoding } from "./coding-context";
import { cn } from "@/lib/utils";

interface DocumentSectionProps {
  section: DocumentSection;
}

export function DocumentSectionView({ section }: DocumentSectionProps) {
  const { highlightedEvidence, setHighlightedEvidence } = useCoding();
  const refs = useRef<Record<string, HTMLElement | null>>({});

  /* When a span becomes the highlighted one (e.g. user clicked a sidebar code),
     scroll it into view smoothly. */
  useEffect(() => {
    if (!highlightedEvidence) return;
    const el = refs.current[highlightedEvidence.id];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlightedEvidence]);

  /* Build text fragments by walking sorted spans against the raw content. */
  const sortedSpans = [...section.evidenceSpans].sort(
    (a, b) => a.startOffset - b.startOffset,
  );

  type Frag =
    | { kind: "text"; text: string; key: string }
    | {
        kind: "mark";
        text: string;
        key: string;
        spanId: string;
      };
  const fragments: Frag[] = [];
  let cursor = 0;
  for (const span of sortedSpans) {
    if (span.startOffset > cursor) {
      fragments.push({
        kind: "text",
        text: section.content.slice(cursor, span.startOffset),
        key: `t-${cursor}`,
      });
    }
    fragments.push({
      kind: "mark",
      text: section.content.slice(span.startOffset, span.endOffset),
      spanId: span.id,
      key: `m-${span.id}`,
    });
    cursor = span.endOffset;
  }
  if (cursor < section.content.length) {
    fragments.push({
      kind: "text",
      text: section.content.slice(cursor),
      key: `t-${cursor}`,
    });
  }

  const isSectionActive = highlightedEvidence?.sectionId === section.id;

  return (
    <article
      className={cn(
        "border-l-2 transition-colors",
        isSectionActive
          ? "border-clay bg-clay-light/15"
          : "border-line",
      )}
    >
      <header className="px-6 pt-5 pb-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="display text-[20px]">{section.title}</h3>
          <span className="label text-ink-mute shrink-0">
            {section.author} · {new Date(section.authoredAt).toLocaleString(
              "pt-PT",
              { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" },
            )}
          </span>
        </div>
      </header>
      <div className="px-6 pb-6 text-[15px] leading-[1.7] text-ink-soft whitespace-pre-wrap">
        {fragments.map((f) =>
          f.kind === "text" ? (
            <span key={f.key}>{f.text}</span>
          ) : (
            <mark
              key={f.key}
              ref={(el) => {
                refs.current[f.spanId] = el;
              }}
              onClick={() => {
                const span = section.evidenceSpans.find(
                  (s) => s.id === f.spanId,
                );
                if (span) setHighlightedEvidence(span);
              }}
              className={cn(
                "rounded-sm px-0.5 py-px cursor-pointer transition-colors",
                "decoration-clay decoration-[1.5px] underline-offset-2",
                highlightedEvidence?.id === f.spanId
                  ? "bg-clay-light underline ring-1 ring-clay text-ink"
                  : "bg-clay-light/40 hover:bg-clay-light/70",
              )}
            >
              {f.text}
            </mark>
          ),
        )}
      </div>
    </article>
  );
}
