import type { AdminActivityLog } from "@/lib/adminTypes";
import { API_URL } from "./config";

export async function fetchActivityLogs(params?: {
  search?: string;
  action?: string;
}): Promise<AdminActivityLog[]> {
  try {
    const query = new URLSearchParams();
    if (params?.search?.trim()) query.set("search", params.search.trim());
    if (params?.action && params.action !== "all") {
      query.set("action", params.action);
    }
    const qs = query.toString();
    const res = await fetch(
      `${API_URL}/api/activity-logs${qs ? `?${qs}` : ""}`,
      {
        cache: "no-store",
        credentials: "include",
      }
    );
    if (!res.ok) return [];
    return (await res.json()) as AdminActivityLog[];
  } catch {
    return [];
  }
}
