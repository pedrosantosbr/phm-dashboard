import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm font-mono text-[10px] uppercase tracking-[0.12em] whitespace-nowrap",
  {
    variants: {
      tone: {
        default: "bg-bone-dark/60 text-ink-soft",
        outline: "border border-line-strong text-ink-soft",
        clay: "bg-clay-light/60 text-clay-deep",
        sage: "bg-sage/20 text-sage",
        ink: "bg-ink text-bone-light",
        warning: "bg-amber-100 text-amber-900",
      },
    },
    defaultVariants: { tone: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone }), className)} {...props} />
  );
}

export { badgeVariants };
