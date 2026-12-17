import type {
  AdminInquiry,
  InquiryStatus,
  InquiryType,
} from "@/lib/adminTypes";
import { API_URL } from "./config";

interface ApiInquiryRecord {
  code: string;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  meta?: string | null;
  status: InquiryStatus;
  createdAt: string;
}

export async function fetchInquiries(): Promise<AdminInquiry[]> {
  try {
    const res = await fetch(`${API_URL}/api/inquiries`, {
      cache: "no-store",
      credentials: "include",
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as ApiInquiryRecord[];
    return rows.map((r) => ({
      id: r.code,
      type: r.type,
      name: r.name,
      email: r.email,
      phone: r.phone,
      subject: r.subject,
      message: r.message,
      meta: r.meta ?? "",
      status: r.status,
      createdAt: new Date(r.createdAt).toLocaleDateString(),
    }));
  } catch {
    return [];
  }
}

export async function updateInquiryStatusApi(
  code: string,
  status: InquiryStatus
): Promise<void> {
  const res = await fetch(`${API_URL}/api/inquiries/${code}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Failed to update inquiry status");
}

export async function createInquiryApi(payload: {
  type: InquiryType;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message?: string;
  meta?: string;
}): Promise<void> {
  const res = await fetch(`${API_URL}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to submit inquiry");
}

export async function deleteInquiryApi(code: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/inquiries/${code}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete inquiry");
}
