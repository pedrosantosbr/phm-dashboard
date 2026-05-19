import type {
  ClinicalDocument,
  CodeSelection,
  CodeSuggestion,
  Episode,
  ReviewIssue,
} from "@/lib/types";

/* ──────────────────────────────────────────────────────────────────────
   Episodes
   ────────────────────────────────────────────────────────────────────── */

export const mockEpisodes: Episode[] = [
  {
    id: "ep-001",
    patient: {
      mrn: "0–8814–73",
      name: "R. Almeida, Sra.",
      age: 67,
      sex: "F",
    },
    serviceLine: "Cardiologia",
    admittedAt: "2026-04-22T07:14:00",
    dischargedAt: "2026-04-26T11:40:00",
    status: "ready_to_review",
    primaryDiagnosis: "Enfarte agudo do miocárdio",
    documentIds: ["doc-001"],
  },
  {
    id: "ep-002",
    patient: {
      mrn: "0–9023–14",
      name: "M. Santos, Sr.",
      age: 78,
      sex: "M",
    },
    serviceLine: "Medicina Interna",
    admittedAt: "2026-04-23T16:22:00",
    dischargedAt: "2026-04-26T09:10:00",
    status: "ready_to_review",
    primaryDiagnosis: "Insuficiência cardíaca descompensada",
    documentIds: ["doc-002"],
  },
  {
    id: "ep-003",
    patient: {
      mrn: "0–7745–02",
      name: "C. Pereira, Sra.",
      age: 54,
      sex: "F",
    },
    serviceLine: "Cirurgia Geral",
    admittedAt: "2026-04-21T14:00:00",
    dischargedAt: "2026-04-25T10:30:00",
    status: "ready_to_review",
    primaryDiagnosis: "Colecistectomia laparoscópica",
    documentIds: ["doc-003"],
  },
  {
    id: "ep-004",
    patient: {
      mrn: "0–8492–61",
      name: "J. Ferreira, Sr.",
      age: 62,
      sex: "M",
    },
    serviceLine: "Pneumologia",
    admittedAt: "2026-04-24T22:45:00",
    status: "in_progress",
    documentIds: ["doc-004"],
  },
  {
    id: "ep-005",
    patient: {
      mrn: "0–9151–88",
      name: "A. Rodrigues, Sra.",
      age: 71,
      sex: "F",
    },
    serviceLine: "Cardiologia",
    admittedAt: "2026-04-19T05:30:00",
    dischargedAt: "2026-04-24T14:20:00",
    status: "coded",
    primaryDiagnosis: "Fibrilhação auricular paroxística",
    documentIds: ["doc-005"],
  },
];

/* ──────────────────────────────────────────────────────────────────────
   Documents (with character-offset evidence spans)
   ────────────────────────────────────────────────────────────────────── */

const DOC_001_EVOLUCAO = `Doente do sexo feminino, 67 anos, admitida no Serviço de Urgência por dor torácica retroesternal de início súbito durante a manhã, com irradiação para o membro superior esquerdo, associada a dispneia em esforço e diaforese. Refere ainda náuseas sem vómitos.

Antecedentes pessoais: hipertensão arterial mal controlada, dislipidemia, ex-fumadora (cessação há 3 anos, carga tabágica 30 UMA). Sem antecedentes familiares de doença coronária precoce.

Ao exame objetivo: TA 156/92 mmHg, FC 98 bpm, SpO2 94% em ar ambiente, T 36.8°C. Auscultação cardíaca rítmica, sem sopros audíveis. Auscultação pulmonar com crepitações bibasais ligeiras.

ECG de admissão: ritmo sinusal a 98 bpm, elevação de ST em DII, DIII e aVF de 2mm, sem progressão de R anterior. Sugestivo de enfarte agudo do miocárdio de parede inferior.

Marcadores de necrose miocárdica: troponina T ultra-sensível 1247 ng/L (VR < 14), CK-MB 89 ng/mL.

Iniciado protocolo SCA com aspirina 250mg PO, ticagrelor 180mg PO, enoxaparina 1mg/kg SC, morfina 4mg IV. Ativada hemodinâmica para coronariografia urgente.`;

const DOC_001_ALTA = `Sumário de alta · Cardiologia

Doente internada por enfarte agudo do miocárdio de parede inferior, submetida a angioplastia primária com colocação de stent farmacoativo na coronária direita média. Evolução intra-hospitalar favorável, sem complicações de novo. Função sistólica do ventrículo esquerdo preservada (FEVE 52%) na ecocardiografia de alta.

Plano de alta: dupla antiagregação plaquetária (aspirina 100mg + ticagrelor 90mg 2id) por 12 meses, atorvastatina 80mg, bisoprolol 2.5mg, perindopril 5mg. Reabilitação cardíaca programada.`;

