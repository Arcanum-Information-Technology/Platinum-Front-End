import { Upload } from "lucide-react";
import type { EntitySeoMetadata } from "@/lib/seo/types";
import { EditorInput, EditorTextarea } from "@/components/admin/editors/EditorFields";

interface EntitySocialSchemaFieldsProps {
  form: EntitySeoMetadata;
  uploading: boolean;
  onChange: (patch: Partial<EntitySeoMetadata>) => void;
  onUploadOg: (file: File | undefined) => void;
}

export function EntitySocialSchemaFields({
  form,
  uploading,
  onChange,
  onUploadOg,
}: EntitySocialSchemaFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <EditorInput
        label="Open Graph Title"
        value={form.ogTitle}
        onChange={(v) => onChange({ ogTitle: v })}
      />
      <div>
        <EditorInput
          label="Open Graph Image URL"
          value={form.ogImage}
          onChange={(v) => onChange({ ogImage: v })}
        />
        <label className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#855D19] cursor-pointer hover:underline">
          <Upload className="h-3.5 w-3.5" />
          {uploading ? "Uploading..." : "Upload OG Image"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onUploadOg(e.target.files?.[0])}
          />
        </label>
      </div>
      <EditorTextarea
        className="sm:col-span-2"
        label="Open Graph Description"
        value={form.ogDescription}
        onChange={(v) => onChange({ ogDescription: v })}
        rows={2}
      />
      <EditorInput
        label="Twitter Title"
        value={form.twitterTitle}
        onChange={(v) => onChange({ twitterTitle: v })}
      />
      <EditorInput
        label="Twitter Image URL"
        value={form.twitterImage}
        onChange={(v) => onChange({ twitterImage: v })}
      />
      <EditorTextarea
        className="sm:col-span-2"
        label="Twitter Description"
        value={form.twitterDescription}
        onChange={(v) => onChange({ twitterDescription: v })}
        rows={2}
      />
      <EditorInput
        label="Schema.org Type (e.g. WebPage, Restaurant, AboutPage)"
        value={form.schemaType}
        onChange={(v) => onChange({ schemaType: v })}
      />
      <EditorTextarea
        className="sm:col-span-2 font-mono text-xs"
        label="Custom JSON-LD (Optional valid JSON)"
        value={form.customJsonLd}
        onChange={(v) => onChange({ customJsonLd: v })}
        rows={3}
      />
    </div>
  );
}
