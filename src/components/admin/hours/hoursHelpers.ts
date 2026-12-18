export interface DayScheduleRow {
  day: string;
  closed: boolean;
  slot1Start: string;
  slot1End: string;
  slot2Start: string;
  slot2End: string;
  note: string;
}

const DEFAULT_NOTES: Record<string, string> = {
  Monday: "Breakfast, Lunch & Corporate Dining",
  Tuesday: "All Day Dining & Afternoon Tea",
  Wednesday: "Bistro & Terrace Service",
  Thursday: "Extended Dinner & Lounge",
  Friday: "Friday Brunch & Evening Service",
  Saturday: "Weekend Celebration & Late Dining",
  Sunday: "Family Dining & Patisserie High Tea",
};

function to24h(timeStr: string): string {
  const m = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!m) return "";
  let h = Number(m[1]);
  const min = m[2];
  const mer = m[3]?.toUpperCase();
  if (mer === "PM" && h < 12) h += 12;
  if (mer === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}

function to12h(time24: string): string {
  const [hStr, mStr] = time24.split(":");
  if (!hStr || !mStr) return "";
  const h = Number(hStr);
  const mer = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, "0")}:${mStr} ${mer}`;
}

export function parseOpeningHoursToRows(
  openingHours: Array<{ day: string; hours: string; note?: string }>
): DayScheduleRow[] {
  return openingHours.map((item) => {
    const raw = item.hours.trim();
    if (/^closed$/i.test(raw)) {
      return {
        day: item.day,
        closed: true,
        slot1Start: "09:00",
        slot1End: "19:00",
        slot2Start: "",
        slot2End: "",
        note: item.note ?? DEFAULT_NOTES[item.day] ?? "",
      };
    }

    const parts = raw.split(",").map((s) => s.trim());
    const [s1Start = "", s1End = ""] = (parts[0] ?? "").split(/[–-]/);
    const [s2Start = "", s2End = ""] = (parts[1] ?? "").split(/[–-]/);

    return {
      day: item.day,
      closed: false,
      slot1Start: to24h(s1Start) || "09:00",
      slot1End: to24h(s1End) || "22:00",
      slot2Start: to24h(s2Start),
      slot2End: to24h(s2End),
      note: item.note ?? DEFAULT_NOTES[item.day] ?? "",
    };
  });
}

export function formatScheduleRow(row: DayScheduleRow): {
  day: string;
  hours: string;
  note: string;
} {
  if (row.closed) {
    return { day: row.day, hours: "Closed", note: row.note };
  }
  const slot1 =
    row.slot1Start && row.slot1End
      ? `${to12h(row.slot1Start)} – ${to12h(row.slot1End)}`
      : "09:00 AM – 10:00 PM";
  const slot2 =
    row.slot2Start && row.slot2End
      ? `, ${to12h(row.slot2Start)} – ${to12h(row.slot2End)}`
      : "";
  return { day: row.day, hours: `${slot1}${slot2}`, note: row.note };
}
