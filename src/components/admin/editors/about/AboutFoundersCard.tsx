import type { AboutPageContent } from "@/lib/aboutContent";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

interface AboutFoundersCardProps {
  founders: AboutPageContent["founders"];
  onUpdate: <K extends keyof AboutPageContent["founders"]>(
    field: K,
    value: AboutPageContent["founders"][K]
  ) => void;
}

export function AboutFoundersCard({
  founders,
  onUpdate,
}: AboutFoundersCardProps) {
  return (
    <EditorCard title="8. Meet Our Founders">
      <div className="grid gap-4 sm:grid-cols-3">
        <EditorInput
          label="Badge"
          value={founders.badge}
          onChange={(v) => onUpdate("badge", v)}
        />
        <EditorInput
          label="Heading"
          value={founders.title}
          onChange={(v) => onUpdate("title", v)}
        />
        <EditorInput
          label="Subtitle"
          value={founders.subtitle}
          onChange={(v) => onUpdate("subtitle", v)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 pt-2">
        {founders.members.map((member, idx) => (
          <div
            key={`${member.name}-${idx}`}
            className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-3"
          >
            <div className="grid grid-cols-2 gap-2">
              <EditorInput
                label="Name"
                value={member.name}
                onChange={(v) => {
                  const next = [...founders.members];
                  next[idx] = { ...member, name: v };
                  onUpdate("members", next);
                }}
              />
              <EditorInput
                label="Role"
                value={member.role}
                onChange={(v) => {
                  const next = [...founders.members];
                  next[idx] = { ...member, role: v };
                  onUpdate("members", next);
                }}
              />
            </div>
            <EditorTextarea
              rows={3}
              label="Bio"
              value={member.bio}
              onChange={(v) => {
                const next = [...founders.members];
                next[idx] = { ...member, bio: v };
                onUpdate("members", next);
              }}
            />
          </div>
        ))}
      </div>
    </EditorCard>
  );
}
