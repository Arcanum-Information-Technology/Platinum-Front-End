"use client";

import { Suspense } from "react";
import { InquiriesView } from "@/components/admin/inquiries/InquiriesView";

export default function AdminCateringInquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center text-sm text-gray-500">
          Loading catering inquiries...
        </div>
      }
    >
      <InquiriesView
        fixedType="catering"
        title="Catering Inquiries"
        subtitle="Review and manage event and corporate catering requests."
        deleteTitle="Delete Catering Inquiry"
        deleteDescription="Are you sure you want to delete this catering inquiry? This action cannot be undone."
      />
    </Suspense>
  );
}
