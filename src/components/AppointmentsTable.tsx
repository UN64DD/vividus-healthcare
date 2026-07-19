"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { updateAppointmentStatus } from "@/actions/appointments";

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-800",
};

type Appointment = {
  id: string;
  bookingRef: string;
  date: string;
  time: string;
  status: string;
  patient: { firstName: string; lastName: string; phone: string };
  service: { name: string };
};

export default function AppointmentsTable({
  initialAppointments,
  total,
  totalPages,
  currentPage,
  initialSearch,
  initialStatus,
  initialDate,
}: {
  initialAppointments: Appointment[];
  total: number;
  totalPages: number;
  currentPage: number;
  initialSearch: string;
  initialStatus: string;
  initialDate: string;
}) {
  const router = useRouter();

  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [date, setDate] = useState(initialDate);

  const applyFilters = (overrides?: Partial<{ search: string; status: string; date: string; page: string }>) => {
    const params = new URLSearchParams();
    const s = overrides?.search !== undefined ? overrides.search : search;
    const st = overrides?.status !== undefined ? overrides.status : status;
    const d = overrides?.date !== undefined ? overrides.date : date;
    const p = overrides?.page || "1";

    if (s) params.set("search", s);
    if (st) params.set("status", st);
    if (d) params.set("date", d);
    if (p !== "1") params.set("page", p);

    router.push(`/admin/appointments?${params.toString()}`);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await updateAppointmentStatus(id, newStatus as "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED");
      router.refresh();
    } catch {
      alert("Failed to update appointment status. Please try again.");
    }
  };

  return (
    <>
      <div className="card p-4 mb-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyFilters({ page: "1" });
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            placeholder="Search by name, phone, or reference..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field flex-1"
          />
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              applyFilters({ status: e.target.value, page: "1" });
            }}
            className="input-field sm:w-40"
          >
            <option value="">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              applyFilters({ date: e.target.value, page: "1" });
            }}
            className="input-field sm:w-44"
          />
        </form>
      </div>

      {initialAppointments.length === 0 ? (
        <div className="card p-8 text-center text-gray-500">No appointments found</div>
      ) : (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Reference</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Patient</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Service</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Date & Time</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Status</th>
                    <th className="text-right px-4 py-3 font-medium text-gray-500">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {initialAppointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-xs text-emerald-600">{apt.bookingRef}</td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{apt.patient.firstName} {apt.patient.lastName}</div>
                        <div className="text-xs text-gray-500">{apt.patient.phone}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{apt.service.name}</td>
                      <td className="px-4 py-3">
                        <div className="text-gray-900">{new Date(apt.date).toLocaleDateString()}</div>
                        <div className="text-xs text-gray-500">{apt.time}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`badge ${STATUS_STYLES[apt.status]}`}>
                          {apt.status.charAt(0) + apt.status.slice(1).toLowerCase()}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <select
                          value={apt.status}
                          onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                          className="text-xs border border-gray-300 rounded-lg px-2 py-1.5 bg-white"
                        >
                          <option value="PENDING">Pending</option>
                          <option value="CONFIRMED">Confirmed</option>
                          <option value="COMPLETED">Completed</option>
                          <option value="CANCELLED">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-gray-500">
                Page {currentPage} of {totalPages} ({total} total)
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => applyFilters({ page: String(Math.max(1, currentPage - 1)) })}
                  disabled={currentPage === 1}
                  className="btn-secondary text-xs"
                >
                  Previous
                </button>
                <button
                  onClick={() => applyFilters({ page: String(Math.min(totalPages, currentPage + 1)) })}
                  disabled={currentPage === totalPages}
                  className="btn-secondary text-xs"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
