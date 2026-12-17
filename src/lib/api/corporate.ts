import type { CorporateProfile } from "@/lib/adminTypes";
import { API_URL } from "./config";

export async function fetchCorporateProfile(): Promise<CorporateProfile | null> {
  try {
    const res = await fetch(`${API_URL}/api/corporate`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as CorporateProfile;
  } catch {
    return null;
  }
}

export async function updateCorporateProfileApi(
  payload: CorporateProfile
): Promise<CorporateProfile> {
  const res = await fetch(`${API_URL}/api/corporate`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update corporate profile");
  return (await res.json()) as CorporateProfile;
}
