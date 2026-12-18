import { API_URL } from "./config";

export interface RoleOption {
  id: number;
  name: string;
  description: string;
  permissionsCount: number;
}

export interface StaffUser {
  id: number;
  name: string;
  email: string;
  roleId: number | null;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
  permissions?: string[];
}

export interface UsersListResponse {
  users: StaffUser[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
  stats: { total: number; active: number; suspended: number; rolesCount: number };
}

export async function fetchRolesApi(): Promise<RoleOption[]> {
  const res = await fetch(`${API_URL}/api/users/roles`, {
    cache: "no-store",
    credentials: "include",
  });
  if (!res.ok) return [];
  return (await res.json()) as RoleOption[];
}

export async function fetchUsersApi(params: {
  search?: string;
  role?: string;
  status?: string;
  page?: number;
  limit?: number;
}): Promise<UsersListResponse> {
  const qs = new URLSearchParams();
  if (params.search?.trim()) qs.set("search", params.search.trim());
  if (params.role && params.role !== "all") qs.set("role", params.role);
  if (params.status && params.status !== "all") qs.set("status", params.status);
  qs.set("page", String(params.page ?? 1));
  qs.set("limit", String(params.limit ?? 15));

  const res = await fetch(`${API_URL}/api/users?${qs.toString()}`, {
    cache: "no-store",
    credentials: "include",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to load staff accounts");
  }
  return (await res.json()) as UsersListResponse;
}

export async function fetchUserByIdApi(id: string | number): Promise<StaffUser> {
  const res = await fetch(`${API_URL}/api/users/${id}`, {
    cache: "no-store",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Staff account not found");
  return (await res.json()) as StaffUser;
}

export async function createUserApi(payload: {
  name: string;
  email: string;
  password: string;
  roleId: number;
  isActive: boolean;
}): Promise<StaffUser> {
  const res = await fetch(`${API_URL}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to create staff account");
  }
  return (await res.json()) as StaffUser;
}

export async function updateUserApi(
  id: string | number,
  payload: {
    name: string;
    email: string;
    password?: string;
    roleId: number;
    isActive: boolean;
  }
): Promise<void> {
  const res = await fetch(`${API_URL}/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to update staff account");
  }
}

export async function toggleUserStatusApi(
  id: number,
  isActive: boolean
): Promise<void> {
  const res = await fetch(`${API_URL}/api/users/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ isActive }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to update account status");
  }
}

export async function deleteUserApi(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/users/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to delete staff account");
  }
}
