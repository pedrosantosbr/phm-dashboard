import { cn } from "@/lib/utils";

interface SectionEyebrowProps {
  index?: string;
  label: string;
  trailing?: string;
  className?: string;
}

export function SectionEyebrow({
  index,
  label,
  trailing,
  className,
}: SectionEyebrowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-ink-mute label",
        className,
      )}
    >
      {index && (
        <span
          className="display text-[22px] leading-none italic text-clay"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
        >
          {index}
        </span>
      )}
      <span>{label}</span>
      <span className="flex-1 h-px bg-line" />
      {trailing && <span className="hidden md:inline">{trailing}</span>}
    </div>
  );
}
