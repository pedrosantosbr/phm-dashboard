"use client";

import type { CodeSelection } from "@/lib/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCoding } from "./coding-context";
import { CodeCard } from "./code-card";

const ROLE_ORDER: CodeSelection["role"][] = [
  "primary",
  "secondary",
  "procedure",
];

const ROLE_LABEL: Record<CodeSelection["role"], string> = {
  primary: "Diagnóstico principal",
  secondary: "Diagnósticos secundários",
  procedure: "Procedimentos",
};

const ROLE_DOT: Record<CodeSelection["role"], string> = {
  primary: "bg-clay",
  secondary: "bg-sage",
  procedure: "bg-ink",
};

export function SelectedCodesPanel() {
  const { selectedCodes } = useCoding();

  if (selectedCodes.length === 0) {
    return (
      <div className="px-6 py-12 text-center">
        <div className="display text-[20px] mb-2">Sem códigos aceites.</div>
        <p className="text-[13px] text-ink-mute max-w-[36ch] mx-auto">
          Aceite sugestões no separador <em>Sugestões</em> e elas aparecem aqui.
        </p>
      </div>
    );
  }

  const grouped = ROLE_ORDER.map((role) => ({
    role,
    items: selectedCodes.filter((c) => c.role === role),
  })).filter((g) => g.items.length > 0);

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-6">
        {grouped.map((group) => (
          <section key={group.role}>
            <div className="flex items-center gap-2 px-1 mb-2.5">
              <span
                className={`w-1.5 h-1.5 rounded-full ${ROLE_DOT[group.role]}`}
              />
              <span className="label text-ink-soft">
                {ROLE_LABEL[group.role]}
              </span>
              <span className="num text-[10px] text-ink-mute">
                {group.items.length}
              </span>
            </div>
            <ul className="space-y-2.5">
              {group.items.map((c) => (
                <li key={c.id}>
                  <CodeCard code={c} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </ScrollArea>
  );
}
