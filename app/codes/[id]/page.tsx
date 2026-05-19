import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { CodingProvider } from "@/components/coding/coding-context";
import { EpisodeViewer } from "@/components/coding/episode-viewer";
import { SuggestionPanel } from "@/components/coding/suggestion-panel";
import { SelectedCodesPanel } from "@/components/coding/selected-codes-panel";
import { ReviewPanel } from "@/components/coding/review-panel";
import {
  mockEpisodes,
  mockDocuments,
  mockSuggestions,
  mockSelectedCodes,
  mockReviewIssues,
} from "@/lib/mock/episodes";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EpisodeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const episode = mockEpisodes.find((e) => e.id === id);
  if (!episode) notFound();

  const documents = mockDocuments.filter((d) => d.episodeId === id);
  const suggestions = mockSuggestions.filter((s) => s.episodeId === id);
  const selectedCodes = mockSelectedCodes.filter((s) => s.episodeId === id);
  const reviewIssues = mockReviewIssues.filter((r) => r.episodeId === id);

  return (
    <CodingProvider
      episode={episode}
      documents={documents}
      suggestions={suggestions}
      selectedCodes={selectedCodes}
      reviewIssues={reviewIssues}
      highlightedEvidence={null}
    >
      <div className="flex flex-col h-[calc(100vh-3.5rem)] min-h-0">
        {/* Sub-header with back link + actions */}
        <div className="border-b border-line bg-bone-light/40">
          <div className="flex items-center justify-between gap-6 px-8 lg:px-12 h-14">
            <div className="flex items-center gap-4 min-w-0">
              <Link
                href="/codes"
                className="flex items-center gap-2 label text-ink-mute hover:text-ink transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                Voltar à lista
              </Link>
              <span className="text-line">/</span>
              <span className="text-[13px] text-ink truncate">
                {episode.patient.name}
                <span className="text-ink-mute">
                  {" "}
                  · {episode.id} · {episode.serviceLine}
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Pill dot="sage">{suggestions.filter((s) => s.status === "pending").length} sugestões</Pill>
              <Pill dot="clay">{selectedCodes.length} aceites</Pill>
              <Button size="sm" variant="primary" className="ml-2">
                Submeter codificação
                <Send className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Split panel */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-px bg-line">
          {/* LEFT — clinical document */}
          <div className="col-span-12 lg:col-span-8 bg-bone min-h-0 flex flex-col p-6">
            <EpisodeViewer />
          </div>

          {/* RIGHT — coding sidebar */}
          <aside className="col-span-12 lg:col-span-4 bg-bone-light/60 min-h-0 flex flex-col">
            <Tabs defaultValue="suggestions" className="flex flex-col h-full">
              <div className="px-5 pt-5 pb-0">
                <div className="label text-ink-mute mb-3">— Painel de codificação</div>
                <TabsList>
                  <TabsTrigger value="suggestions">Sugestões</TabsTrigger>
                  <TabsTrigger value="selected">Aceites</TabsTrigger>
                  <TabsTrigger value="review">Revisão</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="suggestions" className="flex-1 min-h-0 mt-0">
                <SuggestionPanel />
              </TabsContent>
              <TabsContent value="selected" className="flex-1 min-h-0 mt-0">
                <SelectedCodesPanel />
              </TabsContent>
              <TabsContent value="review" className="flex-1 min-h-0 mt-0">
                <ReviewPanel />
              </TabsContent>
            </Tabs>
          </aside>
        </div>
      </div>
    </CodingProvider>
  );
}
