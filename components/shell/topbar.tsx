"use client";

import { Bell, Search, Command } from "lucide-react";
import { usePathname } from "next/navigation";

const TITLES: Record<string, { eyebrow: string; title: string }> = {
  "/": { eyebrow: "Vol. I · Edição 01", title: "Início" },
  "/alerts": {
    eyebrow: "MediGuard · Segurança em tempo real",
    title: "Alertas",
  },
  "/codes": { eyebrow: "CodiCare · Codificação", title: "Codificação" },
  "/calls": { eyebrow: "MediCall · Triagem por voz", title: "Chamadas" },
};

export function Topbar() {
  const pathname = usePathname();
  const matched = Object.keys(TITLES)
    .filter((k) => (k === "/" ? pathname === "/" : pathname.startsWith(k)))
    .sort((a, b) => b.length - a.length)[0];
  const meta = matched ? TITLES[matched] : null;

  return (
    <div className="border-b border-line bg-bone-light/40 backdrop-blur-sm sticky top-0 z-30">
      <div className="flex items-center justify-between gap-6 px-8 lg:px-12 h-14">
        <div className="min-w-0 flex items-center gap-3 label text-ink-mute">
          {meta && (
            <>
              <span className="truncate">{meta.eyebrow}</span>
              <span className="text-line">/</span>
              <span className="text-ink truncate">{meta.title}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden md:flex items-center gap-2 h-9 pl-3 pr-2 rounded-md border border-line text-ink-mute hover:text-ink hover:border-line-strong transition-colors text-[13px]"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Procurar doente, código…</span>
            <span className="ml-3 flex items-center gap-1 label text-[10px] text-ink-mute border border-line px-1.5 py-0.5 rounded-sm">
              <Command className="w-2.5 h-2.5" />K
            </span>
          </button>

          <button
            type="button"
            className="relative h-9 w-9 rounded-md hover:bg-bone-dark/40 flex items-center justify-center transition-colors text-ink-soft"
            aria-label="Notificações"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-clay" />
          </button>
        </div>
      </div>
    </div>
  );
}
