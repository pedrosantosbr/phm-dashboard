import { PageHeader } from "@/components/ui/page-header";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { Stat } from "@/components/ui/stat";
import { PatientTable } from "@/components/patients/patient-table";
import { mockPatients } from "@/lib/mock/patients";

export default function PatientsPage() {
  const total = mockPatients.length;
  const withFlags = mockPatients.filter(
    (p) => (p.riskFlags?.length ?? 0) > 0,
  ).length;
  const polyfarm = mockPatients.filter((p) =>
    p.riskFlags?.includes("polifarmacia"),
  ).length;
  const sns = mockPatients.filter(
    (p) => (p.subsistema ?? "SNS") === "SNS",
  ).length;

  return (
    <>
      <PageHeader
        eyebrow="Utentes · Registo clínico"
        title="Utentes"
        italic="sob seguimento."
        description="Registo dos utentes inscritos. Por defeito, identificadores e contactos são apresentados pseudonimizados — o acesso ao PII completo é uma ação explícita, registada em auditoria nos termos do RGPD."
      />

      <section className="px-8 lg:px-12 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-sm overflow-hidden">
          <div className="bg-bone-light">
            <Stat
              label="Total inscritos"
              value={total}
              description="Utentes ativos no registo desta unidade."
            />
          </div>
          <div className="bg-bone-light">
            <Stat
              label="Com sinalizadores"
              value={withFlags}
              description="Pelo menos um sinalizador clínico ativo."
            />
          </div>
          <div className="bg-bone-light">
            <Stat
              label="Polifarmácia"
              value={polyfarm}
              description="≥ 5 fármacos crónicos · revisão recomendada."
            />
          </div>
          <div className="bg-bone-light">
            <Stat
              label="Cobertura SNS"
              value={`${Math.round((sns / total) * 100)}%`}
              description="Restantes em ADSE / SAMS / seguros privados."
            />
          </div>
        </div>
      </section>

      <section className="px-8 lg:px-12 pb-16">
        <SectionEyebrow
          index="I"
          label="Registo de utentes"
          trailing="RGPD · dados minimizados por defeito"
        />
        <div className="mt-6">
          <PatientTable patients={mockPatients} />
        </div>
      </section>
    </>
  );
}
