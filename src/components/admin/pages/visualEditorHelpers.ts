import { DEFAULT_HOME_CONTENT, mergeHomeContent } from "@/lib/homeContent";
import { DEFAULT_ABOUT_CONTENT, mergeAboutContent } from "@/lib/aboutContent";
import {
  DEFAULT_BRANDS_PAGE_CONTENT,
  DEFAULT_FRANCHISE_PAGE_CONTENT,
  mergeContactContent,
  mergeFranchiseContent,
} from "@/lib/subpageContent";
import { mergeCateringContent, type CateringFullContent } from "@/lib/cateringContent";

export function getBaseSectionsForSlug(
  slug: string,
  existing?: Record<string, unknown> | null
): Record<string, unknown> {
  if (slug === "/") {
    return mergeHomeContent(existing as Partial<typeof DEFAULT_HOME_CONTENT>) as unknown as Record<string, unknown>;
  }
  if (slug === "/about-us") {
    return mergeAboutContent(existing as Partial<typeof DEFAULT_ABOUT_CONTENT>) as unknown as Record<string, unknown>;
  }
  if (slug === "/brands") {
    return { ...DEFAULT_BRANDS_PAGE_CONTENT, ...(existing ?? {}) };
  }
  if (slug === "/franchise") {
    return mergeFranchiseContent(existing as Partial<typeof DEFAULT_FRANCHISE_PAGE_CONTENT>) as unknown as Record<string, unknown>;
  }
  if (slug === "/contact-us") {
    return mergeContactContent(existing) as unknown as Record<string, unknown>;
  }
  if (slug === "/catering") {
    return mergeCateringContent(existing as Partial<CateringFullContent>) as unknown as Record<string, unknown>;
  }
  return { ...(existing ?? {}) };
}

function normalizeText(str: string): string {
  return str.replace(/\s+/g, " ").trim().toLowerCase();
}

export function applyTextReplacements(
  node: unknown,
  edits: Map<string, string>
): unknown {
  if (typeof node === "string") {
    const trimmed = node.trim();
    if (edits.has(trimmed)) {
      return edits.get(trimmed)!;
    }
    const normNode = normalizeText(node);
    for (const [orig, next] of edits.entries()) {
      if (normalizeText(orig) === normNode) {
        return next;
      }
    }
    return node;
  }
  if (Array.isArray(node)) {
    return node.map((item) => applyTextReplacements(item, edits));
  }
  if (node && typeof node === "object") {
    const next: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(node)) {
      next[key] = applyTextReplacements(val, edits);
    }
    return next;
  }
  return node;
}
