"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, MessageSquare, Phone, Search, Trash2, X } from "lucide-react";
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

const TABS: Array<{ key: "all" | InquiryType; label: string }> = [
  { key: "all", label: "All" },
  { key: "franchise", label: "Franchise" },
  { key: "catering", label: "Catering" },
  { key: "contact", label: "Contact" },
];

const GENERAL_STATUS_OPTIONS: Array<{ value: InquiryStatus; label: string }> = [
  { value: "new", label: "New" },
  { value: "in_review", label: "In Review" },
  { value: "responded", label: "Responded" },
];

const FRANCHISE_STAGE_OPTIONS: Array<{ value: InquiryStatus; label: string }> = [
  { value: "new", label: "New" },
  { value: "in_review", label: "Under Review" },
  { value: "discovery_call", label: "Discovery Call" },
  { value: "approved", label: "Approved" },
  { value: "declined", label: "Declined" },
];

const CONTACT_STATUS_OPTIONS: Array<{ value: InquiryStatus; label: string }> = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "resolved", label: "Resolved" },
  { value: "archived", label: "Archived" },
];

function getStatusOptions(type: InquiryType, currentStatus?: InquiryStatus) {
  const base =
    type === "franchise"
      ? FRANCHISE_STAGE_OPTIONS
      : type === "contact"
      ? CONTACT_STATUS_OPTIONS
      : GENERAL_STATUS_OPTIONS;

  if (currentStatus && !base.some((o) => o.value === currentStatus)) {
    return [
      ...base,
      {
        value: currentStatus,
        label: currentStatus
          .replace("_", " ")
          .replace(/\b\w/g, (c) => c.toUpperCase()),
      },
    ];
  }
  return base;
}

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
    if (
      initialTab &&
      ["franchise", "catering", "contact"].includes(initialTab)
    ) {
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
      window.dispatchEvent(new Event("admin-counts-updated"));
    } catch {
      // Keep UI state if request fails
    }
  };

  const handleDelete = async (id: string) => {
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    if (selected?.id === id) setSelected(null);
    try {
      await deleteInquiryApi(id);
      window.dispatchEvent(new Event("admin-counts-updated"));
    } catch {
      // Ignore if already deleted
    }
  };

  const counts = useMemo(() => {
    return {
      all: inquiries.length,
      franchise: inquiries.filter((i) => i.type === "franchise").length,
      catering: inquiries.filter((i) => i.type === "catering").length,
      contact: inquiries.filter((i) => i.type === "contact").length,
    };
  }, [inquiries]);

  const filtered = useMemo(() => {
    return inquiries.filter((inq) => {
      const matchesTab = activeTab === "all" || inq.type === activeTab;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        inq.name.toLowerCase().includes(q) ||
        inq.subject.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.phone.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [inquiries, activeTab, search]);

  return (
    <div className="space-y-6">
      {/* Header + Category Filter Pills */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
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

        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? "bg-[#D4AF37] text-gray-950 shadow-xs font-bold"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {tab.label} ({counts[tab.key]})
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-2xs">
        <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2 text-sm text-gray-900 sm:w-80 focus-within:border-[#C99A3D] focus-within:bg-white">
          <Search className="h-4 w-4 text-gray-500 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, or subject..."
            className="w-full bg-transparent outline-none placeholder:text-gray-500 text-sm"
          />
        </div>
      </div>

      {/* Structured Table (Spacious Layout) */}
      <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EFEAE0] bg-[#FAF8F4] text-xs font-bold uppercase tracking-[0.08em] text-gray-600">
              <tr>
                <th className="px-6 py-4">Sender</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Subject &amp; Details</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EDE4]">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-14 text-center text-sm text-gray-500"
                  >
                    Loading inquiries from MySQL...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-14 text-center">
                    <div className="flex flex-col items-center gap-2 text-gray-500">
                      <MessageSquare className="h-7 w-7 text-gray-400" />
                      <p className="text-sm font-medium">
                        No inquiries found in this category.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((inq) => (
                  <tr
                    key={inq.id}
                    className="hover:bg-[#FAF8F4]/70 transition-colors"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                            inq.status === "new"
                              ? "bg-[#D4AF37]"
                              : inq.status === "responded"
                              ? "bg-emerald-500"
                              : "bg-sky-500"
                          }`}
                        />
                        <div>
                          <p className="font-semibold text-gray-900">
                            {inq.name}
                          </p>
                          <p className="mt-0.5 text-xs text-gray-600">
                            <a
                              href={`mailto:${inq.email}?subject=${encodeURIComponent(
                                `Re: ${inq.subject}`
                              )}`}
                              className="text-[#855D19] hover:underline"
                            >
                              {inq.email}
                            </a>
                            {inq.phone && (
                              <>
                                {" "}
                                •{" "}
                                <a
                                  href={`tel:${inq.phone}`}
                                  className="text-[#855D19] hover:underline"
                                >
                                  {inq.phone}
                                </a>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="inline-flex items-center rounded-full border border-[#C99A3D]/40 bg-[#FAF2E1] px-3 py-1 text-xs font-semibold capitalize text-[#855D19]">
                        {inq.type}
                      </span>
                    </td>

                    <td className="px-6 py-5 max-w-sm">
                      <p className="font-medium text-gray-900 line-clamp-1">
                        {inq.subject}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500 line-clamp-1">
                        {inq.message}
                      </p>
                    </td>

                    <td className="px-6 py-5 text-xs text-gray-600 whitespace-nowrap">
                      {inq.createdAt}
                    </td>

                    <td className="px-6 py-5">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleStatusChange(
                            inq.id,
                            e.target.value as InquiryStatus
                          )
                        }
                        className="rounded-lg border border-gray-300 bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-semibold text-gray-800 outline-none focus:border-[#C99A3D] focus:bg-white cursor-pointer"
                      >
                        {getStatusOptions(inq.type, inq.status).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-6 py-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelected(inq)}
                          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 hover:border-[#C99A3D] hover:text-[#855D19] cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(inq.id)}
                          className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                          title="Delete inquiry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/35 backdrop-blur-xs">
          <div className="h-full w-full max-w-lg overflow-y-auto border-l border-[#E6DFD3] bg-white p-6 sm:p-7 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#EFEAE0] pb-4">
              <div>
                <span className="rounded-full bg-[#FAF2E1] border border-[#C99A3D]/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#855D19]">
                  {selected.type}
                </span>
                <h3 className="mt-2 text-lg font-bold text-gray-900">
                  {selected.subject}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">{selected.id}</p>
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
                  className="inline-flex items-center gap-1.5 font-medium text-[#855D19] underline hover:text-[#9C7024]"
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

            <div className="pt-4 border-t border-[#EFEAE0] space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Update Status
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  {getStatusOptions(selected.type).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleStatusChange(selected.id, opt.value)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer border ${
                        selected.status === opt.value
                          ? "bg-[#9C7024] text-white border-[#9C7024]"
                          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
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
