import type { HomePageContent } from "@/lib/homeContent";
import { HomeBookingCard } from "./HomeBookingCard";
import {
  EDITOR_LABEL_CLASS,
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "../EditorFields";

type UpdateHomeSection = <
  S extends keyof HomePageContent,
  K extends keyof HomePageContent[S]
>(
  section: S,
  key: K,
  value: HomePageContent[S][K]
) => void;

export function HomeSecondarySections({
  content,
  updateSection,
}: {
  content: HomePageContent;
  updateSection: UpdateHomeSection;
}) {
  return (
    <>
      {/* 6. Platinum Standard & 7. Philosophy */}
      <div className="grid gap-6 lg:grid-cols-2">
        <EditorCard title="6. The Platinum Standard">
          <EditorInput
            label="Badge"
            value={content.platinumStandard.badge}
            onChange={(v) => updateSection("platinumStandard", "badge", v)}
          />
          <div className="grid grid-cols-2 gap-3">
            <EditorInput
              label="Title Line 1"
              value={content.platinumStandard.titleLine1}
              onChange={(v) =>
                updateSection("platinumStandard", "titleLine1", v)
              }
            />
            <EditorInput
              label="Title Line 2"
              value={content.platinumStandard.titleLine2}
              onChange={(v) =>
                updateSection("platinumStandard", "titleLine2", v)
              }
            />
          </div>
          <EditorTextarea
            label="Subtitle"
            value={content.platinumStandard.subtitle}
            onChange={(v) => updateSection("platinumStandard", "subtitle", v)}
          />
        </EditorCard>

        <EditorCard title="7. Core Philosophy">
          <EditorInput
            label="Badge"
            value={content.philosophy.badge}
            onChange={(v) => updateSection("philosophy", "badge", v)}
          />
          <div className="grid grid-cols-2 gap-3">
            <EditorInput
              label="Title Start"
              value={content.philosophy.titleStart}
              onChange={(v) => updateSection("philosophy", "titleStart", v)}
            />
            <EditorInput
              label="Title Highlight"
              value={content.philosophy.titleHighlight}
              onChange={(v) => updateSection("philosophy", "titleHighlight", v)}
            />
          </div>
          <EditorTextarea
            label="Subtitle"
            value={content.philosophy.subtitle}
            onChange={(v) => updateSection("philosophy", "subtitle", v)}
          />
        </EditorCard>
      </div>

      {/* 8. Contact & 10. Newsletter */}
      <div className="grid gap-6 lg:grid-cols-2">
        <EditorCard title="8. Get In Touch">
          <EditorInput
            label="Eyebrow"
            value={content.contact.eyebrow}
            onChange={(v) => updateSection("contact", "eyebrow", v)}
          />
          <div className="grid grid-cols-2 gap-3">
            <EditorInput
              label="Title Start"
              value={content.contact.titleStart}
              onChange={(v) => updateSection("contact", "titleStart", v)}
            />
            <EditorInput
              label="Highlight"
              value={content.contact.titleHighlight}
              onChange={(v) => updateSection("contact", "titleHighlight", v)}
            />
          </div>
          <EditorTextarea
            label="Description"
            value={content.contact.description}
            onChange={(v) => updateSection("contact", "description", v)}
          />
        </EditorCard>

        <EditorCard title="10. Newsletter">
          <EditorInput
            label="Badge"
            value={content.newsletter.badge}
            onChange={(v) => updateSection("newsletter", "badge", v)}
          />
          <EditorInput
            label="Heading"
            value={content.newsletter.title}
            onChange={(v) => updateSection("newsletter", "title", v)}
          />
          <EditorTextarea
            label="Subtitle"
            value={content.newsletter.subtitle}
            onChange={(v) => updateSection("newsletter", "subtitle", v)}
          />
        </EditorCard>
      </div>

      {/* 9. Online Reservations, Hours & Concierge */}
      <HomeBookingCard
        booking={content.booking}
        onUpdate={(field, value) => updateSection("booking", field, value)}
      />
    </>
  );
}
