"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createAppointment } from "@/actions/appointments";

type Service = {
  id: string;
  name: string;
  description: string | null;
  duration: number;
  price: number | null;
};

type Settings = Record<string, string>;

function generateTimeSlots(open: string, close: string, duration: number) {
  const slots: string[] = [];
  const [oH, oM] = open.split(":").map(Number);
  const [cH, cM] = close.split(":").map(Number);
  let current = oH * 60 + oM;
  const end = cH * 60 + cM;

  while (current + duration <= end) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    slots.push(`${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`);
    current += 30;
  }
  return slots;
}

function formatSlotTime(slot: string) {
  const [h, m] = slot.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${m.toString().padStart(2, "0")} ${period}`;
}

export default function BookingForm({
  initialServices,
  initialSettings,
}: {
  initialServices: Service[];
  initialSettings: Settings;
}) {
  const router = useRouter();
  const [services] = useState(initialServices);
  const [settings] = useState(initialSettings);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    serviceId: "",
    date: "",
    time: "",
    notes: "",
  });

  const selectedService = services.find((s) => s.id === form.serviceId);
  const clinicHours: Record<string, { open: string; close: string; isOpen: boolean }> =
    settings.clinic_hours ? JSON.parse(settings.clinic_hours) : {};

  const selectedDate = form.date ? new Date(form.date + "T00:00:00") : null;
  const dayName = selectedDate
    ? selectedDate.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase()
    : "";
  const dayHours = clinicHours[dayName];
  const timeSlots =
    dayHours?.isOpen && selectedService
      ? generateTimeSlots(dayHours.open, dayHours.close, selectedService.duration)
      : [];

  const minDate = new Date().toISOString().split("T")[0];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!form.serviceId) {
        setError("Please select a service");
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!form.date || !form.time) {
        setError("Please select a date and time");
        return;
      }
      setStep(3);
      return;
    }

    if (!form.firstName || !form.lastName || !form.phone) {
      setError("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const result = await createAppointment(form);
      router.push(`/book/confirmation?ref=${result.bookingRef}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 md:py-20">
      <div className="text-center mb-10">
        <p className="mono-caption text-olive-branch mb-4">
          [ Book an appointment ]
        </p>
        <h1 className="text-heading font-display text-ink mb-3">
          Schedule Your Visit
        </h1>
        <p className="text-body text-ink/70">
          Follow the steps below to schedule your assessment.
        </p>
      </div>

      <div className="flex items-center justify-center mb-10">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center mono-caption ${
                step >= s
                  ? "bg-ink text-paper"
                  : "bg-paper text-ink/40 border border-ink/30"
              }`}
            >
              {s}
            </div>
            {s < 3 && (
              <div
                className={`w-12 h-px ${step > s ? "bg-ink" : "bg-ink/20"}`}
              />
            )}
          </div>
        ))}
      </div>

      {services.length === 0 ? (
        <div className="card-until p-10 text-center">
          <p className="mono-caption text-olive-branch mb-4">[ Unavailable ]</p>
          <h2 className="text-subheading font-display text-ink mb-2">
            No Services Available
          </h2>
          <p className="text-body text-ink/70">
            There are no services available for booking at this time. Please
            contact the clinic directly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card-until p-6 md:p-10">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-subheading font-display text-ink mb-5">
                Select Service
              </h2>
              <div className="space-y-3">
                {services.map((service) => (
                  <label
                    key={service.id}
                    className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-colors ${
                      form.serviceId === service.id
                        ? "border-ink bg-parchment"
                        : "border-ink/20 hover:border-ink/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="serviceId"
                      value={service.id}
                      checked={form.serviceId === service.id}
                      onChange={handleChange}
                      className="mt-1 accent-olive-branch"
                    />
                    <div className="flex-1">
                      <div className="text-subheading font-display text-ink">
                        {service.name}
                      </div>
                      {service.description && (
                        <div className="text-body-sm text-ink/70 mt-1">
                          {service.description}
                        </div>
                      )}
                      <div className="flex gap-4 mt-2 mono-caption text-olive-branch">
                        <span>{service.duration} min</span>
                        {service.price != null && <span>${service.price}</span>}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-subheading font-display text-ink mb-5">
                Select Date & Time
              </h2>
              <div>
                <label className="block mono-caption text-ink mb-2">Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  min={minDate}
                  onChange={handleChange}
                  className="input-until"
                />
              </div>
              {form.date && (
                <div>
                  <label className="block mono-caption text-ink mb-2">Time</label>
                  {!dayHours?.isOpen ? (
                    <p className="text-body-sm text-olive-branch">
                      Clinic is closed on this day
                    </p>
                  ) : timeSlots.length === 0 ? (
                    <p className="text-body-sm text-olive-branch">
                      No available time slots
                    </p>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, time: slot }))}
                          className={`px-3 py-2 text-body-sm rounded-full border transition-colors ${
                            form.time === slot
                              ? "border-ink bg-ink text-paper"
                              : "border-ink/30 hover:border-ink text-ink"
                          }`}
                        >
                          {formatSlotTime(slot)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-subheading font-display text-ink mb-5">
                Your Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block mono-caption text-ink mb-2">
                    First Name <span className="text-ink/40">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    className="input-until"
                  />
                </div>
                <div>
                  <label className="block mono-caption text-ink mb-2">
                    Last Name <span className="text-ink/40">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    className="input-until"
                  />
                </div>
              </div>
              <div>
                <label className="block mono-caption text-ink mb-2">
                  Phone Number <span className="text-ink/40">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+60 11-1062 2828"
                  className="input-until"
                />
                <p className="text-caption text-ink/60 mt-2">
                  Use this number to look up your appointment later
                </p>
              </div>
              <div>
                <label className="block mono-caption text-ink mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="input-until"
                />
              </div>
              <div>
                <label className="block mono-caption text-ink mb-2">Address</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="input-until"
                />
              </div>
              <div>
                <label className="block mono-caption text-ink mb-2">Notes</label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                  className="input-until"
                  placeholder="Any special requirements or information..."
                />
              </div>

              <div className="bg-parchment border border-ink rounded-2xl p-5 mt-2">
                <p className="mono-caption text-olive-branch mb-3">
                  [ Booking summary ]
                </p>
                <div className="space-y-1.5 text-body-sm text-ink/70">
                  <p>Service: {selectedService?.name}</p>
                  <p>Date: {selectedDate?.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
                  <p>
                    Time: {form.time ? formatSlotTime(form.time) : ""}
                  </p>
                  {selectedService?.price != null && <p>Price: ${selectedService.price}</p>}
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-5 p-3 bg-red-50 text-red-700 text-body-sm border border-red-200 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t border-ink/15">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="btn-pill-ghost"
              >
                Back
              </button>
            ) : (
              <div />
            )}
            <button type="submit" disabled={submitting} className="btn-pill">
              {submitting
                ? "Booking..."
                : step === 3
                ? "Confirm Booking"
                : "Continue"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}