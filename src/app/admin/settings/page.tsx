import { getSettings } from "@/actions/settings";
import SettingsPageClient from "@/components/SettingsPageClient";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  let settings: Record<string, string> = {};

  try {
    settings = await getSettings();
  } catch {
    // Use empty defaults
  }

  return <SettingsPageClient initialSettings={settings} />;
}
