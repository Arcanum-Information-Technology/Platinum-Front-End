import type { HomePageContent } from "@/lib/homeContent";
import {
  EDITOR_LABEL_CLASS,
  EditorCard,
  EditorInput,
  EditorTextarea,
} from "@/components/admin/editors/EditorFields";

interface HomeBookingCardProps {
  booking: HomePageContent["booking"];
  onUpdate: <K extends keyof HomePageContent["booking"]>(
    field: K,
    value: HomePageContent["booking"][K]
  ) => void;
}

export function HomeBookingCard({ booking, onUpdate }: HomeBookingCardProps) {
  return (
    <EditorCard title="9. Online Reservations, Hours & Concierge">
      <div className="grid gap-4 sm:grid-cols-3">
        <EditorInput
          label="Badge"
          value={booking.badge}
          onChange={(v) => onUpdate("badge", v)}
        />
        <EditorInput
          label="Title Start"
          value={booking.titleStart}
          onChange={(v) => onUpdate("titleStart", v)}
        />
        <EditorInput
          label="Highlight"
          value={booking.titleHighlight}
          onChange={(v) => onUpdate("titleHighlight", v)}
        />
        <EditorTextarea
          className="sm:col-span-3"
          label="Description"
          value={booking.description}
          onChange={(v) => onUpdate("description", v)}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2 pt-3 border-t border-[#EFEAE0]">
        <div className="space-y-2.5">
          <p className={EDITOR_LABEL_CLASS}>Opening Hours</p>
          {booking.openingHours.map((item, idx) => (
            <div key={item.day} className="grid grid-cols-5 gap-2 items-center">
              <span className="col-span-2 text-xs font-semibold text-gray-700">
                {item.day}
              </span>
              <input
                type="text"
                value={item.hours}
                onChange={(e) => {
                  const next = [...booking.openingHours];
                  next[idx] = { ...item, hours: e.target.value };
                  onUpdate("openingHours", next);
                }}
                className="col-span-3 rounded-lg border border-gray-300 bg-[#FAF8F4] px-3 py-2 text-xs text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white"
              />
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <p className={EDITOR_LABEL_CLASS}>Direct Concierge Bar</p>
          <EditorInput
            label="Concierge Title"
            value={booking.conciergeTitle}
            onChange={(v) => onUpdate("conciergeTitle", v)}
          />
          <div className="grid grid-cols-2 gap-3">
            <EditorInput
              label="Phone"
              value={booking.conciergePhone}
              onChange={(v) => onUpdate("conciergePhone", v)}
            />
            <EditorInput
              label="Region"
              value={booking.conciergeRegion}
              onChange={(v) => onUpdate("conciergeRegion", v)}
            />
          </div>
          <EditorInput
            type="email"
            label="Email"
            value={booking.conciergeEmail}
            onChange={(v) => onUpdate("conciergeEmail", v)}
          />
        </div>
      </div>
    </EditorCard>
  );
}
