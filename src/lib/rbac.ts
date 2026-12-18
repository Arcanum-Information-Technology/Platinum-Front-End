import type { AdminUser } from "@/lib/api";

export function hasRole(user: AdminUser | null | undefined, roleName: string): boolean {
  if (!user) return false;
  return user.role === roleName || Boolean(user.roles?.includes(roleName));
}

export function hasPermission(
  user: AdminUser | null | undefined,
  permission: string
): boolean {
  if (!user) return false;
  if (hasRole(user, "Super Admin") || hasRole(user, "SUPER_ADMIN")) return true;
  return Boolean(user.permissions?.includes(permission));
}

export function hasAnyPermission(
  user: AdminUser | null | undefined,
  permissions?: string[]
): boolean {
  if (!permissions || permissions.length === 0) return true;
  return permissions.some((p) => hasPermission(user, p));
}

export function canAccessAdmin(user: AdminUser | null | undefined): boolean {
  return Boolean(user && user.isActive !== false);
}
