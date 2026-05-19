"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type {
  CodeSelection,
  CodeSuggestion,
  ClinicalDocument,
  Episode,
  EvidenceSpan,
  ReviewIssue,
} from "@/lib/types";

interface CodingState {
  episode: Episode;
  documents: ClinicalDocument[];
  suggestions: CodeSuggestion[];
  selectedCodes: CodeSelection[];
  reviewIssues: ReviewIssue[];
  highlightedEvidence: EvidenceSpan | null;
}

type CodingAction =
  | { type: "ACCEPT"; suggestionId: string; acceptedBy?: string }
  | { type: "REJECT"; suggestionId: string }
  | { type: "REMOVE_SELECTED"; selectionId: string }
  | { type: "HIGHLIGHT"; evidence: EvidenceSpan | null };

function codingReducer(state: CodingState, action: CodingAction): CodingState {
  switch (action.type) {
    case "ACCEPT": {
      const sug = state.suggestions.find((s) => s.id === action.suggestionId);
      if (!sug) return state;
      const sel: CodeSelection = {
        id: `sel-${sug.id}`,
        episodeId: sug.episodeId,
        code: sug.code,
        display: sug.display,
        codingSystem: sug.codingSystem,
        role: sug.suggestionType,
        evidenceSpans: sug.evidenceSpans,
        acceptedAt: new Date().toISOString(),
        acceptedBy: action.acceptedBy ?? "Dr. P. Santos",
      };
      return {
        ...state,
        selectedCodes: [
          ...state.selectedCodes.filter((s) => s.code !== sel.code),
          sel,
        ],
        suggestions: state.suggestions.map((s) =>
          s.id === action.suggestionId ? { ...s, status: "accepted" } : s,
        ),
      };
    }
    case "REJECT":
      return {
        ...state,
        suggestions: state.suggestions.map((s) =>
          s.id === action.suggestionId ? { ...s, status: "rejected" } : s,
        ),
      };
    case "REMOVE_SELECTED":
      return {
        ...state,
        selectedCodes: state.selectedCodes.filter(
          (s) => s.id !== action.selectionId,
        ),
        suggestions: state.suggestions.map((s) => {
          const matched = state.selectedCodes.find(
            (sel) => sel.id === action.selectionId,
          );
          return matched && s.code === matched.code
            ? { ...s, status: "pending" }
            : s;
        }),
      };
    case "HIGHLIGHT":
      return { ...state, highlightedEvidence: action.evidence };
    default:
      return state;
  }
}

interface CodingContextValue extends CodingState {
  acceptSuggestion: (id: string) => void;
  rejectSuggestion: (id: string) => void;
  removeSelectedCode: (id: string) => void;
  setHighlightedEvidence: (evidence: EvidenceSpan | null) => void;
}

const CodingContext = createContext<CodingContextValue | null>(null);

interface CodingProviderProps extends CodingState {
  children: ReactNode;
}

export function CodingProvider({ children, ...initial }: CodingProviderProps) {
  const [state, dispatch] = useReducer(codingReducer, initial);

  const acceptSuggestion = useCallback(
    (id: string) => dispatch({ type: "ACCEPT", suggestionId: id }),
    [],
  );
  const rejectSuggestion = useCallback(
    (id: string) => dispatch({ type: "REJECT", suggestionId: id }),
    [],
  );
  const removeSelectedCode = useCallback(
    (id: string) => dispatch({ type: "REMOVE_SELECTED", selectionId: id }),
    [],
  );
  const setHighlightedEvidence = useCallback(
    (evidence: EvidenceSpan | null) =>
      dispatch({ type: "HIGHLIGHT", evidence }),
    [],
  );

  const value = useMemo<CodingContextValue>(
    () => ({
      ...state,
      acceptSuggestion,
      rejectSuggestion,
      removeSelectedCode,
      setHighlightedEvidence,
    }),
    [
      state,
      acceptSuggestion,
      rejectSuggestion,
      removeSelectedCode,
      setHighlightedEvidence,
    ],
  );

  return (
    <CodingContext.Provider value={value}>{children}</CodingContext.Provider>
  );
}

export function useCoding() {
  const ctx = useContext(CodingContext);
  if (!ctx) throw new Error("useCoding must be used within CodingProvider");
  return ctx;
}
