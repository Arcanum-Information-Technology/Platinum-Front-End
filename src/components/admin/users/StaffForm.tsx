"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Save } from "lucide-react";
import type { RoleOption, StaffUser } from "@/lib/api";
import {
  EDITOR_INPUT_CLASS,
  EDITOR_LABEL_CLASS,
  EditorCard,
} from "@/components/admin/editors/EditorFields";

interface StaffFormProps {
  mode: "create" | "edit";
  initial?: StaffUser;
  roles: RoleOption[];
  isSelf?: boolean;
  canAssignSuperAdmin?: boolean;
  onSubmit: (data: {
    name: string;
    email: string;
    password: string;
    roleId: number;
    isActive: boolean;
  }) => Promise<void>;
}

export function StaffForm({
  mode,
  initial,
  roles,
  isSelf = false,
  canAssignSuperAdmin = false,
  onSubmit,
}: StaffFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [roleId, setRoleId] = useState<number>(
    initial?.roleId ?? roles.find((r) => r.name !== "Super Admin")?.id ?? roles[0]?.id ?? 1
  );
  const [isActive, setIsActive] = useState<boolean>(initial?.isActive ?? true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (mode === "create" && password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password && password.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      await onSubmit({ name, email, password, roleId: Number(roleId), isActive });
      setSuccess(true);
    } catch (err) {
      setError((err as Error).message || "Could not save staff account.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/users"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#855D19] hover:text-[#9C7024]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Staff &amp; Users
        </Link>
      </div>

      <EditorCard title={mode === "create" ? "Create Staff Account" : "Edit Staff Account"}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={EDITOR_LABEL_CLASS}>Full Name *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className={EDITOR_INPUT_CLASS} />
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>Email Address *</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={EDITOR_INPUT_CLASS} />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className={EDITOR_LABEL_CLASS}>
                {mode === "create" ? "Password * (min 8 chars)" : "New Password (optional)"}
              </label>
              <button
                type="button"
                onClick={() => setShowPw((p) => !p)}
                className="text-xs text-[#855D19] cursor-pointer"
              >
                {showPw ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
            <input
              required={mode === "create"}
              type={showPw ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={EDITOR_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>Confirm Password</label>
            <input
              required={mode === "create" || Boolean(password)}
              type={showPw ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={EDITOR_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>Assigned Role *</label>
            <select
              value={roleId}
              disabled={isSelf && !canAssignSuperAdmin}
              onChange={(e) => setRoleId(Number(e.target.value))}
              className={EDITOR_INPUT_CLASS}
            >
              {roles
                .filter((r) => canAssignSuperAdmin || r.name !== "Super Admin")
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>Account Status</label>
            <select
              value={isActive ? "active" : "suspended"}
              disabled={isSelf}
              onChange={(e) => setIsActive(e.target.value === "active")}
              className={EDITOR_INPUT_CLASS}
            >
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
        {success && (
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> Staff account saved successfully!
          </p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Link
            href="/admin/users"
            className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#9C7024] px-5 py-2 text-xs font-semibold text-white hover:bg-[#825B1A] disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : mode === "create" ? "Create Staff Account" : "Save Changes"}
          </button>
        </div>
      </EditorCard>
    </form>
  );
}
