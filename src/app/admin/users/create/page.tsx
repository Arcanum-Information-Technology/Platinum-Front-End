"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createUserApi, fetchRolesApi, type RoleOption } from "@/lib/api";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";
import { hasPermission, hasRole } from "@/lib/rbac";
import { StaffForm } from "@/components/admin/users/StaffForm";

export default function CreateStaffPage() {
  const router = useRouter();
  const currentUser = useAdminAuth();
  const canCreate = hasPermission(currentUser, "users.create");
  const isSuper = hasRole(currentUser, "Super Admin") || hasRole(currentUser, "SUPER_ADMIN");

  const [roles, setRoles] = useState<RoleOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRolesApi()
      .then(setRoles)
      .finally(() => setLoading(false));
  }, []);

  if (!canCreate) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm font-medium text-rose-700">
        You do not have permission to create staff accounts.
      </div>
    );
  }

  if (loading) {
    return <p className="text-sm text-gray-500 p-6">Loading roles...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Add New Staff Member
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Create a staff account and assign an RBAC role.
        </p>
      </div>

      <StaffForm
        mode="create"
        roles={roles}
        canAssignSuperAdmin={isSuper}
        onSubmit={async (data) => {
          await createUserApi(data);
          setTimeout(() => router.push("/admin/users"), 700);
        }}
      />
    </div>
  );
}
