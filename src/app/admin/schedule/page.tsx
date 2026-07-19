import { getSettings } from "@/actions/settings";
import SchedulePageClient from "@/components/SchedulePageClient";

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

function getDefaultHours() {
  const defaults: Record<string, { open: string; close: string; isOpen: boolean }> = {};
  for (const day of DAYS) {
    defaults[day] = {
      open: day === "saturday" ? "09:00" : day === "sunday" ? "00:00" : "08:00",
      close:
        day === "friday"
          ? "16:00"
          : day === "saturday"
          ? "13:00"
          : day === "sunday"
          ? "00:00"
          : "17:00",
      isOpen: day !== "sunday",
    };
  }
  return defaults;
}

export const dynamic = "force-dynamic";

export default async function SchedulePage() {
  let hours = getDefaultHours();

  try {
    const settings = await getSettings();
    if (settings.clinic_hours) {
      hours = JSON.parse(settings.clinic_hours);
    }
  } catch {
    // Use defaults
  }

  return <SchedulePageClient initialHours={hours} />;
}
