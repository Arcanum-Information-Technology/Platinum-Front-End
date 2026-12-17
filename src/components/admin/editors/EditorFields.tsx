import type { ReactNode } from "react";

export const EDITOR_LABEL_CLASS =
  "block text-xs font-bold uppercase tracking-[0.08em] text-gray-600";

export const EDITOR_INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-[#C99A3D] focus:bg-white transition-all";

export const EDITOR_TEXTAREA_CLASS = `${EDITOR_INPUT_CLASS} min-h-[110px] resize-y`;

export function EditorCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-2xs space-y-4">
      <h2 className="text-lg font-bold text-gray-900 border-b border-[#EFEAE0] pb-3">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function EditorInput({
  label,
  value,
  onChange,
  type = "text",
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email";
  className?: string;
}) {
  return (
    <div className={className}>
      <label className={EDITOR_LABEL_CLASS}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={EDITOR_INPUT_CLASS}
      />
    </div>
  );
}

export function EditorTextarea({
  label,
  value,
  onChange,
  rows = 4,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className={EDITOR_LABEL_CLASS}>{label}</label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={EDITOR_TEXTAREA_CLASS}
      />
    </div>
  );
}
