import * as React from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  italic?: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  italic,
  description,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("border-b border-line", className)}>
      <div className="px-8 lg:px-12 py-10">
        <div className="flex items-start justify-between gap-8">
          <div className="flex-1 min-w-0">
            {eyebrow && (
              <div className="label text-ink-mute mb-4">{eyebrow}</div>
            )}
            <h1 className="display text-[clamp(36px,4.5vw,56px)] leading-[1.02]">
              {title}
              {italic && (
                <>
                  {" "}
                  <span className="display-italic text-clay-deep">{italic}</span>
                </>
              )}
            </h1>
            {description && (
              <p className="mt-4 text-[15px] leading-[1.6] text-ink-soft max-w-[60ch]">
                {description}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
      </div>
    </header>
  );
}
