"use client";

import { Suspense } from "react";
import { InquiriesView } from "@/components/admin/inquiries/InquiriesView";

export default function AdminContactMessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#E6DFD3] bg-white p-10 text-center text-sm text-gray-500">
          Loading contact messages...
        </div>
      }
    >
      <InquiriesView
        fixedType="contact"
        title="Contact Messages"
        subtitle="Review and respond to direct corporate and general enquiries."
        deleteTitle="Delete Contact Message"
        deleteDescription="Are you sure you want to delete this contact message? This action cannot be undone."
      />
    </Suspense>
  );
}
