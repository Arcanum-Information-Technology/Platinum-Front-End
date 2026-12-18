import type { EntitySeoMetadata, GlobalSeoSettings } from "@/lib/seo/types";
import { API_URL } from "./config";

export async function updateGlobalSeoApi(
  payload: GlobalSeoSettings
): Promise<GlobalSeoSettings> {
  const res = await fetch(`${API_URL}/api/seo/global`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update global SEO settings");
  return (await res.json()) as GlobalSeoSettings;
}

export async function fetchAllEntitySeoApi(): Promise<EntitySeoMetadata[]> {
  try {
    const res = await fetch(`${API_URL}/api/seo/entities`, {
      cache: "no-store",
      credentials: "include",
    });
    if (!res.ok) return [];
    return (await res.json()) as EntitySeoMetadata[];
  } catch {
    return [];
  }
}

export async function upsertEntitySeoApi(
  payload: EntitySeoMetadata
): Promise<EntitySeoMetadata> {
  const res = await fetch(`${API_URL}/api/seo/entity`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to save entity SEO metadata");
  return (await res.json()) as EntitySeoMetadata;
}
