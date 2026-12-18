import type { TestimonialItem } from "@/lib/adminTypes";
import { API_URL } from "./config";

export async function fetchTestimonials(all = false): Promise<TestimonialItem[]> {
  try {
    const res = await fetch(
      `${API_URL}/api/testimonials${all ? "?all=1" : ""}`,
      { cache: "no-store", credentials: all ? "include" : "same-origin" }
    );
    if (!res.ok) return [];
    return (await res.json()) as TestimonialItem[];
  } catch {
    return [];
  }
}

export async function createTestimonialApi(
  payload: Omit<TestimonialItem, "id" | "createdAt">
): Promise<TestimonialItem> {
  const res = await fetch(`${API_URL}/api/testimonials`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create testimonial");
  return (await res.json()) as TestimonialItem;
}

export async function updateTestimonialApi(
  id: number,
  payload: Partial<TestimonialItem>
): Promise<TestimonialItem> {
  const res = await fetch(`${API_URL}/api/testimonials/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update testimonial");
  return (await res.json()) as TestimonialItem;
}

export async function deleteTestimonialApi(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/testimonials/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete testimonial");
}
