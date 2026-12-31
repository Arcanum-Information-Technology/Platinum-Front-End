"use client";

import type { CateringFullContent } from "@/lib/cateringContent";
import {
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

interface Props {
  content: CateringFullContent;
  onChange: (next: CateringFullContent) => void;
}

export default function CateringCoreSectionsEditor({ content, onChange }: Props) {
  const updateTrust = (patch: Partial<CateringFullContent["trust"]>) =>
    onChange({ ...content, trust: { ...content.trust, ...patch } });

  const updateDivisions = (patch: Partial<CateringFullContent["divisions"]>) =>
    onChange({ ...content, divisions: { ...content.divisions, ...patch } });

  const updateWhy = (patch: Partial<CateringFullContent["whyChoose"]>) =>
    onChange({ ...content, whyChoose: { ...content.whyChoose, ...patch } });

  return (
    <>
      <EditorCard title="3. The Platinum Standard">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput label="Eyebrow" value={content.trust.eyebrow} onChange={(v) => updateTrust({ eyebrow: v })} />
          <EditorInput label="Subheadline" value={content.trust.subheadline} onChange={(v) => updateTrust({ subheadline: v })} />
          <EditorInput label="Title Start" value={content.trust.titleStart} onChange={(v) => updateTrust({ titleStart: v })} />
          <EditorInput label="Title Highlight" value={content.trust.titleHighlight} onChange={(v) => updateTrust({ titleHighlight: v })} />
          <EditorTextarea className="sm:col-span-2" label="Description" value={content.trust.description} onChange={(v) => updateTrust({ description: v })} />
          <EditorInput label="CTA Text" value={content.trust.ctaText} onChange={(v) => updateTrust({ ctaText: v })} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 pt-3 border-t border-[#EFEAE0]">
          {content.trust.pillars.map((p, idx) => (
            <div key={p.num} className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-3 space-y-2">
              <EditorInput
                label={`Pillar ${p.num} Title`}
                value={p.title}
                onChange={(v) =>
                  updateTrust({
                    pillars: content.trust.pillars.map((item, i) =>
                      i === idx ? { ...item, title: v } : item
                    ),
                  })
                }
              />
              <EditorTextarea
                label="Detail"
                rows={2}
                value={p.detail}
                onChange={(v) =>
                  updateTrust({
                    pillars: content.trust.pillars.map((item, i) =>
                      i === idx ? { ...item, detail: v } : item
                    ),
                  })
                }
              />
            </div>
          ))}
        </div>
      </EditorCard>

      <EditorCard title="4. Our Catering Divisions">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput label="Eyebrow" value={content.divisions.eyebrow} onChange={(v) => updateDivisions({ eyebrow: v })} />
          <EditorInput label="Title Start" value={content.divisions.titleStart} onChange={(v) => updateDivisions({ titleStart: v })} />
          <EditorInput label="Title Highlight" value={content.divisions.titleHighlight} onChange={(v) => updateDivisions({ titleHighlight: v })} />
          <EditorTextarea className="sm:col-span-2" label="Description" value={content.divisions.description} onChange={(v) => updateDivisions({ description: v })} />
        </div>
        <div className="grid gap-4 lg:grid-cols-3 pt-3 border-t border-[#EFEAE0]">
          {content.divisions.items.map((item, idx) => (
            <div key={item.number} className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-3.5 space-y-2.5">
              <p className="text-xs font-bold text-[#855D19]">{item.number} — {item.label}</p>
              <EditorInput
                label="Headline"
                value={item.headline}
                onChange={(v) =>
                  updateDivisions({
                    items: content.divisions.items.map((d, i) => (i === idx ? { ...d, headline: v } : d)),
                  })
                }
              />
              <EditorTextarea
                label="Description"
                rows={2}
                value={item.description}
                onChange={(v) =>
                  updateDivisions({
                    items: content.divisions.items.map((d, i) => (i === idx ? { ...d, description: v } : d)),
                  })
                }
              />
              <EditorInput
                label="Button CTA"
                value={item.cta}
                onChange={(v) =>
                  updateDivisions({
                    items: content.divisions.items.map((d, i) => (i === idx ? { ...d, cta: v } : d)),
                  })
                }
              />
            </div>
          ))}
        </div>
      </EditorCard>

      <EditorCard title="5. Why Choose PHM">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput label="Eyebrow" value={content.whyChoose.eyebrow} onChange={(v) => updateWhy({ eyebrow: v })} />
          <EditorInput label="Title Start" value={content.whyChoose.titleStart} onChange={(v) => updateWhy({ titleStart: v })} />
          <EditorInput label="Title Highlight" value={content.whyChoose.titleHighlight} onChange={(v) => updateWhy({ titleHighlight: v })} />
          <EditorInput label="CTA Text" value={content.whyChoose.ctaText} onChange={(v) => updateWhy({ ctaText: v })} />
          <EditorTextarea className="sm:col-span-2" label="Description" value={content.whyChoose.description} onChange={(v) => updateWhy({ description: v })} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 pt-3 border-t border-[#EFEAE0]">
          {content.whyChoose.items.map((item, idx) => (
            <div key={item.num} className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-3 space-y-2">
              <EditorInput
                label={`Point ${item.num} Title`}
                value={item.title}
                onChange={(v) =>
                  updateWhy({
                    items: content.whyChoose.items.map((x, i) => (i === idx ? { ...x, title: v } : x)),
                  })
                }
              />
              <EditorTextarea
                label="Description"
                rows={2}
                value={item.description}
                onChange={(v) =>
                  updateWhy({
                    items: content.whyChoose.items.map((x, i) => (i === idx ? { ...x, description: v } : x)),
                  })
                }
              />
            </div>
          ))}
        </div>
      </EditorCard>
    </>
  );
}
