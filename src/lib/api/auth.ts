import { API_URL } from "./config";

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  roles?: string[];
  permissions?: string[];
  isActive?: boolean;
}

export async function loginAdminApi(
  email: string,
  password: string
): Promise<AdminUser> {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Invalid credentials");
  }
  const data = (await res.json()) as { user: AdminUser };
  return data.user;
}

export async function logoutAdminApi(): Promise<void> {
  await fetch(`${API_URL}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
}

export async function fetchCurrentAdmin(): Promise<AdminUser | null> {
  try {
    const res = await fetch(`${API_URL}/api/auth/me`, {
      cache: "no-store",
      credentials: "include",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { user: AdminUser | null };
    return data.user;
  } catch {
    return null;
  }
}

export async function changeAdminPasswordApi(
  currentPassword: string,
  newPassword: string
): Promise<void> {
  const res = await fetch(`${API_URL}/api/auth/password`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to update password");
  }
}
