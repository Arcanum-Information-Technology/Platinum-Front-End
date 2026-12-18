import type { FaqItem } from "@/lib/adminTypes";
import { API_URL } from "./config";

export async function fetchFaqs(all = false): Promise<FaqItem[]> {
  try {
    const res = await fetch(`${API_URL}/api/faqs${all ? "?all=1" : ""}`, {
      cache: "no-store",
      credentials: all ? "include" : "same-origin",
    });
    if (!res.ok) return [];
    return (await res.json()) as FaqItem[];
  } catch {
    return [];
  }
}

export async function createFaqApi(
  payload: Omit<FaqItem, "id" | "createdAt">
): Promise<FaqItem> {
  const res = await fetch(`${API_URL}/api/faqs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create FAQ");
  return (await res.json()) as FaqItem;
}

export async function updateFaqApi(
  id: number,
  payload: Partial<FaqItem>
): Promise<FaqItem> {
  const res = await fetch(`${API_URL}/api/faqs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update FAQ");
  return (await res.json()) as FaqItem;
}

export async function deleteFaqApi(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/faqs/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete FAQ");
}
