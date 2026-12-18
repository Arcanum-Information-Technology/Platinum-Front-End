"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Save } from "lucide-react";
import {
  EMPTY_CORPORATE_PROFILE,
  type CorporateProfile,
} from "@/lib/adminTypes";
import { fetchCorporateProfile, updateCorporateProfileApi } from "@/lib/api";
import { EditorCard, EditorInput } from "@/components/admin/editors/EditorFields";

export function OperationsSettingsCard() {
  const [profile, setProfile] = useState<CorporateProfile>(
    EMPTY_CORPORATE_PROFILE
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCorporateProfile()
      .then((data) => {
        if (data) setProfile(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const updated = await updateCorporateProfileApi(profile);
      setProfile(updated);
      setSaved(true);
      window.dispatchEvent(new Event("corporate-settings-updated"));
    } catch {
      setError("Could not save operations settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave}>
      <EditorCard title="1. Operations & Reservations Status">
        {loading ? (
          <p className="text-sm text-gray-500 py-4">Loading settings...</p>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4">
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Live &amp; Accepting Bookings
                </p>
                <p className="text-xs text-gray-600">
                  Controls the status indicator in the admin topbar and table reservation availability.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setProfile((prev) => ({
                    ...prev,
                    isLiveAcceptingBookings: !prev.isLiveAcceptingBookings,
                  }))
                }
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer shrink-0 border ${
                  profile.isLiveAcceptingBookings
                    ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                    : "bg-amber-50 text-amber-800 border-amber-300"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    profile.isLiveAcceptingBookings
                      ? "bg-emerald-600"
                      : "bg-amber-500"
                  }`}
                />
                {profile.isLiveAcceptingBookings ? "Live" : "Paused"}
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <EditorInput
                label="Default Concierge Email *"
                type="email"
                value={profile.conciergeEmail}
                onChange={(v) =>
                  setProfile((prev) => ({ ...prev, conciergeEmail: v }))
                }
              />
              <EditorInput
                label="Default Concierge Phone *"
                value={profile.telephone}
                onChange={(v) =>
                  setProfile((prev) => ({ ...prev, telephone: v }))
                }
              />
            </div>

            {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

            <div className="flex items-center justify-between pt-2">
              {saved ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Operations settings saved
                </span>
              ) : (
                <span />
              )}
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#9C7024] px-4 py-2 text-xs font-semibold text-white hover:bg-[#825B1A] disabled:opacity-60 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? "Saving..." : "Save Operations"}
              </button>
            </div>
          </div>
        )}
      </EditorCard>
    </form>
  );
}
