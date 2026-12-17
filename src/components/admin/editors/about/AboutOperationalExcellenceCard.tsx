import type { AboutPageContent } from "@/lib/aboutContent";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

interface AboutOperationalExcellenceCardProps {
  data: AboutPageContent["operationalExcellence"];
  onUpdate: <K extends keyof AboutPageContent["operationalExcellence"]>(
    field: K,
    value: AboutPageContent["operationalExcellence"][K]
  ) => void;
}

export function AboutOperationalExcellenceCard({
  data,
  onUpdate,
}: AboutOperationalExcellenceCardProps) {
  return (
    <EditorCard title="5. Operational Excellence">
      <EditorInput
        label="Eyebrow"
        value={data.eyebrow}
        onChange={(v) => onUpdate("eyebrow", v)}
      />
      <div className="grid grid-cols-2 gap-3">
        <EditorInput
          label="Title Line 1"
          value={data.titleLine1}
          onChange={(v) => onUpdate("titleLine1", v)}
        />
        <EditorInput
          label="Title Line 2 (Gold)"
          value={data.titleLine2}
          onChange={(v) => onUpdate("titleLine2", v)}
        />
      </div>
      <EditorTextarea
        label="Description"
        value={data.description}
        onChange={(v) => onUpdate("description", v)}
      />
    </EditorCard>
  );
}
