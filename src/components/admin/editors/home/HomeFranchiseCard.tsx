import type { HomePageContent } from "@/lib/homeContent";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

interface HomeFranchiseCardProps {
  franchise: HomePageContent["franchise"];
  onUpdate: <K extends keyof HomePageContent["franchise"]>(
    field: K,
    value: HomePageContent["franchise"][K]
  ) => void;
}

export function HomeFranchiseCard({
  franchise,
  onUpdate,
}: HomeFranchiseCardProps) {
  return (
    <EditorCard title="5. Franchise Section">
      <div className="grid gap-4 sm:grid-cols-2">
        <EditorInput
          label="Badge"
          value={franchise.badge}
          onChange={(v) => onUpdate("badge", v)}
        />
        <EditorInput
          label="Sub-Eyebrow"
          value={franchise.subEyebrow}
          onChange={(v) => onUpdate("subEyebrow", v)}
        />
        <EditorInput
          label="Title Start"
          value={franchise.titleStart}
          onChange={(v) => onUpdate("titleStart", v)}
        />
        <EditorInput
          label="Title Highlight (Gold)"
          value={franchise.titleHighlight}
          onChange={(v) => onUpdate("titleHighlight", v)}
        />
        <EditorTextarea
          className="sm:col-span-2"
          label="Description"
          value={franchise.description}
          onChange={(v) => onUpdate("description", v)}
        />
      </div>
    </EditorCard>
  );
}
