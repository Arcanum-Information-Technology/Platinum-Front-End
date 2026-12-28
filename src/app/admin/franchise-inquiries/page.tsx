"use client";

import { Suspense } from "react";
import { InquiriesView } from "@/components/admin/inquiries/InquiriesView";

export default function AdminFranchiseInquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center text-sm text-gray-500">
          Loading franchise inquiries...
        </div>
      }
    >
      <InquiriesView
        fixedType="franchise"
        title="Franchise Inquiries"
        subtitle="Review and manage incoming franchise partnership applications."
        deleteTitle="Delete Franchise Inquiry"
        deleteDescription="Are you sure you want to delete this franchise inquiry? This action cannot be undone."
      />
    </Suspense>
  );
}
