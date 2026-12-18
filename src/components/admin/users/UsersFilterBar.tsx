import { Search } from "lucide-react";
import type { RoleOption } from "@/lib/api";

interface UsersFilterBarProps {
  search: string;
  roleFilter: string;
  statusFilter: string;
  roles: RoleOption[];
  onSearchChange: (v: string) => void;
  onRoleChange: (v: string) => void;
  onStatusChange: (v: string) => void;
}

export function UsersFilterBar({
  search,
  roleFilter,
  statusFilter,
  roles,
  onSearchChange,
  onRoleChange,
  onStatusChange,
}: UsersFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
      <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-gray-900 sm:w-80 focus-within:border-[#C99A3D] focus-within:bg-white">
        <Search className="h-4 w-4 text-gray-500 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
        />
      </div>

      <select
        value={roleFilter}
        onChange={(e) => onRoleChange(e.target.value)}
        className="rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm font-medium text-gray-800 outline-none focus:border-[#C99A3D] cursor-pointer"
      >
        <option value="all">All Roles</option>
        {roles.map((r) => (
          <option key={r.id} value={r.name}>
            {r.name}
          </option>
        ))}
      </select>

      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className="rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm font-medium text-gray-800 outline-none focus:border-[#C99A3D] cursor-pointer"
      >
        <option value="all">All Statuses</option>
        <option value="active">Active</option>
        <option value="suspended">Suspended</option>
      </select>
    </div>
  );
}
