import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { AlertList } from "@/components/alerts/alert-list";
import { mockAlerts } from "@/lib/mock/alerts";
import { Filter, Download } from "lucide-react";

export default function AlertsPage() {
  const counts = {
    total: mockAlerts.length,
    pending: mockAlerts.filter((a) => a.status === "pending").length,
    high: mockAlerts.filter((a) => a.severity === "high").length,
  };

  return (
    <>
      <PageHeader
        eyebrow="MediGuard · Segurança em tempo real"
        title="Alertas"
        italic="à cabeceira."
        description={`${counts.pending} pendentes · ${counts.high} de severidade alta · todas as decisões assinadas e auditáveis.`}
        actions={
          <>
            <Button variant="ghost" size="md">
              <Filter className="w-3.5 h-3.5" />
              Filtrar
            </Button>
            <Button variant="secondary" size="md">
              <Download className="w-3.5 h-3.5" />
              Exportar
            </Button>
          </>
        }
      />

      <AlertList alerts={mockAlerts} />
    </>
  );
}
