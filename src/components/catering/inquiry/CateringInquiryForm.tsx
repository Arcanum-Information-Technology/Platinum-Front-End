"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { FormSubmittedNotice } from "@/components/ui/FormSubmittedNotice";
import {
  CATERING_EVENT_TYPES,
  type CateringEventType,
} from "@/data/cateringServices";
import { createInquiryApi } from "@/lib/api";

const INPUT_CLASS =
  "w-full rounded-xl bg-[#FAF6EE] border border-[#C9A45C]/35 px-4 py-3 text-sm text-[#1A1D24] placeholder:text-[#7A808B] focus:outline-none focus:border-[#9A6F21]";

const LABEL_CLASS =
  "block text-[10.5px] font-semibold tracking-wider uppercase text-[#373D48] mb-1.5";

export default function CateringInquiryForm({
  selectedEventType,
}: {
  selectedEventType?: CateringEventType;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState<CateringEventType>(
    selectedEventType ?? CATERING_EVENT_TYPES[0]
  );
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedEventType) {
      setEventType(selectedEventType);
      setSubmitted(false);
    }
  }, [selectedEventType]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);

    const summaryLines = [
      company.trim() ? `Company: ${company.trim()}` : null,
      `Event Type: ${eventType}`,
      `Event Date: ${eventDate}`,
      `Estimated Guests: ${guestCount}`,
      `Location: ${location}`,
      notes.trim() ? `Additional Requirements: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await createInquiryApi({
        type: "catering",
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: `Catering Quote: ${eventType}`,
        message: summaryLines,
        meta: `${eventType} • ${guestCount} guests • ${eventDate} • ${location}`,
      });
      setSubmitted(true);
      setName("");
      setCompany("");
      setPhone("");
      setEmail("");
      setEventDate("");
      setGuestCount("");
      setLocation("");
      setNotes("");
    } catch (err) {
      setError((err as Error).message || "Could not submit catering enquiry");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <FormSubmittedNotice
        title="Catering Enquiry Received"
        description="Thank you for reaching out to Platinum Hospitality Management. Our catering team will review your event details and respond shortly."
        buttonLabel="Submit Another Enquiry"
        onReset={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="catering-name" className={LABEL_CLASS}>Full Name *</label>
          <input id="catering-name" required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Full Name" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="catering-company" className={LABEL_CLASS}>Company Name (Optional)</label>
          <input id="catering-company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Organization or Entity" className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="catering-phone" className={LABEL_CLASS}>Phone / WhatsApp Number *</label>
          <input id="catering-phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+971 50 XXX XXXX" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="catering-email" className={LABEL_CLASS}>Email Address *</label>
          <input id="catering-email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@organization.ae" className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="catering-type" className={LABEL_CLASS}>Event Type *</label>
          <select id="catering-type" required value={eventType} onChange={(e) => setEventType(e.target.value as CateringEventType)} className={INPUT_CLASS}>
            {CATERING_EVENT_TYPES.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="catering-date" className={LABEL_CLASS}>Event Date *</label>
          <input id="catering-date" required type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="catering-guests" className={LABEL_CLASS}>Estimated Guest Count *</label>
          <input id="catering-guests" required type="number" min={1} value={guestCount} onChange={(e) => setGuestCount(e.target.value)} placeholder="e.g. 120" className={INPUT_CLASS} />
        </div>
        <div>
          <label htmlFor="catering-location" className={LABEL_CLASS}>Event Location *</label>
          <input id="catering-location" required type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Emirate / Venue" className={INPUT_CLASS} />
        </div>
      </div>

      <div>
        <label htmlFor="catering-notes" className={LABEL_CLASS}>Additional Requirements (Optional)</label>
        <textarea id="catering-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Cuisine preferences, dietary notes, or setup style..." className={INPUT_CLASS} />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3.5 rounded-xl bg-gold-gradient text-[#0d121c] text-xs font-bold tracking-[0.14em] uppercase shadow-[0_6px_22px_rgba(204,154,60,0.28)] hover:brightness-105 transition-all inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
      >
        <span>{submitting ? "Submitting..." : "Request My Catering Quote"}</span>
        <ArrowRight className="w-4 h-4 text-[#0d121c]" />
      </button>
    </form>
  );
}
