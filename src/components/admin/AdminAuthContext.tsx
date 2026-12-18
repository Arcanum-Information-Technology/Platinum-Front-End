"use client";

import { createContext, useContext } from "react";
import type { AdminUser } from "@/lib/api";

const AdminAuthContext = createContext<AdminUser | null>(null);

export const AdminAuthProvider = AdminAuthContext.Provider;

export function useAdminAuth(): AdminUser | null {
  return useContext(AdminAuthContext);
}
