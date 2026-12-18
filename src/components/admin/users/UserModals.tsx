import { Shield, Trash2, X } from "lucide-react";
import type { StaffUser } from "@/lib/api";

export function UserViewModal({
  user,
  onClose,
}: {
  user: StaffUser;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#EFEAE0]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF2E1] border border-[#C99A3D]/45 font-bold text-[#855D19]">
              {(user.name || user.email).charAt(0).toUpperCase()}
            </span>
            <div>
              <h2 className="text-base font-bold text-gray-900">{user.name}</h2>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-3">
            <p className="text-gray-500 font-semibold uppercase">Role</p>
            <p className="mt-1 font-bold text-gray-900">{user.role}</p>
          </div>
          <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-3">
            <p className="text-gray-500 font-semibold uppercase">Status</p>
            <p className={`mt-1 font-bold ${user.isActive ? "text-emerald-700" : "text-rose-700"}`}>
              {user.isActive ? "Active" : "Suspended"}
            </p>
          </div>
        </div>

        {user.permissions && user.permissions.length > 0 && (
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600">
              <Shield className="h-3.5 w-3.5 text-[#9C7024]" />
              Granted Permissions ({user.permissions.length})
            </p>
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
              {user.permissions.map((p) => (
                <span
                  key={p}
                  className="rounded-md border border-[#E6DFD3] bg-[#FAF8F4] px-2 py-0.5 font-mono text-[11px] text-gray-700"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function DeleteUserModal({
  user,
  deleting,
  onCancel,
  onConfirm,
}: {
  user: StaffUser;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-600 shrink-0">
            <Trash2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900">Delete Staff Account</h2>
            <p className="text-xs text-gray-600">
              Are you sure you want to permanently delete <strong>{user.name}</strong> ({user.email})?
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            disabled={deleting}
            onClick={onCancel}
            className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={onConfirm}
            className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
          >
            {deleting ? "Deleting..." : "Delete Account"}
          </button>
        </div>
      </div>
    </div>
  );
}
