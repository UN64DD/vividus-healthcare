import { getActiveServices } from "@/actions/services";
import { getSettings } from "@/actions/settings";
import BookingForm from "@/components/BookingForm";

export const dynamic = "force-dynamic";

export default async function BookPage() {
  let services: {
    id: string;
    name: string;
    description: string | null;
    duration: number;
    price: number | null;
  }[] = [];
  let settings: Record<string, string> = {};

  try {
    [services, settings] = await Promise.all([getActiveServices(), getSettings()]);
  } catch {
    // Database not available yet
  }

  return <BookingForm initialServices={services} initialSettings={settings} />;
}