export const mockDocuments: ClinicalDocument[] = [
  {
    id: "doc-001",
    episodeId: "ep-001",
    type: "evolution",
    title: "Internamento — Cardiologia",
    authoredAt: "2026-04-22T08:30:00",
    sections: [
      {
        id: "sec-001",
        title: "Nota de admissão",
        authoredAt: "2026-04-22T08:30:00",
        author: "Dr. R. Mendes",
        content: DOC_001_EVOLUCAO,
        evidenceSpans: [
          {
            id: "ev-001",
            documentId: "doc-001",
            sectionId: "sec-001",
            text: "dor torácica retroesternal",
            startOffset: DOC_001_EVOLUCAO.indexOf(
              "dor torácica retroesternal",
            ),
            endOffset:
              DOC_001_EVOLUCAO.indexOf("dor torácica retroesternal") +
              "dor torácica retroesternal".length,
          },
          {
            id: "ev-002",
            documentId: "doc-001",
            sectionId: "sec-001",
            text: "dispneia em esforço",
            startOffset: DOC_001_EVOLUCAO.indexOf("dispneia em esforço"),
            endOffset:
              DOC_001_EVOLUCAO.indexOf("dispneia em esforço") +
              "dispneia em esforço".length,
          },
          {
            id: "ev-003",
            documentId: "doc-001",
            sectionId: "sec-001",
            text: "elevação de ST em DII, DIII e aVF",
            startOffset: DOC_001_EVOLUCAO.indexOf(
              "elevação de ST em DII, DIII e aVF",
            ),
            endOffset:
              DOC_001_EVOLUCAO.indexOf(
                "elevação de ST em DII, DIII e aVF",
              ) + "elevação de ST em DII, DIII e aVF".length,
          },
          {
            id: "ev-004",
            documentId: "doc-001",
            sectionId: "sec-001",
            text: "enfarte agudo do miocárdio de parede inferior",
            startOffset: DOC_001_EVOLUCAO.indexOf(
              "enfarte agudo do miocárdio de parede inferior",
            ),
            endOffset:
              DOC_001_EVOLUCAO.indexOf(
                "enfarte agudo do miocárdio de parede inferior",
              ) + "enfarte agudo do miocárdio de parede inferior".length,
          },
          {
            id: "ev-005",
            documentId: "doc-001",
            sectionId: "sec-001",
            text: "troponina T ultra-sensível 1247 ng/L",
            startOffset: DOC_001_EVOLUCAO.indexOf(
              "troponina T ultra-sensível 1247 ng/L",
            ),
            endOffset:
              DOC_001_EVOLUCAO.indexOf(
                "troponina T ultra-sensível 1247 ng/L",
              ) + "troponina T ultra-sensível 1247 ng/L".length,
          },
          {
            id: "ev-006",
            documentId: "doc-001",
            sectionId: "sec-001",
            text: "hipertensão arterial mal controlada",
            startOffset: DOC_001_EVOLUCAO.indexOf(
              "hipertensão arterial mal controlada",
            ),
            endOffset:
              DOC_001_EVOLUCAO.indexOf(
                "hipertensão arterial mal controlada",
              ) + "hipertensão arterial mal controlada".length,
          },
          {
            id: "ev-007",
            documentId: "doc-001",
            sectionId: "sec-001",
            text: "dislipidemia",
            startOffset: DOC_001_EVOLUCAO.indexOf("dislipidemia"),
            endOffset:
              DOC_001_EVOLUCAO.indexOf("dislipidemia") +
              "dislipidemia".length,
          },
        ],
      },
      {
        id: "sec-002",
        title: "Sumário de alta",
        authoredAt: "2026-04-26T11:30:00",
        author: "Dr. R. Mendes",
        content: DOC_001_ALTA,
        evidenceSpans: [
          {
            id: "ev-008",
            documentId: "doc-001",
            sectionId: "sec-002",
            text: "angioplastia primária com colocação de stent farmacoativo na coronária direita média",
            startOffset: DOC_001_ALTA.indexOf(
              "angioplastia primária com colocação de stent farmacoativo na coronária direita média",
            ),
            endOffset:
              DOC_001_ALTA.indexOf(
                "angioplastia primária com colocação de stent farmacoativo na coronária direita média",
              ) +
              "angioplastia primária com colocação de stent farmacoativo na coronária direita média"
                .length,
          },
          {
            id: "ev-009",
            documentId: "doc-001",
            sectionId: "sec-002",
            text: "FEVE 52%",
            startOffset: DOC_001_ALTA.indexOf("FEVE 52%"),
            endOffset:
              DOC_001_ALTA.indexOf("FEVE 52%") + "FEVE 52%".length,
          },
        ],
      },
    ],
  },
];

