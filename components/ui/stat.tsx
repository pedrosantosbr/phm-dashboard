import * as React from "react";
import { cn } from "@/lib/utils";

interface StatProps {
  label: string;
  value: React.ReactNode;
  delta?: { value: string; tone?: "up" | "down" | "neutral" };
  description?: string;
  className?: string;
}

export function Stat({
  label,
  value,
  delta,
  description,
  className,
}: StatProps) {
  return (
    <div className={cn("p-6", className)}>
      <div className="label text-ink-mute mb-3">{label}</div>
      <div className="flex items-baseline gap-3">
        <div className="num display text-[clamp(40px,5vw,56px)] leading-none text-ink">
          {value}
        </div>
        {delta && (
          <span
            className={cn("num text-[12px]", {
              "text-clay-deep": delta.tone === "up",
              "text-sage": delta.tone === "down",
              "text-ink-mute": !delta.tone || delta.tone === "neutral",
            })}
          >
            {delta.value}
          </span>
        )}
      </div>
      {description && (
        <p className="mt-3 text-[12.5px] leading-[1.55] text-ink-mute max-w-[36ch]">
          {description}
        </p>
      )}
    </div>
  );
}
