"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createService, updateService, deleteService } from "@/actions/services";

type Service = {
  id: string;
  name: string;
  description: string | null;
  duration: number;
  price: number | null;
  isActive: boolean;
};

type FormData = {
  name: string;
  description: string;
  duration: number;
  price: string;
  isActive?: boolean;
};

function ServiceForm({
  data,
  onChange,
  onSave,
  onCancel,
  saveLabel,
}: {
  data: FormData;
  onChange: (d: FormData) => void;
  onSave: () => void;
  onCancel: () => void;
  saveLabel: string;
}) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Duration (min)</label>
          <input
            type="number"
            value={data.duration}
            onChange={(e) => onChange({ ...data, duration: parseInt(e.target.value) || 30 })}
            min={5}
            step={5}
            className="input-field"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <input
          type="text"
          value={data.description}
          onChange={(e) => onChange({ ...data, description: e.target.value })}
          className="input-field"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
          <input
            type="number"
            value={data.price}
            onChange={(e) => onChange({ ...data, price: e.target.value })}
            min={0}
            step={0.01}
            className="input-field"
          />
        </div>
        {data.isActive !== undefined && (
          <div className="flex items-end pb-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={data.isActive}
                onChange={(e) => onChange({ ...data, isActive: e.target.checked })}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700">Active</span>
            </label>
          </div>
        )}
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button onClick={onSave} className="btn-primary">
          {saveLabel}
        </button>
      </div>
    </div>
  );
}

export default function ServicesPageClient({
  initialServices,
}: {
  initialServices: Service[];
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<Service | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "",
    description: "",
    duration: 30,
    price: "",
  });

  const handleCreate = async () => {
    if (!form.name) return;
    try {
      await createService({
        name: form.name,
        description: form.description || undefined,
        duration: form.duration,
        price: form.price ? parseFloat(form.price) : undefined,
      });
      setCreating(false);
      setForm({ name: "", description: "", duration: 30, price: "" });
      router.refresh();
    } catch {
      alert("Failed to create service. Please try again.");
    }
  };

  const handleUpdate = async () => {
    if (!editing) return;
    try {
      await updateService(editing.id, {
        name: editing.name,
        description: editing.description || undefined,
        duration: editing.duration,
        price: editing.price ?? undefined,
        isActive: editing.isActive,
      });
      setEditing(null);
      router.refresh();
    } catch {
      alert("Failed to update service. Please try again.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    try {
      await deleteService(id);
      router.refresh();
    } catch {
      alert("Failed to delete service. Please try again.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Services</h1>
        {!creating && !editing && (
          <button onClick={() => setCreating(true)} className="btn-primary">
            Add Service
          </button>
        )}
      </div>

      {creating && (
        <div className="card p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">New Service</h2>
          <ServiceForm
            data={form}
            onChange={setForm}
            onSave={handleCreate}
            onCancel={() => setCreating(false)}
            saveLabel="Create Service"
          />
        </div>
      )}

      <div className="space-y-3">
        {initialServices.map((service) => (
          <div key={service.id} className="card p-4">
            {editing?.id === service.id ? (
              <ServiceForm
                data={{
                  name: editing.name,
                  description: editing.description || "",
                  duration: editing.duration,
                  price: editing.price?.toString() || "",
                  isActive: editing.isActive,
                }}
                onChange={(d) =>
                  setEditing({
                    ...editing,
                    name: d.name,
                    description: d.description,
                    duration: d.duration,
                    price: d.price ? parseFloat(d.price) : null,
                    isActive: d.isActive!,
                  })
                }
                onSave={handleUpdate}
                onCancel={() => setEditing(null)}
                saveLabel="Save Changes"
              />
            ) : (
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-gray-900">{service.name}</h3>
                    {!service.isActive && (
                      <span className="badge bg-gray-100 text-gray-600">Inactive</span>
                    )}
                  </div>
                  {service.description && (
                    <p className="text-sm text-gray-500 mt-0.5">{service.description}</p>
                  )}
                  <div className="flex gap-4 mt-1 text-sm text-gray-600">
                    <span>{service.duration} min</span>
                    {service.price != null && <span>${service.price}</span>}
                  </div>
                </div>
                <div className="flex gap-2 shrink-0 ml-4">
                  <button
                    onClick={() => setEditing(service)}
                    className="text-xs text-emerald-600 hover:text-emerald-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="text-xs text-red-600 hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