/* ──────────────────────────────────────────────────────────────────────
   Code suggestions (linked to evidence spans by id)
   ────────────────────────────────────────────────────────────────────── */

const ev = (id: string) =>
  mockDocuments
    .flatMap((d) => d.sections.flatMap((s) => s.evidenceSpans))
    .find((e) => e.id === id)!;

export const mockSuggestions: CodeSuggestion[] = [
  {
    id: "sug-001",
    episodeId: "ep-001",
    code: "I21.19",
    display:
      "Enfarte agudo do miocárdio com elevação de ST envolvendo outra parede inferior",
    codingSystem: "icd10cm",
    suggestionType: "primary",
    confidenceScore: 0.96,
    rationale:
      "Diagnóstico principal documentado com elevação de ST em DII/DIII/aVF e troponina elevada. Procedimento de revascularização documentado.",
    evidenceSpans: [ev("ev-004"), ev("ev-003"), ev("ev-005")],
    status: "pending",
  },
  {
    id: "sug-002",
    episodeId: "ep-001",
    code: "R07.4",
    display: "Dor torácica não especificada",
    codingSystem: "icd10cm",
    suggestionType: "secondary",
    confidenceScore: 0.78,
    rationale:
      "Sintoma de apresentação documentado. Pode ser omitido se já capturado pelo diagnóstico principal.",
    evidenceSpans: [ev("ev-001")],
    status: "pending",
  },
  {
    id: "sug-003",
    episodeId: "ep-001",
    code: "R06.0",
    display: "Dispneia",
    codingSystem: "icd10cm",
    suggestionType: "secondary",
    confidenceScore: 0.82,
    rationale: "Sintoma associado documentado à admissão.",
    evidenceSpans: [ev("ev-002")],
    status: "pending",
  },
  {
    id: "sug-004",
    episodeId: "ep-001",
    code: "I10",
    display: "Hipertensão arterial essencial (primária)",
    codingSystem: "icd10cm",
    suggestionType: "secondary",
    confidenceScore: 0.91,
    rationale:
      "Antecedente pessoal documentado, descrito como mal controlada — fator contributivo relevante.",
    evidenceSpans: [ev("ev-006")],
    status: "pending",
  },
  {
    id: "sug-005",
    episodeId: "ep-001",
    code: "E78.5",
    display: "Hiperlipidemia, não especificada",
    codingSystem: "icd10cm",
    suggestionType: "secondary",
    confidenceScore: 0.86,
    rationale:
      "Antecedente documentado e relevante para o quadro coronário agudo.",
    evidenceSpans: [ev("ev-007")],
    status: "pending",
  },
  {
    id: "sug-006",
    episodeId: "ep-001",
    code: "0270346",
    display:
      "Dilatação da artéria coronária direita com dispositivo intraluminal medicado, abordagem percutânea",
    codingSystem: "icd10pcs",
    suggestionType: "procedure",
    confidenceScore: 0.94,
    rationale:
      "Procedimento de revascularização explicitamente documentado no sumário de alta.",
    evidenceSpans: [ev("ev-008")],
    status: "pending",
  },
];

/* ──────────────────────────────────────────────────────────────────────
   Pre-accepted codes (so the Selected tab is not empty)
   ────────────────────────────────────────────────────────────────────── */

export const mockSelectedCodes: CodeSelection[] = [
  {
    id: "sel-001",
    episodeId: "ep-001",
    code: "I21.19",
    display:
      "Enfarte agudo do miocárdio com elevação de ST envolvendo outra parede inferior",
    codingSystem: "icd10cm",
    role: "primary",
    evidenceSpans: [ev("ev-004"), ev("ev-003")],
    acceptedAt: "2026-04-26T15:22:00",
    acceptedBy: "Dr. R. Mendes",
  },
];

/* ──────────────────────────────────────────────────────────────────────
   Review issues
   ────────────────────────────────────────────────────────────────────── */

export const mockReviewIssues: ReviewIssue[] = [
  {
    id: "iss-001",
    episodeId: "ep-001",
    severity: "warning",
    title: "Especificidade do enfarte",
    detail:
      "I21.19 é genérico. Documentação suporta classificação mais específica para parede inferior com elevação de ST.",
    suggestion: "Considerar I21.11 (parede inferior) com modificadores apropriados.",
  },
  {
    id: "iss-002",
    episodeId: "ep-001",
    severity: "info",
    title: "Status tabágico",
    detail: "Documentado ex-fumadora há 3 anos — código Z87.891 aplicável.",
    suggestion: "Adicionar Z87.891 (História pessoal de uso de tabaco).",
  },
];
