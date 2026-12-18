export interface DayScheduleRow {
  day: string;
  startTime: string;
  endTime: string;
}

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
  openingHours: Array<{ day: string; hours: string }>
): DayScheduleRow[] {
  return openingHours.map((item) => {
    const raw = item.hours.trim();
    const [sStart = "", sEnd = ""] = raw.split(/[–-]/);

    return {
      day: item.day,
      startTime: to24h(sStart) || "09:00",
      endTime: to24h(sEnd) || "22:00",
    };
  });
}

export function formatScheduleRow(row: DayScheduleRow): {
  day: string;
  hours: string;
} {
  const hours =
    row.startTime && row.endTime
      ? `${to12h(row.startTime)} – ${to12h(row.endTime)}`
      : "09:00 AM – 10:00 PM";
  return { day: row.day, hours };
}
