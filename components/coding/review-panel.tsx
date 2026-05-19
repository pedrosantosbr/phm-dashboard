"use client";

import { AlertCircle, Info, ShieldAlert } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCoding } from "./coding-context";
import { cn } from "@/lib/utils";
import type { ReviewIssue } from "@/lib/types";

const SEVERITY: Record<
  ReviewIssue["severity"],
  { icon: React.ComponentType<{ className?: string }>; color: string; label: string }
> = {
  blocker: { icon: ShieldAlert, color: "text-clay-deep", label: "Bloqueador" },
  warning: { icon: AlertCircle, color: "text-clay", label: "Aviso" },
  info: { icon: Info, color: "text-sage", label: "Informação" },
};

export function ReviewPanel() {
  const { reviewIssues } = useCoding();

  if (reviewIssues.length === 0) {
    return (
      <div className="px-6 py-12 text-center">
        <div className="display text-[20px] mb-1">Tudo limpo.</div>
        <p className="text-[13px] text-ink-mute">
          Sem questões pendentes na revisão.
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <ul className="p-4 space-y-3">
        {reviewIssues.map((issue) => {
          const meta = SEVERITY[issue.severity];
          const Icon = meta.icon;
          return (
            <li
              key={issue.id}
              className="border border-line rounded-sm bg-bone-light p-4"
            >
              <div className="flex items-start gap-3">
                <Icon className={cn("w-4 h-4 shrink-0 mt-0.5", meta.color)} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-[14px] font-medium text-ink">
                      {issue.title}
                    </h4>
                    <span className={cn("label", meta.color)}>{meta.label}</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-snug text-ink-soft">
                    {issue.detail}
                  </p>
                  {issue.suggestion && (
                    <p className="mt-2.5 text-[12.5px] leading-snug text-ink-mute italic border-l-2 border-clay pl-3">
                      Sugestão: {issue.suggestion}
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </ScrollArea>
  );
}
