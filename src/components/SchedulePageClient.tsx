"use client";

import { useState } from "react";
import { updateSettings } from "@/actions/settings";

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

type DaySchedule = {
  open: string;
  close: string;
  isOpen: boolean;
};

type Hours = Record<string, DaySchedule>;

export default function SchedulePageClient({
  initialHours,
}: {
  initialHours: Hours;
}) {
  const [hours, setHours] = useState<Hours>(initialHours);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      await updateSettings({ clinic_hours: JSON.stringify(hours) });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      setError("Failed to save schedule. Please try again.");
    }
    setSaving(false);
  };

  const updateDay = (day: string, field: keyof DaySchedule, value: string | boolean) => {
    setHours((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Clinic Schedule</h1>

      <div className="card p-6">
        <div className="space-y-4">
          {DAYS.map((day) => (
            <div
              key={day}
              className={`flex items-center gap-4 p-3 rounded-lg ${
                hours[day]?.isOpen ? "bg-gray-50" : "bg-gray-50 opacity-60"
              }`}
            >
              <div className="w-28">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hours[day]?.isOpen ?? false}
                    onChange={(e) => updateDay(day, "isOpen", e.target.checked)}
                    className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="text-sm font-medium text-gray-700 capitalize">{day}</span>
                </label>
              </div>

              {hours[day]?.isOpen ? (
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={hours[day]?.open || "08:00"}
                    onChange={(e) => updateDay(day, "open", e.target.value)}
                    className="input-field w-32"
                  />
                  <span className="text-gray-400">to</span>
                  <input
                    type="time"
                    value={hours[day]?.close || "17:00"}
                    onChange={(e) => updateDay(day, "close", e.target.value)}
                    className="input-field w-32"
                  />
                </div>
              ) : (
                <span className="text-sm text-gray-400">Closed</span>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-100">
          <button onClick={handleSave} disabled={saving} className="btn-primary">
            {saving ? "Saving..." : "Save Schedule"}
          </button>
          {saved && <span className="text-sm text-emerald-600 font-medium">Saved!</span>}
          {error && <span className="text-sm text-red-600 font-medium">{error}</span>}
        </div>
      </div>
    </div>
  );
}
