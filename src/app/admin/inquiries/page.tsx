"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, Search, Trash2, X } from "lucide-react";
import type {
  AdminInquiry,
  InquiryStatus,
  InquiryType,
} from "@/lib/adminTypes";
import {
  deleteInquiryApi,
  fetchInquiries,
  updateInquiryStatusApi,
} from "@/lib/api";

const TABS: Array<"all" | InquiryType> = [
  "all",
  "franchise",
  "catering",
  "contact",
];

function InquiriesContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") as InquiryType | null;

  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | InquiryType>(
    initialTab && ["franchise", "catering", "contact"].includes(initialTab)
      ? initialTab
      : "all"
  );
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<AdminInquiry | null>(null);

  useEffect(() => {
    if (initialTab && ["franchise", "catering", "contact"].includes(initialTab)) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    fetchInquiries()
      .then(setInquiries)
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    setInquiries((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status } : i))
    );
    if (selected?.id === id) {
      setSelected((prev) => (prev ? { ...prev, status } : null));
    }
    try {
      await updateInquiryStatusApi(id, status);
    } catch {
      // Keep UI state if request fails
    }
  };

  const handleDelete = async (id: string) => {
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    if (selected?.id === id) setSelected(null);
    try {
      await deleteInquiryApi(id);
    } catch {
      // Ignore if already deleted
    }
  };

  const filtered = useMemo(() => {
    return inquiries.filter((inq) => {
      const matchesTab = activeTab === "all" || inq.type === activeTab;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        inq.name.toLowerCase().includes(q) ||
        inq.subject.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [inquiries, activeTab, search]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
          Inquiries &amp; Bookings
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          Inquiries Inbox
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage franchise applications, catering requests, and contact messages.
        </p>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
        <div className="flex flex-wrap gap-1.5">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                activeTab === tab
                  ? "bg-[#FAF2E1] text-[#7A5312] border border-[#C99A3D]/45"
                  : "bg-[#FAF8F4] text-gray-600 border border-stone-200 hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-gray-900 sm:w-64 focus-within:border-[#C99A3D] focus-within:bg-white">
          <Search className="h-4 w-4 text-gray-500 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or subject..."
            className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
          />
        </div>
      </div>

      {/* Inquiries List */}
      <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
        {loading ? (
          <p className="p-10 text-center text-sm text-gray-500">
            Loading inquiries from MySQL...
          </p>
        ) : filtered.length === 0 ? (
          <p className="p-10 text-center text-sm text-gray-500">
            No inquiries found.
          </p>
        ) : (
          <div className="divide-y divide-[#F2EDE4]">
            {filtered.map((inq) => (
              <div
                key={inq.id}
                onClick={() => setSelected(inq)}
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-5 hover:bg-[#FAF8F4]/80 transition-colors cursor-pointer"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#FAF2E1] border border-[#C99A3D]/30 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19]">
                      {inq.type}
                    </span>
                    <span className="text-xs text-gray-500">{inq.id}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{inq.createdAt}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {inq.subject}
                  </p>
                  <p className="text-xs text-gray-600 truncate">
                    {inq.name} (
                    <a
                      href={`mailto:${inq.email}?subject=${encodeURIComponent(
                        `Re: ${inq.subject}`
                      )}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#855D19] underline hover:text-[#9C7024]"
                    >
                      {inq.email}
                    </a>
                    ) {inq.meta ? `• ${inq.meta}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                      inq.status === "responded"
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : inq.status === "in_review"
                        ? "bg-sky-50 text-sky-800 border border-sky-200"
                        : "bg-[#FAF2E1] text-[#7A5312] border border-[#C99A3D]/40"
                    }`}
                  >
                    {inq.status.replace("_", " ")}
                  </span>
                  <a
                    href={`mailto:${inq.email}?subject=${encodeURIComponent(
                      `Re: ${inq.subject}`
                    )}`}
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-lg border border-[#C99A3D]/40 bg-[#FAF2E1] p-1.5 text-[#855D19] hover:bg-[#EFE2C6]"
                    title={`Email ${inq.email}`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(inq.id);
                    }}
                    className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100 cursor-pointer"
                    title="Delete inquiry"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/35 backdrop-blur-xs">
          <div className="h-full w-full max-w-lg overflow-y-auto border-l border-[#E6DFD3] bg-white p-6 sm:p-7 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#EFEAE0] pb-4">
              <div>
                <span className="rounded bg-[#FAF2E1] border border-[#C99A3D]/30 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19]">
                  {selected.type}
                </span>
                <h3 className="mt-2 text-lg font-bold text-gray-900">
                  {selected.subject}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-gray-700">
              <p className="font-semibold text-gray-900">{selected.name}</p>
              <div className="flex flex-wrap gap-4 text-xs text-gray-600">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    `Re: ${selected.subject}`
                  )}`}
                  className="inline-flex items-center gap-1.5 text-[#855D19] underline hover:text-[#9C7024]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {selected.email}
                </a>
                {selected.phone && (
                  <a
                    href={`tel:${selected.phone}`}
                    className="inline-flex items-center gap-1.5 font-medium text-[#855D19] underline hover:text-[#9C7024]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {selected.phone}
                  </a>
                )}
              </div>
              {selected.meta && (
                <p className="text-xs font-medium text-[#855D19]">
                  {selected.meta}
                </p>
              )}
              <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 text-sm leading-relaxed text-gray-800">
                {selected.message}
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFEAE0] space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Update Status
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  {(["new", "in_review", "responded"] as InquiryStatus[]).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleStatusChange(selected.id, st)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize cursor-pointer border ${
                          selected.status === st
                            ? "bg-[#9C7024] text-white border-[#9C7024]"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {st.replace("_", " ")}
                      </button>
                    )
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${selected.email}?subject=${encodeURIComponent(
                      `Re: ${selected.subject}`
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#C99A3D]/45 bg-[#FAF2E1] px-3 py-1.5 text-xs font-semibold text-[#855D19] hover:bg-[#EFE2C6]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDelete(selected.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminInquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center text-sm text-gray-500">
          Loading inquiries...
        </div>
      }
    >
      <InquiriesContent />
    </Suspense>
  );
}
