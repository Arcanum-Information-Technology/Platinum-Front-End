import { Suspense } from "react";
import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Corporate CMS | Platinum Hospitality Admin",
  description: "Admin panel for Platinum Hospitality Management.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0D12]" />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
