import { getActiveServices } from "@/actions/services";
import { getSettings } from "@/actions/settings";
import HomePageClient from "@/components/HomePageClient";

export default async function HomePage() {
  let services: {
    id: string;
    name: string;
    description: string | null;
    duration: number;
    price: number | null;
  }[] = [];
  let settings: Record<string, string> = {};

  try {
    [services, settings] = await Promise.all([
      getActiveServices(),
      getSettings(),
    ]);
  } catch {
    // Database not connected yet
  }

  return (
    <HomePageClient services={services} settings={settings} />
  );
}
