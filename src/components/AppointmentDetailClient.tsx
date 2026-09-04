"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { rescheduleAppointment, cancelAppointment } from "@/actions/appointments";

type Appointment = {
  id: string;
  bookingRef: string;
  date: string;
  time: string;
  status: string;
  notes: string | null;
  patient: { firstName: string; lastName: string; phone: string; email: string | null };
  service: { name: string; duration: number; price: number | null };
};

const STATUS_TEXT: Record<string, string> = {
  PENDING: "text-olive-branch",
  CONFIRMED: "text-olive-branch",
  COMPLETED: "text-olive-branch",
  CANCELLED: "text-ink/50",
};

function formatStatus(status: string) {
  return status.charAt(0) + status.slice(1).toLowerCase();
}

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${m.toString().padStart(2, "0")} ${period}`;
}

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

export default function AppointmentDetailClient({
  appointment: initial,
  bookingRef,
  phone,
  clinicHours,
}: {
  appointment: Appointment;
  bookingRef: string;
  phone: string;
  clinicHours?: Record<string, { open: string; close: string; isOpen: boolean }>;
}) {
  const router = useRouter();
  const [appointment, setAppointment] = useState(initial);
  const [showReschedule, setShowReschedule] = useState(false);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const handleReschedule = async () => {
    if (!newDate || !newTime) return;
    setActionLoading(true);
    try {
      const result = await rescheduleAppointment(bookingRef, phone, newDate, newTime);
      if ("error" in result) {
        setError(result.error!);
      } else {
        setAppointment(result.appointment as unknown as Appointment);
        setShowReschedule(false);
        setNewDate("");
        setNewTime("");
      }
    } catch {
      setError("Failed to reschedule. Please try again.");
    }
    setActionLoading(false);
  };

  const handleCancel = async () => {
    if (!confirm("Are you sure you want to cancel this appointment?")) return;
    setActionLoading(true);
    try {
      const result = await cancelAppointment(bookingRef, phone);
      if ("error" in result) {
        setError(result.error!);
      } else {
        setAppointment(result.appointment as unknown as Appointment);
      }
    } catch {
      setError("Failed to cancel. Please try again.");
    }
    setActionLoading(false);
  };

  const canModify = ["PENDING", "CONFIRMED"].includes(appointment.status);
  const minDate = new Date().toISOString().split("T")[0];

  return (
    <div className="max-w-lg mx-auto px-4 py-16 md:py-20">
      <div className="text-center mb-10">
        <p className="mono-caption text-olive-branch mb-4">
          [ Your appointment ]
        </p>
        <h1 className="text-heading font-display text-ink">
          Appointment Details
        </h1>
      </div>

      <div className="card-until p-6 md:p-10 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="mono-caption text-ink/60 mb-1">Booking Reference</p>
            <p className="font-mono font-medium text-ink text-lg tracking-widest">
              {appointment.bookingRef}
            </p>
          </div>
          <span className={`mono-caption ${STATUS_TEXT[appointment.status] || "text-ink/50"}`}>
            [ {formatStatus(appointment.status)} ]
          </span>
        </div>

        <div className="border-t border-ink/15 pt-5 space-y-3">
          {[
            { label: "Service", value: appointment.service.name },
            {
              label: "Date",
              value: new Date(appointment.date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              }),
            },
            { label: "Time", value: formatTime(appointment.time) },
            { label: "Duration", value: `${appointment.service.duration} min` },
            {
              label: "Patient",
              value: `${appointment.patient.firstName} ${appointment.patient.lastName}`,
            },
            ...(appointment.service.price != null
              ? [{ label: "Price", value: `$${appointment.service.price}` }]
              : []),
          ].map((row) => (
            <div key={row.label} className="flex justify-between gap-6">
              <span className="mono-caption text-ink/60">{row.label}</span>
              <span className="text-body-sm font-medium text-ink text-right">
                {row.value}
              </span>
            </div>
          ))}
          {appointment.notes && (
            <div className="pt-2 border-t border-ink/15">
              <p className="mono-caption text-ink/60 mb-1">Notes</p>
              <p className="text-body-sm text-ink/70">
                {appointment.notes}
              </p>
            </div>
          )}
        </div>

        {error && (
          <div className="p-3 bg-red-50 text-red-700 text-body-sm border border-red-200 rounded-lg">
            {error}
          </div>
        )}

        {canModify && (
          <div className="border-t border-ink/15 pt-5 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setShowReschedule(!showReschedule)}
              className="btn-pill-ghost flex-1"
            >
              Reschedule
            </button>
            <button
              onClick={handleCancel}
              disabled={actionLoading}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink px-6 py-3 text-body-sm font-medium tracking-[-0.35px] text-ink hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-200 flex-1"
            >
              Cancel Appointment
            </button>
          </div>
        )}

        {showReschedule && (
          <div className="border-t border-ink/15 pt-5 space-y-4">
            <h3 className="text-subheading font-display text-ink">
              New Date & Time
            </h3>
            <input
              type="date"
              value={newDate}
              min={minDate}
              onChange={(e) => {
                setNewDate(e.target.value);
                setNewTime("");
              }}
              className="input-until"
            />
            {newDate && (
              <div className="grid grid-cols-3 gap-2">
                {(() => {
                  const dayOfWeek = new Date(newDate + "T00:00:00")
                    .toLocaleDateString("en-US", { weekday: "long" })
                    .toLowerCase();
                  const dayHours = clinicHours?.[dayOfWeek];
                  if (!dayHours?.isOpen) {
                    return (
                      <p className="col-span-3 text-body-sm text-ink/60">
                        Clinic is closed on this day
                      </p>
                    );
                  }
                  const slots = generateTimeSlots(
                    dayHours.open,
                    dayHours.close,
                    appointment.service.duration
                  );
                  if (slots.length === 0) {
                    return (
                      <p className="col-span-3 text-body-sm text-ink/60">
                        No available time slots for this day
                      </p>
                    );
                  }
                  return slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setNewTime(slot)}
                      className={`px-2 py-2 text-caption rounded-full border transition-colors ${
                        newTime === slot
                          ? "border-ink bg-ink text-paper"
                          : "border-ink/30 hover:border-ink"
                      }`}
                    >
                      {formatTime(slot)}
                    </button>
                  ));
                })()}
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={handleReschedule}
                disabled={!newDate || !newTime || actionLoading}
                className="btn-pill flex-1"
              >
                {actionLoading ? "Saving..." : "Confirm Reschedule"}
              </button>
              <button
                onClick={() => {
                  setShowReschedule(false);
                  setNewDate("");
                  setNewTime("");
                }}
                className="btn-pill-ghost"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={() => router.push("/lookup")}
          className="mono-caption text-olive-branch hover:text-ink transition-colors"
        >
          &larr; Look up another appointment
        </button>
      </div>
    </div>
  );
}