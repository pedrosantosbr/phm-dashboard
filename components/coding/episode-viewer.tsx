"use client";

import { Calendar, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Pill } from "@/components/ui/pill";
import { useCoding } from "./coding-context";
import { DocumentSectionView } from "./document-section";

export function EpisodeViewer() {
  const { episode, documents } = useCoding();

  return (
    <div className="flex flex-col h-full min-h-0 bg-bone-light border border-line rounded-sm overflow-hidden">
      {/* Episode header */}
      <header className="px-6 py-5 border-b border-line">
        <div className="flex items-start justify-between gap-6">
          <div>
            <div className="label text-ink-mute mb-2">
              Episódio · {episode.id}
            </div>
            <div className="display text-[24px] leading-tight">
              {episode.patient.name}{" "}
              <span className="display-italic text-clay-deep">
                {episode.patient.age}a
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 label text-ink-mute">
              <span className="flex items-center gap-1.5">
                <User className="w-3 h-3" /> MRN {episode.patient.mrn}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3 h-3" />
                {new Date(episode.admittedAt).toLocaleDateString("pt-PT", {
                  day: "2-digit",
                  month: "short",
                })}
                {episode.dischargedAt && (
                  <>
                    {" — "}
                    {new Date(episode.dischargedAt).toLocaleDateString(
                      "pt-PT",
                      { day: "2-digit", month: "short" },
                    )}
                  </>
                )}
              </span>
              <span>{episode.serviceLine}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Pill dot="sage">{episode.status.replace("_", " ")}</Pill>
            <Pill dot="clay">{documents.length} documento(s)</Pill>
          </div>
        </div>
      </header>

      {/* Document list */}
      <ScrollArea className="flex-1 min-h-0">
        <div className="space-y-px py-2">
          {documents.flatMap((doc) =>
            doc.sections.map((section) => (
              <DocumentSectionView key={section.id} section={section} />
            )),
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
