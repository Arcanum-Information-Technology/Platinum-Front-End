"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Eye, EyeOff, KeyRound } from "lucide-react";
import { changeAdminPasswordApi } from "@/lib/api";
import {
  EDITOR_INPUT_CLASS,
  EDITOR_LABEL_CLASS,
  EditorCard,
} from "@/components/admin/editors/EditorFields";

export function SecurityPasswordCard() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaved(false);

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      await changeAdminPasswordApi(currentPassword, newPassword);
      setSaved(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError((err as Error).message || "Could not update password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <EditorCard title="2. Admin Security (Change Password)">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-600">
              Update the password for your currently signed-in admin account.
            </p>
            <button
              type="button"
              onClick={() => setShowPasswords((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#855D19] hover:text-[#9C7024] cursor-pointer"
            >
              {showPasswords ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> Hide
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" /> Show
                </>
              )}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={EDITOR_LABEL_CLASS}>Current Password *</label>
              <input
                required
                type={showPasswords ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className={EDITOR_LABEL_CLASS}>New Password *</label>
              <input
                required
                type={showPasswords ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className={EDITOR_LABEL_CLASS}>Confirm New Password *</label>
              <input
                required
                type={showPasswords ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
          </div>

          {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

          <div className="flex items-center justify-between pt-2">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Password updated successfully
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#9C7024] px-4 py-2 text-xs font-semibold text-white hover:bg-[#825B1A] disabled:opacity-60 cursor-pointer"
            >
              <KeyRound className="h-3.5 w-3.5" />
              {saving ? "Updating..." : "Update Password"}
            </button>
          </div>
        </div>
      </EditorCard>
    </form>
  );
}
