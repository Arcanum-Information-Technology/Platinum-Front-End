"use client";

import { Suspense } from "react";
import { InquiriesView } from "@/components/admin/inquiries/InquiriesView";

export default function AdminInquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center text-sm text-gray-500">
          Loading inquiries...
        </div>
      }
    >
      <InquiriesView />
    </Suspense>
  );
}
