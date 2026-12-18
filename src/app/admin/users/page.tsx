"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, UserPlus } from "lucide-react";
import {
  deleteUserApi,
  fetchRolesApi,
  fetchUserByIdApi,
  fetchUsersApi,
  toggleUserStatusApi,
  type RoleOption,
  type StaffUser,
} from "@/lib/api";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";
import { hasPermission } from "@/lib/rbac";
import { UsersOverviewCards } from "@/components/admin/users/UsersOverviewCards";
import { UsersTable } from "@/components/admin/users/UsersTable";
import { UsersFilterBar } from "@/components/admin/users/UsersFilterBar";
import {
  DeleteUserModal,
  UserViewModal,
} from "@/components/admin/users/UserModals";

export default function AdminUsersPage() {
  const currentUser = useAdminAuth();
  const canCreate = hasPermission(currentUser, "users.create");
  const canUpdate = hasPermission(currentUser, "users.update");
  const canDelete = hasPermission(currentUser, "users.delete");

  const [users, setUsers] = useState<StaffUser[]>([]);
  const [roles, setRoles] = useState<RoleOption[]>([]);
  const [stats, setStats] = useState({ total: 0, active: 0, suspended: 0, rolesCount: 5 });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewUser, setViewUser] = useState<StaffUser | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<StaffUser | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchUsersApi({
        search,
        role: roleFilter,
        status: statusFilter,
        page,
        limit: 15,
      });
      setUsers(res.users);
      setStats(res.stats);
      setTotalPages(res.pagination.totalPages);
    } catch (err) {
      setError((err as Error).message || "Unable to load staff accounts.");
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter, statusFilter, page]);

  useEffect(() => { fetchRolesApi().then(setRoles); }, []);
  useEffect(() => { loadData(); }, [loadData]);

  const handleView = async (u: StaffUser) => {
    try {
      const full = await fetchUserByIdApi(u.id);
      setViewUser(full);
    } catch {
      setViewUser(u);
    }
  };

  const handleToggleStatus = async (u: StaffUser) => {
    setError(null);
    try {
      await toggleUserStatusApi(u.id, !u.isActive);
      await loadData();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setError(null);
    try {
      await deleteUserApi(deleteTarget.id);
      setDeleteTarget(null);
      await loadData();
    } catch (err) {
      setError((err as Error).message);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
            Staff Management
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Staff &amp; User Management
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage staff accounts, roles and access permissions.
          </p>
        </div>

        {canCreate && (
          <Link
            href="/admin/users/create"
            className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-950 hover:bg-[#C99A3D] hover:text-white transition-colors shadow-xs"
          >
            <UserPlus className="h-4 w-4" />
            Add New Staff
          </Link>
        )}
      </div>

      <UsersOverviewCards stats={stats} />

      {error && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}

      <UsersFilterBar
        search={search}
        roleFilter={roleFilter}
        statusFilter={statusFilter}
        roles={roles}
        onSearchChange={(v) => { setPage(1); setSearch(v); }}
        onRoleChange={(v) => { setPage(1); setRoleFilter(v); }}
        onStatusChange={(v) => { setPage(1); setStatusFilter(v); }}
      />

      <UsersTable
        users={users}
        loading={loading}
        currentUserId={currentUser?.id ?? -1}
        canUpdate={canUpdate}
        canDelete={canDelete}
        onView={handleView}
        onToggleStatus={handleToggleStatus}
        onRequestDelete={setDeleteTarget}
      />

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-semibold disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-1.5 font-semibold disabled:opacity-40 cursor-pointer"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {viewUser && <UserViewModal user={viewUser} onClose={() => setViewUser(null)} />}
      {deleteTarget && (
        <DeleteUserModal
          user={deleteTarget}
          deleting={deleting}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  );
}
