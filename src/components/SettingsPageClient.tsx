"use client";

import { useState } from "react";
import { updateSettings } from "@/actions/settings";

export default function SettingsPageClient({
  initialSettings,
}: {
  initialSettings: Record<string, string>;
}) {
  const [settings, setSettings] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      await updateSettings(settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      setError("Failed to save settings. Please try again.");
    }
    setSaving(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

      <div className="card p-6 space-y-5 max-w-xl">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Clinic Name</label>
          <input
            type="text"
            value={settings.clinic_name || ""}
            onChange={(e) => handleChange("clinic_name", e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            value={settings.clinic_phone || ""}
            onChange={(e) => handleChange("clinic_phone", e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={settings.clinic_email || ""}
            onChange={(e) => handleChange("clinic_email", e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <input
            type="text"
            value={settings.clinic_address || ""}
            onChange={(e) => handleChange("clinic_address", e.target.value)}
            className="input-field"
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button onClick={handleSave} disabled={saving} className="btn-primary">
            {saving ? "Saving..." : "Save Settings"}
          </button>
          {saved && <span className="text-sm text-emerald-600 font-medium">Saved!</span>}
          {error && <span className="text-sm text-red-600 font-medium">{error}</span>}
        </div>
      </div>
    </div>
  );
}
