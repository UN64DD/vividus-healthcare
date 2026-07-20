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
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Book an Appointment</h1>
        <p className="text-gray-600">Follow the steps below to schedule your visit</p>
      </div>

      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= s
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {s}
            </div>
            {s < 3 && (
              <div
                className={`w-12 h-0.5 ${
                  step > s ? "bg-emerald-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {services.length === 0 ? (
        <div className="card p-8 text-center">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">No Services Available</h2>
          <p className="text-gray-600">There are no services available for booking at this time. Please contact the clinic directly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card p-6 md:p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Service</h2>
              <div className="space-y-3">
                {services.map((service) => (
                  <label
                    key={service.id}
                    className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      form.serviceId === service.id
                        ? "border-emerald-500 bg-emerald-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="serviceId"
                      value={service.id}
                      checked={form.serviceId === service.id}
                      onChange={handleChange}
                      className="mt-0.5 text-emerald-600 focus:ring-emerald-500"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{service.name}</div>
                      {service.description && (
                        <div className="text-sm text-gray-500 mt-0.5">{service.description}</div>
                      )}
                      <div className="flex gap-4 mt-1 text-sm text-gray-600">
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
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Date & Time</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  min={minDate}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              {form.date && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                  {!dayHours?.isOpen ? (
                    <p className="text-sm text-amber-600">Clinic is closed on this day</p>
                  ) : timeSlots.length === 0 ? (
                    <p className="text-sm text-amber-600">No available time slots</p>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, time: slot }))}
                          className={`px-3 py-2 text-sm rounded-lg border-2 transition-colors ${
                            form.time === slot
                              ? "border-emerald-500 bg-emerald-50 text-emerald-700 font-medium"
                              : "border-gray-200 hover:border-gray-300 text-gray-700"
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
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+60 11-1062 2828"
                  className="input-field"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Use this number to look up your appointment later
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                  className="input-field"
                  placeholder="Any special requirements or information..."
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mt-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Booking Summary</h3>
                <div className="space-y-1 text-sm text-gray-600">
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
            <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">{error}</div>
          )}

          <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="btn-secondary"
              >
                Back
              </button>
            ) : (
              <div />
            )}
            <button type="submit" disabled={submitting} className="btn-primary">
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
