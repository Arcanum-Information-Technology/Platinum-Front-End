"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  fetchRolesApi,
  fetchUserByIdApi,
  updateUserApi,
  type RoleOption,
  type StaffUser,
} from "@/lib/api";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";
import { hasPermission, hasRole } from "@/lib/rbac";
import { StaffForm } from "@/components/admin/users/StaffForm";

export default function EditStaffPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const currentUser = useAdminAuth();
  const canUpdate = hasPermission(currentUser, "users.update");
  const isSuper = hasRole(currentUser, "Super Admin") || hasRole(currentUser, "SUPER_ADMIN");

  const [staff, setStaff] = useState<StaffUser | null>(null);
  const [roles, setRoles] = useState<RoleOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchUserByIdApi(id), fetchRolesApi()])
      .then(([u, r]) => {
        setStaff(u);
        setRoles(r);
      })
      .catch(() => setError("Staff account not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (!canUpdate) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm font-medium text-rose-700">
        You do not have permission to edit staff accounts.
      </div>
    );
  }

  if (loading) return <p className="text-sm text-gray-500 p-6">Loading staff account...</p>;
  if (error || !staff) return <p className="text-sm text-rose-600 p-6">{error || "Not found"}</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Edit {staff.name}
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Update staff details, role assignment, or account status.
        </p>
      </div>

      <StaffForm
        mode="edit"
        initial={staff}
        roles={roles}
        isSelf={currentUser?.id === staff.id}
        canAssignSuperAdmin={isSuper}
        onSubmit={async (data) => {
          await updateUserApi(staff.id, {
            ...data,
            password: data.password || undefined,
          });
          setTimeout(() => router.push("/admin/users"), 700);
        }}
      />
    </div>
  );
}
