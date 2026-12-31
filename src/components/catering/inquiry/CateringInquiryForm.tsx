"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Building2,
  Calendar,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";
import { FormSubmittedNotice } from "@/components/ui/FormSubmittedNotice";
import {
  CATERING_EVENT_TYPES,
  type CateringEventType,
} from "@/data/cateringServices";
import { createInquiryApi } from "@/lib/api";

const INPUT_CLASS =
  "w-full rounded-lg bg-white border border-[#E5DAC8] px-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#7A808B] focus:outline-none focus:border-[#9A6F21] transition-colors";

const ICON_INPUT_CLASS =
  "w-full rounded-lg bg-white border border-[#E5DAC8] pl-9 pr-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#7A808B] focus:outline-none focus:border-[#9A6F21] transition-colors";

const LABEL_CLASS = "block text-xs font-semibold text-[#1A1D24] mb-1.5";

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
      eventDate ? `Event Date: ${eventDate}` : "Event Date: Flexible / TBD",
      guestCount ? `Estimated Guests: ${guestCount}` : "Estimated Guests: TBD",
      location.trim() ? `Location: ${location.trim()}` : "Location: TBD",
      notes.trim() ? `Additional Requirements: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const metaParts = [
      eventType,
      guestCount ? `${guestCount} guests` : null,
      eventDate || null,
      location.trim() || null,
    ].filter(Boolean);

    try {
      await createInquiryApi({
        type: "catering",
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: `Catering Quote: ${eventType}`,
        message: summaryLines,
        meta: metaParts.join(" • "),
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
        <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="catering-name" className={LABEL_CLASS}>Full Name *</label>
          <div className="relative">
            <User className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input id="catering-name" required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Full Name" className={ICON_INPUT_CLASS} />
          </div>
        </div>
        <div>
          <label htmlFor="catering-company" className={LABEL_CLASS}>Company Name (Optional)</label>
          <div className="relative">
            <Building2 className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input id="catering-company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Organization or Entity" className={ICON_INPUT_CLASS} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="catering-phone" className={LABEL_CLASS}>Phone / WhatsApp Number *</label>
          <div className="relative">
            <Phone className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input id="catering-phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+971 50 XXX XXXX" className={ICON_INPUT_CLASS} />
          </div>
        </div>
        <div>
          <label htmlFor="catering-email" className={LABEL_CLASS}>Email Address *</label>
          <div className="relative">
            <Mail className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input id="catering-email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@organization.ae" className={ICON_INPUT_CLASS} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="catering-type" className={LABEL_CLASS}>Event Type *</label>
          <div className="relative">
            <Layers className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select id="catering-type" required value={eventType} onChange={(e) => setEventType(e.target.value as CateringEventType)} className={ICON_INPUT_CLASS}>
              {CATERING_EVENT_TYPES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="catering-date" className={LABEL_CLASS}>Event Date</label>
          <div className="relative">
            <Calendar className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input id="catering-date" type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className={ICON_INPUT_CLASS} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="catering-guests" className={LABEL_CLASS}>Estimated Guest Count</label>
          <div className="relative">
            <Users className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input id="catering-guests" type="number" min={1} value={guestCount} onChange={(e) => setGuestCount(e.target.value)} placeholder="e.g. 120" className={ICON_INPUT_CLASS} />
          </div>
        </div>
        <div>
          <label htmlFor="catering-location" className={LABEL_CLASS}>Event Location</label>
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input id="catering-location" type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Emirate / Venue" className={ICON_INPUT_CLASS} />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="catering-notes" className={LABEL_CLASS}>Additional Requirements (Optional)</label>
        <div className="relative">
          <MessageSquare className="w-3.5 h-3.5 text-[#9A6F21] absolute left-3 top-3.5 pointer-events-none" />
          <textarea id="catering-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Cuisine preferences, dietary notes, or service style..." className="w-full rounded-lg bg-white border border-[#E5DAC8] pl-9 pr-3.5 py-2.5 text-sm text-[#1A1D24] placeholder:text-[#7A808B] focus:outline-none focus:border-[#9A6F21] transition-colors" />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group w-full py-3.5 rounded-full bg-gold-gradient text-[#1C1915] text-sm font-semibold tracking-wide hover:brightness-105 transition-all inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
      >
        <span>{submitting ? "Sending Enquiry..." : "Request My Catering Quote"}</span>
        <ArrowRight className="w-4 h-4 text-[#1C1915] group-hover:translate-x-1 transition-transform duration-200" />
      </button>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#5A606B] text-center leading-relaxed pt-1">
        <ShieldCheck className="w-3.5 h-3.5 text-[#9A6F21] shrink-0" />
        <span>
          Your event details are kept confidential and used solely to prepare
          your catering quotation.
        </span>
      </p>
    </form>
  );
}
