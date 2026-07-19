"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { updatePatient, deletePatient } from "@/actions/patients";

type Patient = {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string;
  address: string | null;
  notes: string | null;
  createdAt: string;
  _count: { appointments: number };
};

export default function PatientsTable({
  initialPatients,
  totalPages,
  currentPage,
  initialSearch,
}: {
  initialPatients: Patient[];
  total: number;
  totalPages: number;
  currentPage: number;
  initialSearch: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState(initialSearch);
  const [editing, setEditing] = useState<Patient | null>(null);

  const applySearch = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    router.push(`/admin/patients?${params.toString()}`);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this patient? This will also delete all their appointments.")) return;
    try {
      await deletePatient(id);
      router.refresh();
    } catch {
      alert("Failed to delete patient. Please try again.");
    }
  };

  const handleSave = async () => {
    if (!editing) return;
    try {
      await updatePatient(editing.id, {
        firstName: editing.firstName,
        lastName: editing.lastName,
        email: editing.email || undefined,
        phone: editing.phone,
        address: editing.address || undefined,
        notes: editing.notes || undefined,
      });
      setEditing(null);
      router.refresh();
    } catch {
      alert("Failed to save patient. Please try again.");
    }
  };

  return (
    <>
      <div className="card p-4 mb-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applySearch();
          }}
          className="flex gap-3"
        >
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field flex-1"
          />
        </form>
      </div>

      {initialPatients.length === 0 ? (
        <div className="card p-8 text-center text-gray-500">No patients found</div>
      ) : (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Name</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Phone</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Email</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Appointments</th>
                    <th className="text-right px-4 py-3 font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {initialPatients.map((patient) => (
                    <tr key={patient.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {patient.firstName} {patient.lastName}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{patient.phone}</td>
                      <td className="px-4 py-3 text-gray-700">{patient.email || "-"}</td>
                      <td className="px-4 py-3 text-gray-700">{patient._count.appointments}</td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          onClick={() => setEditing(patient)}
                          className="text-xs text-emerald-600 hover:text-emerald-700"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(patient.id)}
                          className="text-xs text-red-600 hover:text-red-700"
                        >
                          Delete
                        </button>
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
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const params = new URLSearchParams();
                    if (search) params.set("search", search);
                    params.set("page", String(Math.max(1, currentPage - 1)));
                    router.push(`/admin/patients?${params.toString()}`);
                  }}
                  disabled={currentPage === 1}
                  className="btn-secondary text-xs"
                >
                  Previous
                </button>
                <button
                  onClick={() => {
                    const params = new URLSearchParams();
                    if (search) params.set("search", search);
                    params.set("page", String(Math.min(totalPages, currentPage + 1)));
                    router.push(`/admin/patients?${params.toString()}`);
                  }}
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

      {editing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card p-6 w-full max-w-md">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Edit Patient</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    type="text"
                    value={editing.firstName}
                    onChange={(e) => setEditing({ ...editing, firstName: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    value={editing.lastName}
                    onChange={(e) => setEditing({ ...editing, lastName: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={editing.phone}
                  onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={editing.email || ""}
                  onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  value={editing.address || ""}
                  onChange={(e) => setEditing({ ...editing, address: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  value={editing.notes || ""}
                  onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
                  rows={2}
                  className="input-field"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setEditing(null)} className="btn-secondary">
                Cancel
              </button>
              <button onClick={handleSave} className="btn-primary">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
