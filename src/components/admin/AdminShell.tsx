"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import { AdminAuthProvider } from "./AdminAuthContext";
import { fetchCurrentAdmin, type AdminUser } from "@/lib/api";

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setChecking(false);
      return;
    }
    setChecking(true);
    fetchCurrentAdmin().then((u) => {
      if (!u) {
        router.replace("/admin/login");
      } else {
        setUser(u);
      }
      setChecking(false);
    });
  }, [isLoginPage, router]);

  if (isLoginPage) return <>{children}</>;

  if (checking || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5F0] text-sm text-gray-600">
        Checking admin session...
      </div>
    );
  }

  return (
    <AdminAuthProvider value={user}>
      <div className="flex min-h-screen bg-[#F7F5F0] text-[#1A1D24]">
        <AdminSidebar
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />
        <div className="flex flex-1 flex-col min-w-0">
          <AdminTopbar
            user={user}
            onOpenMobileMenu={() => setMobileOpen(true)}
          />
          <main className="flex-1 min-w-0 overflow-x-clip px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>
        </div>
      </div>
    </AdminAuthProvider>
  );
}
