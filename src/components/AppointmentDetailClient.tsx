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

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-800",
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
    <div className="max-w-lg mx-auto px-4 py-8 md:py-12">
      <h1 className="text-2xl font-bold text-gray-900 text-center mb-6">Appointment Details</h1>

      <div className="card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Booking Reference</p>
            <p className="font-mono font-bold text-emerald-600 text-lg">{appointment.bookingRef}</p>
          </div>
          <span className={`badge ${STATUS_STYLES[appointment.status]}`}>
            {formatStatus(appointment.status)}
          </span>
        </div>

        <div className="border-t border-gray-100 pt-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Service</span>
            <span className="font-medium text-gray-900">{appointment.service.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Date</span>
            <span className="text-gray-900">
              {new Date(appointment.date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Time</span>
            <span className="text-gray-900">{formatTime(appointment.time)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Duration</span>
            <span className="text-gray-900">{appointment.service.duration} min</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Patient</span>
            <span className="text-gray-900">
              {appointment.patient.firstName} {appointment.patient.lastName}
            </span>
          </div>
          {appointment.service.price != null && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Price</span>
              <span className="text-gray-900">${appointment.service.price}</span>
            </div>
          )}
          {appointment.notes && (
            <div className="pt-2 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-1">Notes</p>
              <p className="text-sm text-gray-700">{appointment.notes}</p>
            </div>
          )}
        </div>

        {error && (
          <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">{error}</div>
        )}

        {canModify && (
          <div className="border-t border-gray-100 pt-4 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setShowReschedule(!showReschedule)}
              className="btn-secondary flex-1"
            >
              Reschedule
            </button>
            <button
              onClick={handleCancel}
              disabled={actionLoading}
              className="btn-danger flex-1"
            >
              Cancel Appointment
            </button>
          </div>
        )}

        {showReschedule && (
          <div className="border-t border-gray-100 pt-4 space-y-3">
            <h3 className="font-medium text-gray-900">New Date & Time</h3>
            <input
              type="date"
              value={newDate}
              min={minDate}
              onChange={(e) => {
                setNewDate(e.target.value);
                setNewTime("");
              }}
              className="input-field"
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
                      <p className="col-span-3 text-sm text-gray-500">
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
                      <p className="col-span-3 text-sm text-gray-500">
                        No available time slots for this day
                      </p>
                    );
                  }
                  return slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setNewTime(slot)}
                      className={`px-2 py-1.5 text-xs rounded-lg border transition-colors ${
                        newTime === slot
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                          : "border-gray-200 hover:border-gray-300"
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
                className="btn-primary flex-1"
              >
                {actionLoading ? "Saving..." : "Confirm Reschedule"}
              </button>
              <button
                onClick={() => {
                  setShowReschedule(false);
                  setNewDate("");
                  setNewTime("");
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center mt-6">
        <button onClick={() => router.push("/lookup")} className="text-sm text-emerald-600 hover:text-emerald-700">
          &larr; Look up another appointment
        </button>
      </div>
    </div>
  );
}
