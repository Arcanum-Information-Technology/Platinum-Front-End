import type { AboutPageContent } from "@/lib/aboutContent";
import { EditorCard, EditorInput, EditorTextarea } from "../EditorFields";

type UpdateAboutSection = <
  S extends keyof AboutPageContent,
  K extends keyof AboutPageContent[S]
>(
  section: S,
  key: K,
  value: AboutPageContent[S][K]
) => void;

export function AboutBottomSections({
  content,
  updateSection,
}: {
  content: AboutPageContent;
  updateSection: UpdateAboutSection;
}) {
  return (
    <>
      {/* 6. Timeline Milestones */}
      <EditorCard title="6. Historical Trajectory (Milestones)">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Eyebrow"
            value={content.timeline.eyebrow}
            onChange={(v) => updateSection("timeline", "eyebrow", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.timeline.titleStart}
            onChange={(v) => updateSection("timeline", "titleStart", v)}
          />
          <EditorInput
            label="Title Highlight"
            value={content.timeline.titleHighlight}
            onChange={(v) => updateSection("timeline", "titleHighlight", v)}
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Subtitle"
            value={content.timeline.subtitle}
            onChange={(v) => updateSection("timeline", "subtitle", v)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 pt-2">
          {content.timeline.milestones.map((m, idx) => (
            <div
              key={`${m.year}-${idx}`}
              className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-3"
            >
              <div className="grid grid-cols-3 gap-2">
                <EditorInput
                  label="Year"
                  value={m.year}
                  onChange={(v) => {
                    const next = [...content.timeline.milestones];
                    next[idx] = { ...m, year: v };
                    updateSection("timeline", "milestones", next);
                  }}
                />
                <EditorInput
                  className="col-span-2"
                  label="Title"
                  value={m.title}
                  onChange={(v) => {
                    const next = [...content.timeline.milestones];
                    next[idx] = { ...m, title: v };
                    updateSection("timeline", "milestones", next);
                  }}
                />
              </div>
              <EditorTextarea
                rows={3}
                label="Description"
                value={m.description}
                onChange={(v) => {
                  const next = [...content.timeline.milestones];
                  next[idx] = { ...m, description: v };
                  updateSection("timeline", "milestones", next);
                }}
              />
            </div>
          ))}
        </div>
      </EditorCard>

      {/* 7. Vision, Mission & Philosophy */}
      <EditorCard title="7. Vision, Mission & Philosophy">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Badge"
            value={content.visionMission.badge}
            onChange={(v) => updateSection("visionMission", "badge", v)}
          />
          <EditorInput
            label="Title Start"
            value={content.visionMission.titleStart}
            onChange={(v) => updateSection("visionMission", "titleStart", v)}
          />
          <EditorInput
            label="Title Highlight"
            value={content.visionMission.titleHighlight}
            onChange={(v) =>
              updateSection("visionMission", "titleHighlight", v)
            }
          />
          <EditorTextarea
            className="sm:col-span-3"
            label="Subtitle"
            value={content.visionMission.subtitle}
            onChange={(v) => updateSection("visionMission", "subtitle", v)}
          />
          <EditorInput
            label="Vision Title"
            value={content.visionMission.visionTitle}
            onChange={(v) => updateSection("visionMission", "visionTitle", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            rows={3}
            label="Vision Description"
            value={content.visionMission.visionDescription}
            onChange={(v) =>
              updateSection("visionMission", "visionDescription", v)
            }
          />
          <EditorInput
            label="Mission Title"
            value={content.visionMission.missionTitle}
            onChange={(v) => updateSection("visionMission", "missionTitle", v)}
          />
          <EditorTextarea
            className="sm:col-span-2"
            rows={3}
            label="Mission Description"
            value={content.visionMission.missionDescription}
            onChange={(v) =>
              updateSection("visionMission", "missionDescription", v)
            }
          />
        </div>
      </EditorCard>

      {/* 8. Meet Our Founders */}
      <EditorCard title="8. Meet Our Founders">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput
            label="Badge"
            value={content.founders.badge}
            onChange={(v) => updateSection("founders", "badge", v)}
          />
          <EditorInput
            label="Heading"
            value={content.founders.title}
            onChange={(v) => updateSection("founders", "title", v)}
          />
          <EditorInput
            label="Subtitle"
            value={content.founders.subtitle}
            onChange={(v) => updateSection("founders", "subtitle", v)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 pt-2">
          {content.founders.members.map((member, idx) => (
            <div
              key={`${member.name}-${idx}`}
              className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-3"
            >
              <div className="grid grid-cols-2 gap-2">
                <EditorInput
                  label="Name"
                  value={member.name}
                  onChange={(v) => {
                    const next = [...content.founders.members];
                    next[idx] = { ...member, name: v };
                    updateSection("founders", "members", next);
                  }}
                />
                <EditorInput
                  label="Role"
                  value={member.role}
                  onChange={(v) => {
                    const next = [...content.founders.members];
                    next[idx] = { ...member, role: v };
                    updateSection("founders", "members", next);
                  }}
                />
              </div>
              <EditorTextarea
                rows={3}
                label="Bio"
                value={member.bio}
                onChange={(v) => {
                  const next = [...content.founders.members];
                  next[idx] = { ...member, bio: v };
                  updateSection("founders", "members", next);
                }}
              />
            </div>
          ))}
        </div>
      </EditorCard>
    </>
  );
}
