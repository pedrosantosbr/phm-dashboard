import type { MedAlert } from "@/lib/types";

const NOW = new Date("2026-04-27T08:42:00").getTime();

function ago(min: number): string {
  return new Date(NOW - min * 60 * 1000).toISOString();
}

export const mockAlerts: MedAlert[] = [
  {
    id: "alert-001",
    patient: {
      mrn: "0–8814–73",
      name: "R. Almeida, Sra.",
      age: 67,
      sex: "F",
      bed: "ICU 4-B",
    },
    drugName: "Cefepime",
    dose: "2g",
    route: "IV",
    severity: "high",
    detectedAt: ago(2),
    status: "pending",
    reasons: [
      {
        kind: "allergy",
        label: "Alergia · cefalosporinas",
        detail:
          "Anafilaxia documentada em 2019 após cefuroxima IV. Reação grau IV.",
        documented: "Alergologia · 14.03.2019",
      },
      {
        kind: "interaction",
        label: "Interação · varfarina",
        detail:
          "Risco de elevação do INR. Doente sob varfarina 5mg/dia, INR atual 2.4.",
      },
    ],
    recommendation: {
      grade: "A",
      text: "Reter dose. Considerar aztreonam como alternativa em doente com hipersensibilidade documentada a β-lactâmicos.",
      sources: ["IDSA 2024", "Protocolo local v3.2", "Histórico clínico"],
    },
    latencyMs: 38,
  },
  {
    id: "alert-002",
    patient: {
      mrn: "0–9023–14",
      name: "M. Santos, Sr.",
      age: 78,
      sex: "M",
      bed: "Med 7-A",
    },
    drugName: "Tramadol",
    dose: "100mg",
    route: "PO",
    severity: "medium",
    detectedAt: ago(8),
    status: "pending",
    reasons: [
      {
        kind: "interaction",
        label: "Interação · sertralina",
        detail:
          "Risco de síndrome serotoninérgica. Doente em sertralina 100mg há 4 semanas.",
      },
      {
        kind: "dose",
        label: "Dose · idade > 75",
        detail: "Considerar ajuste para 50mg em idoso > 75 anos.",
      },
    ],
    recommendation: {
      grade: "B",
      text: "Considerar paracetamol 1g + codeína 30mg como alternativa, ou tramadol 50mg PO se necessário.",
      sources: ["Beers Criteria 2023", "Formulário hospitalar"],
    },
    latencyMs: 41,
  },
  {
    id: "alert-003",
    patient: {
      mrn: "0–7745–02",
      name: "C. Pereira, Sra.",
      age: 54,
      sex: "F",
      bed: "Cir 2-C",
    },
    drugName: "Enoxaparina",
    dose: "60mg",
    route: "SC",
    severity: "high",
    detectedAt: ago(14),
    status: "pending",
    reasons: [
      {
        kind: "contraindication",
        label: "Contra-indicação · TFG 22 mL/min",
        detail:
          "Insuficiência renal grave (TFG estimada 22 mL/min). Dose deve ser ajustada.",
      },
    ],
    recommendation: {
      grade: "A",
      text: "Reduzir para 30mg SC em dia sim/dia não, ou substituir por HNF em perfusão com monitorização de aPTT.",
      sources: ["KDIGO 2024", "Bula do produto"],
    },
    latencyMs: 35,
  },
  {
    id: "alert-004",
    patient: {
      mrn: "0–8492–61",
      name: "J. Ferreira, Sr.",
      age: 62,
      sex: "M",
      bed: "Med 5-B",
    },
    drugName: "Metformina",
    dose: "1000mg",
    route: "PO",
    severity: "low",
    detectedAt: ago(22),
    status: "acknowledged",
    reasons: [
      {
        kind: "contraindication",
        label: "Contra-indicação · contraste em 24h",
        detail: "Angio-TC programada para 28.04. Suspender 24h antes.",
      },
    ],
    recommendation: {
      grade: "B",
      text: "Suspender 24h antes do exame com contraste e reiniciar 48h depois mediante função renal.",
      sources: ["ACR 2024", "Protocolo local"],
    },
    latencyMs: 42,
  },
  {
    id: "alert-005",
    patient: {
      mrn: "0–9151–88",
      name: "A. Rodrigues, Sra.",
      age: 71,
      sex: "F",
      bed: "ICU 4-A",
    },
    drugName: "Vancomicina",
    dose: "1g",
    route: "IV",
    severity: "medium",
    detectedAt: ago(35),
    status: "deferred",
    reasons: [
      {
        kind: "dose",
        label: "Dose · monitorização farmacocinética",
        detail:
          "Recomendada determinação de nível plasmático antes de 4ª dose para ajuste.",
      },
    ],
    recommendation: {
      grade: "B",
      text: "Manter dose atual; agendar nível plasmático pré-4ª dose.",
      sources: ["Protocolo local v2.1"],
    },
    latencyMs: 39,
  },
  {
    id: "alert-006",
    patient: {
      mrn: "0–8866–05",
      name: "L. Carvalho, Sr.",
      age: 84,
      sex: "M",
      bed: "Med 7-D",
    },
    drugName: "Diazepam",
    dose: "10mg",
    route: "PO",
    severity: "high",
    detectedAt: ago(48),
    status: "pending",
    reasons: [
      {
        kind: "contraindication",
        label: "Beers Criteria · risco de queda",
        detail:
          "Benzodiazepina de ação prolongada em idoso > 80 anos. Queda recente registada.",
      },
    ],
    recommendation: {
      grade: "A",
      text: "Considerar alternativa não-farmacológica para insónia. Se estritamente necessário, lorazepam 0.5mg.",
      sources: ["Beers Criteria 2023", "STOPP/START v3"],
    },
    latencyMs: 36,
  },
];
