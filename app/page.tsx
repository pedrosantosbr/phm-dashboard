import Link from "next/link";
import {
  ArrowUpRight,
  ShieldAlert,
  FileCode2,
  PhoneCall,
  Activity,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/pill";
import { Stat } from "@/components/ui/stat";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { mockAlerts } from "@/lib/mock/alerts";
import { mockEpisodes } from "@/lib/mock/episodes";
import { mockCalls } from "@/lib/mock/calls";
import { formatRelative } from "@/lib/utils";

export default function HomePage() {
  const activeAlerts = mockAlerts.filter((a) => a.status === "pending").length;
  const pendingEpisodes = mockEpisodes.filter(
    (e) => e.status === "ready_to_review"
  ).length;
  const callsInQueue = mockCalls.filter(
    (c) => c.status === "in_progress"
  ).length;

  const recentActivity = [
    ...mockAlerts.slice(0, 2).map((a) => ({
      kind: "alert" as const,
      time: a.detectedAt,
      title: `${a.drugName} · ${a.patient.name}`,
      meta: a.severity === "high" ? "Severidade alta" : "Severidade média",
      href: `/alerts`,
    })),
    ...mockCalls.slice(0, 2).map((c) => ({
      kind: "call" as const,
      time: c.startedAt,
      title: `${c.patientName} · ${c.priority}`,
      meta: c.scheduledFor ? `Agendado · ${c.scheduledFor}` : "Em curso",
      href: `/calls`,
    })),
  ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

  return (
    <>
      <PageHeader
        eyebrow="Painel · resumo do turno"
        title="Bom dia,"
        italic="Pedro."
        description="Quatro coisas a precisar de atenção. Tudo o resto está calmo. A PHM Care está a operar dentro dos limites de latência e protocolo."
      />

      {/* Stat row */}
      <section className="px-8 lg:px-12 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-sm overflow-hidden">
          <div className="bg-bone-light">
            <Stat
              label="Alertas ativos"
              value={activeAlerts}
              delta={{ value: "↑ 2 vs ontem", tone: "up" }}
              description="Pré-administração com risco — a aguardar decisão clínica."
            />
          </div>
          <div className="bg-bone-light">
            <Stat
              label="Episódios para codificar"
              value={pendingEpisodes}
              delta={{ value: "↓ 4 vs ontem", tone: "down" }}
              description="Prontuários processados, à espera de validação humana."
            />
          </div>
          <div className="bg-bone-light">
            <Stat
              label="Chamadas em curso"
              value={callsInQueue}
              delta={{ value: "tempo médio 2:14" }}
              description="Triadas pelo MediCall · Manchester aplicado em direto."
            />
          </div>
          <div className="bg-bone-light">
            <Stat
              label="Latência mediana"
              value={
                <>
                  38<span className="text-clay text-[24px] align-top">ms</span>
                </>
              }
              description="Decisão à cabeceira · target SLA &lt; 50ms."
            />
          </div>
        </div>
      </section>

      {/* Three-up modules */}
      <section className="px-8 lg:px-12 pb-12">
        <SectionEyebrow
          index="I"
          label="Os três instrumentos"
          trailing="Operacionais · audit-ready"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <ModuleCard
            href="/alerts"
            badge="MediGuard"
            title="Segurança da medicação."
            italic="Verificada à cabeceira."
            stat={`${activeAlerts} alertas`}
            statSub="14 fontes verificadas"
            icon={ShieldAlert}
          />
          <ModuleCard
            href="/codes"
            badge="CodiCare"
            title="Codificação clínica."
            italic="Citada por padrão."
            stat={`${pendingEpisodes} episódios`}
            statSub="confiança média 0.91"
            icon={FileCode2}
          />
          <ModuleCard
            href="/calls"
            badge="MediCall"
            title="Triagem por voz."
            italic="Manchester em direto."
            stat={`${callsInQueue} chamadas`}
            statSub="latência conversa <300ms"
            icon={PhoneCall}
          />
        </div>
      </section>

      {/* Recent activity */}
      <section className="px-8 lg:px-12 pb-16">
        <SectionEyebrow
          index="II"
          label="Atividade recente"
          trailing="Últimas 4 horas · todos os instrumentos"
        />

        <Card className="mt-6">
          <ul className="divide-y divide-line">
            {recentActivity.map((row, i) => (
              <li key={i}>
                <Link
                  href={row.href}
                  className="flex items-center gap-6 px-5 py-4 hover:bg-bone-dark/30 transition-colors group"
                >
                  <span
                    className="num text-[11px] text-ink-mute w-16 shrink-0"
                    suppressHydrationWarning
                  >
                    {formatRelative(row.time)}
                  </span>
                  <span className="label w-24 shrink-0 text-clay-deep">
                    {row.kind === "alert" ? "MediGuard" : "MediCall"}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="text-[14px] text-ink truncate block">
                      {row.title}
                    </span>
                    <span className="label text-ink-mute mt-0.5 block">
                      {row.meta}
                    </span>
                  </span>
                  <Activity className="w-4 h-4 text-ink-mute group-hover:text-ink transition-colors shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </>
  );
}

function ModuleCard({
  href,
  badge,
  title,
  italic,
  stat,
  statSub,
  icon: Icon,
}: {
  href: string;
  badge: string;
  title: string;
  italic: string;
  stat: string;
  statSub: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Link
      href={href}
      className="group block bg-bone-light border border-line rounded-sm p-6 transition-all hover:border-line-strong hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-30px_rgba(20,24,31,0.25)]"
    >
      <div className="flex items-center justify-between">
        <Pill dot="clay">{badge}</Pill>
        <Icon className="w-4 h-4 text-ink-mute group-hover:text-clay transition-colors" />
      </div>

      <h3 className="display text-[26px] mt-6 leading-[1.05]">
        {title}
        <br />
        <span className="display-italic text-clay-deep">{italic}</span>
      </h3>

      <div className="mt-8 pt-5 border-t border-line flex items-end justify-between">
        <div>
          <div className="num display text-[28px] text-ink leading-none">
            {stat}
          </div>
          <div className="label text-ink-mute mt-2">{statSub}</div>
        </div>
        <ArrowUpRight className="w-4 h-4 text-ink-mute group-hover:text-clay group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>
    </Link>
  );
}
