import Link from "next/link";
import { Ban, CheckCircle2, Eye, Pencil, Trash2 } from "lucide-react";
import type { StaffUser } from "@/lib/api";

interface UsersTableProps {
  users: StaffUser[];
  loading: boolean;
  currentUserId: number;
  canUpdate: boolean;
  canDelete: boolean;
  onView: (user: StaffUser) => void;
  onToggleStatus: (user: StaffUser) => void;
  onRequestDelete: (user: StaffUser) => void;
}

const ROLE_BADGE_STYLES: Record<string, string> = {
  "Super Admin": "border-[#C99A3D]/60 bg-[#FAF2E1] text-[#7A5312]",
  Admin: "border-indigo-200 bg-indigo-50 text-indigo-700",
  "Content Manager": "border-sky-200 bg-sky-50 text-sky-700",
  "Menu Manager": "border-amber-200 bg-amber-50 text-amber-800",
  "SEO Manager": "border-emerald-200 bg-emerald-50 text-emerald-700",
};

export function UsersTable({
  users,
  loading,
  currentUserId,
  canUpdate,
  canDelete,
  onView,
  onToggleStatus,
  onRequestDelete,
}: UsersTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#EFEAE0] bg-[#FAF8F4] text-[11px] font-bold uppercase tracking-[0.12em] text-gray-600">
              <th className="px-5 py-3.5">Avatar</th>
              <th className="px-5 py-3.5">Name</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Assigned Role</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Created Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2EDE4]">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-gray-500">
                  Loading staff accounts...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-gray-500">
                  No staff accounts match your filters.
                </td>
              </tr>
            ) : (
              users.map((u) => {
                const isSelf = u.id === currentUserId;
                const initial = (u.name || u.email).charAt(0).toUpperCase();
                const roleBadge =
                  ROLE_BADGE_STYLES[u.role] ??
                  "border-gray-200 bg-gray-100 text-gray-700";

                return (
                  <tr key={u.id} className="hover:bg-[#FAF8F4]/70 transition-colors">
                    <td className="px-5 py-3.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF2E1] border border-[#C99A3D]/45 text-xs font-bold text-[#855D19]">
                        {initial}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-gray-900">
                      {u.name}
                      {isSelf && (
                        <span className="ml-2 rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-600">
                          You
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-gray-600">{u.email}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${roleBadge}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          u.isActive
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-rose-200 bg-rose-50 text-rose-700"
                        }`}
                      >
                        {u.isActive ? "Active" : "Suspended"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-gray-600 whitespace-nowrap">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onView(u)}
                          title="View details"
                          className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 cursor-pointer"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        {canUpdate && (
                          <>
                            <Link
                              href={`/admin/users/${u.id}/edit`}
                              title="Edit staff"
                              className="rounded-lg p-1.5 text-[#855D19] hover:bg-[#FAF2E1]"
                            >
                              <Pencil className="h-4 w-4" />
                            </Link>
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => onToggleStatus(u)}
                              title={u.isActive ? "Suspend account" : "Activate account"}
                              className="rounded-lg p-1.5 text-amber-700 hover:bg-amber-50 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                            >
                              {u.isActive ? <Ban className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                            </button>
                          </>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            disabled={isSelf}
                            onClick={() => onRequestDelete(u)}
                            title={isSelf ? "Cannot delete your own account" : "Delete staff"}
                            className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
