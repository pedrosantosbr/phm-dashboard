import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/pill";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { mockEpisodes } from "@/lib/mock/episodes";

const STATUS_LABEL: Record<string, string> = {
  in_progress: "Em curso",
  ready_to_review: "A rever",
  coded: "Codificado",
  billed: "Faturado",
};

const STATUS_TONE: Record<string, "clay" | "sage" | "ink"> = {
  in_progress: "clay",
  ready_to_review: "clay",
  coded: "sage",
  billed: "ink",
};

export default function CodesPage() {
  const groups = [
    {
      title: "A rever",
      italic: "agora",
      filter: (s: string) => s === "ready_to_review",
    },
    {
      title: "Em processamento",
      italic: "",
      filter: (s: string) => s === "in_progress",
    },
    {
      title: "Concluídos",
      italic: "",
      filter: (s: string) => s === "coded" || s === "billed",
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="CodiCare · Codificação clínica"
        title="Episódios"
        italic="prontos a codificar."
        description="Cada episódio foi processado pelo CodiCare. Os excertos relevantes estão sublinhados, os códigos sugeridos com a sua confiança. A última palavra é sua."
      />

      <div className="px-8 lg:px-12 py-10 space-y-12">
        {groups.map((group, gi) => {
          const items = mockEpisodes.filter((e) => group.filter(e.status));
          if (items.length === 0) return null;
          return (
            <section key={group.title}>
              <SectionEyebrow
                index={String(gi + 1).padStart(2, "0")}
                label={`${group.title} ${group.italic}`}
                trailing={`${items.length} episódio(s)`}
              />

              <Card className="mt-6">
                <ul className="divide-y divide-line">
                  {items.map((ep) => (
                    <li key={ep.id}>
                      <Link
                        href={`/codes/${ep.id}`}
                        className="grid grid-cols-12 gap-6 items-center px-5 py-4 hover:bg-bone-dark/30 transition-colors group"
                      >
                        <div className="col-span-12 md:col-span-4">
                          <div className="text-[15px] text-ink truncate">
                            {ep.patient.name}{" "}
                            <span className="num text-ink-mute text-[13px]">
                              · {ep.patient.age}a
                            </span>
                          </div>
                          <div className="label text-ink-mute mt-1">
                            MRN {ep.patient.mrn} · {ep.id}
                          </div>
                        </div>

                        <div className="col-span-6 md:col-span-3">
                          <div className="text-[13px] text-ink-soft">
                            {ep.serviceLine}
                          </div>
                          <div className="label text-ink-mute mt-1">
                            {new Date(ep.admittedAt).toLocaleDateString(
                              "pt-PT",
                              { day: "2-digit", month: "short" },
                            )}
                            {ep.dischargedAt &&
                              ` — ${new Date(ep.dischargedAt).toLocaleDateString("pt-PT", { day: "2-digit", month: "short" })}`}
                          </div>
                        </div>

                        <div className="col-span-6 md:col-span-3 text-[13px] text-ink-soft truncate">
                          {ep.primaryDiagnosis ?? (
                            <span className="text-ink-mute italic">
                              ainda sem diagnóstico principal
                            </span>
                          )}
                        </div>

                        <div className="col-span-12 md:col-span-2 flex items-center justify-end gap-3">
                          <Pill dot={STATUS_TONE[ep.status]}>
                            {STATUS_LABEL[ep.status]}
                          </Pill>
                          <ArrowUpRight className="w-4 h-4 text-ink-mute group-hover:text-clay group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          );
        })}
      </div>
    </>
  );
}
