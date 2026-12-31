"use client";

import { Plus, Trash2 } from "lucide-react";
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

export default function CateringJourneySectionsEditor({ content, onChange }: Props) {
  const updateShowcase = (patch: Partial<CateringFullContent["showcase"]>) =>
    onChange({ ...content, showcase: { ...content.showcase, ...patch } });

  const updateProcess = (patch: Partial<CateringFullContent["process"]>) =>
    onChange({ ...content, process: { ...content.process, ...patch } });

  const updateFaq = (patch: Partial<CateringFullContent["faq"]>) =>
    onChange({ ...content, faq: { ...content.faq, ...patch } });

  const updateInquiry = (patch: Partial<CateringFullContent["inquiry"]>) =>
    onChange({ ...content, inquiry: { ...content.inquiry, ...patch } });

  return (
    <>
      <EditorCard title="6. Showcase Header & CTA">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput label="Eyebrow" value={content.showcase.eyebrow} onChange={(v) => updateShowcase({ eyebrow: v })} />
          <EditorInput label="Title Start" value={content.showcase.titleStart} onChange={(v) => updateShowcase({ titleStart: v })} />
          <EditorInput label="Title Highlight" value={content.showcase.titleHighlight} onChange={(v) => updateShowcase({ titleHighlight: v })} />
          <EditorInput label="CTA Text" value={content.showcase.ctaText} onChange={(v) => updateShowcase({ ctaText: v })} />
          <EditorTextarea className="sm:col-span-2" label="Description" value={content.showcase.description} onChange={(v) => updateShowcase({ description: v })} />
        </div>
      </EditorCard>

      <EditorCard title="7. How It Works (3-Step Journey)">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput label="Eyebrow" value={content.process.eyebrow} onChange={(v) => updateProcess({ eyebrow: v })} />
          <EditorInput label="Title Start" value={content.process.titleStart} onChange={(v) => updateProcess({ titleStart: v })} />
          <EditorInput label="Title Highlight" value={content.process.titleHighlight} onChange={(v) => updateProcess({ titleHighlight: v })} />
          <EditorInput label="CTA Text" value={content.process.ctaText} onChange={(v) => updateProcess({ ctaText: v })} />
          <EditorInput className="sm:col-span-2" label="Supporting Description" value={content.process.description} onChange={(v) => updateProcess({ description: v })} />
          <EditorInput className="sm:col-span-2" label="Quote Above CTA" value={content.process.quote} onChange={(v) => updateProcess({ quote: v })} />
        </div>
        <div className="grid gap-3 sm:grid-cols-3 pt-3 border-t border-[#EFEAE0]">
          {content.process.steps.map((s, idx) => (
            <div key={s.step} className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-3 space-y-2">
              <EditorInput
                label={`Step ${s.step} Title`}
                value={s.title}
                onChange={(v) =>
                  updateProcess({
                    steps: content.process.steps.map((x, i) => (i === idx ? { ...x, title: v } : x)),
                  })
                }
              />
              <EditorTextarea
                label="Description"
                rows={2}
                value={s.description}
                onChange={(v) =>
                  updateProcess({
                    steps: content.process.steps.map((x, i) => (i === idx ? { ...x, description: v } : x)),
                  })
                }
              />
            </div>
          ))}
        </div>
      </EditorCard>

      <EditorCard title="8. Frequently Asked Questions">
        <div className="grid gap-4 sm:grid-cols-3">
          <EditorInput label="Eyebrow" value={content.faq.eyebrow} onChange={(v) => updateFaq({ eyebrow: v })} />
          <EditorInput label="Title Start" value={content.faq.titleStart} onChange={(v) => updateFaq({ titleStart: v })} />
          <EditorInput label="Title Highlight" value={content.faq.titleHighlight} onChange={(v) => updateFaq({ titleHighlight: v })} />
        </div>
        <div className="space-y-3 pt-3 border-t border-[#EFEAE0]">
          {content.faq.items.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#855D19]">Question {idx + 1}</span>
                <button
                  type="button"
                  onClick={() => updateFaq({ items: content.faq.items.filter((_, i) => i !== idx) })}
                  className="text-xs text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
              <EditorInput
                label="Question"
                value={item.q}
                onChange={(v) => updateFaq({ items: content.faq.items.map((f, i) => (i === idx ? { ...f, q: v } : f)) })}
              />
              <EditorTextarea
                label="Answer"
                rows={2}
                value={item.a}
                onChange={(v) => updateFaq({ items: content.faq.items.map((f, i) => (i === idx ? { ...f, a: v } : f)) })}
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => updateFaq({ items: [...content.faq.items, { q: "New Question", a: "Answer here..." }] })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9A45C] bg-white px-3 py-2 text-xs font-semibold text-[#8A631D] hover:bg-[#FAF6EE] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add FAQ Item
          </button>
        </div>
      </EditorCard>

      <EditorCard title="9. Catering Enquiry Section">
        <div className="grid gap-4 sm:grid-cols-2">
          <EditorInput label="Eyebrow" value={content.inquiry.eyebrow} onChange={(v) => updateInquiry({ eyebrow: v })} />
          <EditorInput label="Title Start" value={content.inquiry.titleStart} onChange={(v) => updateInquiry({ titleStart: v })} />
          <EditorInput label="Title Highlight" value={content.inquiry.titleHighlight} onChange={(v) => updateInquiry({ titleHighlight: v })} />
          <EditorInput label="Form Title" value={content.inquiry.formTitle} onChange={(v) => updateInquiry({ formTitle: v })} />
          <EditorInput label="Form Subtitle" value={content.inquiry.formSubtitle} onChange={(v) => updateInquiry({ formSubtitle: v })} />
          <EditorTextarea className="sm:col-span-2" label="Description" value={content.inquiry.description} onChange={(v) => updateInquiry({ description: v })} />
        </div>
      </EditorCard>
    </>
  );
}
