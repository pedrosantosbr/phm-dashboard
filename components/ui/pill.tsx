import * as React from "react";
import { cn } from "@/lib/utils";

interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  dot?: "clay" | "sage" | "ink" | "none";
}

export function Pill({ className, dot = "clay", children, ...props }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full",
        "border border-line-strong bg-bone-light/60",
        "font-mono text-[10px] tracking-[0.12em] uppercase text-ink-soft whitespace-nowrap",
        className,
      )}
      {...props}
    >
      {dot !== "none" && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full", {
            "bg-clay": dot === "clay",
            "bg-sage": dot === "sage",
            "bg-ink": dot === "ink",
          })}
        />
      )}
      {children}
    </span>
  );
}
