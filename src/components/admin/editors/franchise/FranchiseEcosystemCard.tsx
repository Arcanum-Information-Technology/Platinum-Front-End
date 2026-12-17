import type { FranchisePageContent } from "@/lib/subpageContent";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

interface FranchiseEcosystemCardProps {
  ecosystem: FranchisePageContent["ecosystem"];
  onUpdate: <K extends keyof FranchisePageContent["ecosystem"]>(
    field: K,
    value: FranchisePageContent["ecosystem"][K]
  ) => void;
}

export function FranchiseEcosystemCard({
  ecosystem,
  onUpdate,
}: FranchiseEcosystemCardProps) {
  return (
    <EditorCard title="3. Partnership Ecosystem & Pillars">
      <div className="grid gap-4 sm:grid-cols-2">
        <EditorInput
          label="Badge"
          value={ecosystem.badge}
          onChange={(v) => onUpdate("badge", v)}
        />
        <EditorInput
          label="Eyebrow"
          value={ecosystem.eyebrow}
          onChange={(v) => onUpdate("eyebrow", v)}
        />
        <EditorInput
          label="Title Start"
          value={ecosystem.titleStart}
          onChange={(v) => onUpdate("titleStart", v)}
        />
        <EditorInput
          label="Title Highlight (Gold)"
          value={ecosystem.titleHighlight}
          onChange={(v) => onUpdate("titleHighlight", v)}
        />
        <EditorTextarea
          className="sm:col-span-2"
          label="Description"
          value={ecosystem.description}
          onChange={(v) => onUpdate("description", v)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 pt-2">
        {ecosystem.pillars.map((pillar, idx) => (
          <div
            key={`pillar-${idx}`}
            className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-3"
          >
            <EditorInput
              label={`Pillar ${idx + 1} Title`}
              value={pillar.title}
              onChange={(v) => {
                const next = [...ecosystem.pillars];
                next[idx] = { ...pillar, title: v };
                onUpdate("pillars", next);
              }}
            />
            <EditorTextarea
              rows={3}
              label="Description"
              value={pillar.description}
              onChange={(v) => {
                const next = [...ecosystem.pillars];
                next[idx] = { ...pillar, description: v };
                onUpdate("pillars", next);
              }}
            />
          </div>
        ))}
      </div>
    </EditorCard>
  );
}
