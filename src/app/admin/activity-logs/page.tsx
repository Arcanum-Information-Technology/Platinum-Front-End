"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Filter, RefreshCw, Search } from "lucide-react";
import type { AdminActivityLog } from "@/lib/adminTypes";
import { fetchActivityLogs } from "@/lib/api";
import {
  ACTIVITY_ACTION_OPTIONS,
  formatActivityTimestamp,
} from "@/components/admin/activityLogHelpers";

export default function AdminActivityLogsPage() {
  const [logs, setLogs] = useState<AdminActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  const loadLogs = useCallback(async (q = search, act = actionFilter) => {
    setLoading(true);
    const data = await fetchActivityLogs({ search: q, action: act });
    setLogs(data);
    setLoading(false);
  }, [search, actionFilter]);

  useEffect(() => {
    loadLogs("", "all");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterSubmit = (e: FormEvent) => {
    e.preventDefault();
    loadLogs(search, actionFilter);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            System Activity &amp; Audit Log
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Immutable trail of administrative updates, brand changes, and inquiry events.
          </p>
        </div>

        <form
          onSubmit={handleFilterSubmit}
          className="flex flex-wrap items-center gap-2.5"
        >
          <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 w-64 focus-within:border-[#C99A3D]">
            <Search className="h-4 w-4 text-gray-500 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actions or entities..."
              className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
            />
          </div>

          <select
            value={actionFilter}
            onChange={(e) => {
              const val = e.target.value;
              setActionFilter(val);
              loadLogs(search, val);
            }}
            className="rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-800 outline-none focus:border-[#C99A3D] cursor-pointer"
          >
            {ACTIVITY_ACTION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] px-4 py-2 text-sm font-bold text-gray-950 hover:bg-[#C99A3D] hover:text-white transition-colors cursor-pointer"
          >
            <Filter className="h-3.5 w-3.5" />
            Filter
          </button>

          <button
            type="button"
            onClick={() => loadLogs(search, actionFilter)}
            title="Refresh logs"
            className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white p-2 text-gray-700 hover:border-[#C99A3D] hover:text-[#855D19] transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </form>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EFEAE0] bg-[#FAF8F4] text-[11px] font-bold uppercase tracking-[0.12em] text-gray-600">
                <th className="px-5 py-3.5">Timestamp</th>
                <th className="px-5 py-3.5">User / Actor</th>
                <th className="px-5 py-3.5">Action</th>
                <th className="px-5 py-3.5">Description</th>
                <th className="px-5 py-3.5">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EDE4] text-sm">
              {loading && logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-gray-500">
                    Loading activity logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-gray-500">
                    No activity logs recorded yet. Actions like logging in, editing brands, or submitting inquiries will appear here.
                  </td>
                </tr>
              ) : (
                logs.map((log) => {
                  const ts = formatActivityTimestamp(log.createdAt);
                  return (
                    <tr
                      key={log.id}
                      className="hover:bg-[#FAF8F4]/70 transition-colors"
                    >
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <p className="text-xs font-medium text-gray-900">
                          {ts.exact}
                        </p>
                        {ts.relative && (
                          <p className="text-[11px] text-gray-500">
                            ({ts.relative})
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <p className="text-sm font-semibold text-gray-900">
                          {log.actorName}
                        </p>
                        {log.actorEmail && (
                          <p className="text-xs text-gray-500">
                            {log.actorEmail}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className="inline-flex items-center rounded-full border border-[#C99A3D]/45 bg-[#FAF2E1] px-2.5 py-0.5 text-xs font-semibold text-[#7A5312]">
                          {log.action}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-gray-800">
                        {log.description}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-gray-600">
                        {log.ipAddress}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
