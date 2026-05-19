import { Filter, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { CallList } from "@/components/calls/call-list";
import { mockCalls } from "@/lib/mock/calls";

export default function CallsPage() {
  const inProgress = mockCalls.filter((c) => c.status === "in_progress").length;
  const scheduled = mockCalls.filter((c) => c.status === "scheduled").length;

  return (
    <>
      <PageHeader
        eyebrow="MediCall · Triagem por voz"
        title="Chamadas"
        italic="& consultas agendadas."
        description={`${inProgress} em curso · ${scheduled} agendadas pelo agente · Manchester aplicado em direto, transcritos e prioridades auditáveis.`}
        actions={
          <>
            <Button variant="ghost" size="md">
              <Filter className="w-3.5 h-3.5" />
              Filtrar
            </Button>
            <Button variant="primary" size="md">
              <Phone className="w-3.5 h-3.5" />
              Iniciar chamada
            </Button>
          </>
        }
      />

      <CallList calls={mockCalls} />
    </>
  );
}
