"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Globe, MapPin, Save, Sparkles } from "lucide-react";
import {
  EMPTY_CORPORATE_PROFILE,
  type CorporateProfile,
} from "@/lib/adminTypes";
import {
  fetchCorporateProfile,
  updateCorporateProfileApi,
} from "@/lib/api";

export default function CorporateOverviewPage() {
  const [profile, setProfile] = useState<CorporateProfile>(
    EMPTY_CORPORATE_PROFILE
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchCorporateProfile()
      .then((data) => {
        if (data) setProfile(data);
        else setErrorMsg("Could not load corporate profile from backend.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = <K extends keyof CorporateProfile>(
    key: K,
    value: CorporateProfile[K]
  ) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
    if (savedToast) setSavedToast(false);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const updated = await updateCorporateProfileApi(profile);
      setProfile(updated);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {
      setErrorMsg("Could not reach backend API (port 5000).");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#C99A3D] focus:ring-2 focus:ring-[#C99A3D]/20 transition-all";

  const labelClass =
    "block text-xs font-bold uppercase tracking-[0.08em] text-gray-700";

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
            Brands &amp; Portfolio
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
            Restaurant Profile &amp; Location
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage core corporate identity, address, phone, and geo coordinates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {errorMsg && (
            <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700">
              {errorMsg}
            </span>
          )}
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Saved to MySQL
            </span>
          )}
          <button
            type="submit"
            disabled={saving || loading}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C99A3D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9C7024] disabled:opacity-60 transition-colors cursor-pointer shadow-2xs"
          >
            <Save className="h-3.5 w-3.5" />
            {loading ? "Loading..." : saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Improved 2-Column Workspace */}
      <div className="grid gap-6 lg:grid-cols-3 items-start">
        {/* Main Form Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Contact & Location */}
          <section className="rounded-2xl border border-[#E6DFD3] bg-white p-6 sm:p-7 shadow-2xs">
            <div className="pb-4 border-b border-[#EFEAE0] flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                1. Contact &amp; Location
              </h2>
              <MapPin className="h-4 w-4 text-[#9C7024]" />
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Telephone</label>
                <input
                  type="text"
                  value={profile.telephone}
                  onChange={(e) => handleChange("telephone", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Concierge Email</label>
                <input
                  type="email"
                  value={profile.conciergeEmail}
                  onChange={(e) =>
                    handleChange("conciergeEmail", e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Street Address</label>
                <input
                  type="text"
                  value={profile.streetAddress}
                  onChange={(e) =>
                    handleChange("streetAddress", e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2 grid gap-4 grid-cols-2 sm:grid-cols-4">
                <div>
                  <label className={labelClass}>City</label>
                  <input
                    type="text"
                    value={profile.city}
                    onChange={(e) => handleChange("city", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>State / Region</label>
                  <input
                    type="text"
                    value={profile.stateRegion}
                    onChange={(e) =>
                      handleChange("stateRegion", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Postal Code</label>
                  <input
                    type="text"
                    value={profile.postalCode}
                    onChange={(e) => handleChange("postalCode", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Country</label>
                  <input
                    type="text"
                    value={profile.country}
                    onChange={(e) => handleChange("country", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Latitude (For Schema.org &amp; Maps)
                </label>
                <input
                  type="text"
                  value={profile.latitude}
                  onChange={(e) => handleChange("latitude", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  Longitude (For Schema.org &amp; Maps)
                </label>
                <input
                  type="text"
                  value={profile.longitude}
                  onChange={(e) => handleChange("longitude", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* 2. Identity & Cuisine */}
          <section className="rounded-2xl border border-[#E6DFD3] bg-white p-6 sm:p-7 shadow-2xs">
            <div className="pb-4 border-b border-[#EFEAE0] flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                2. Identity &amp; Cuisine
              </h2>
              <Sparkles className="h-4 w-4 text-[#9C7024]" />
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Price Range Indicator</label>
                <input
                  type="text"
                  value={profile.priceRange}
                  onChange={(e) => handleChange("priceRange", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Cuisine Type</label>
                <input
                  type="text"
                  value={profile.cuisineType}
                  onChange={(e) => handleChange("cuisineType", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Short Tagline Description</label>
                <textarea
                  rows={3}
                  value={profile.tagline}
                  onChange={(e) => handleChange("tagline", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Sticky Right Rail */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                Booking Availability
              </span>
              <button
                type="button"
                onClick={() =>
                  handleChange(
                    "isLiveAcceptingBookings",
                    !profile.isLiveAcceptingBookings
                  )
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  profile.isLiveAcceptingBookings
                    ? "bg-emerald-500"
                    : "bg-stone-300"
                }`}
                aria-label="Toggle booking availability"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                    profile.isLiveAcceptingBookings
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed">
              {profile.isLiveAcceptingBookings
                ? "Public booking widgets are live and accepting reservations."
                : "Public bookings are currently paused."}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 space-y-3 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#9C7024]">
              <Globe className="h-3.5 w-3.5" />
              Live Card Preview
            </div>
            <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 space-y-2">
              <p className="font-serif text-base font-semibold text-[#1A1D24]">
                Platinum Hospitality Management
              </p>
              <p className="text-xs font-medium text-[#9C7024]">
                {profile.cuisineType} • {profile.priceRange}
              </p>
              <p className="text-xs text-stone-600">{profile.streetAddress}</p>
              <p className="text-xs text-stone-500">
                {profile.telephone} • {profile.conciergeEmail}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
}
