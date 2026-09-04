"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LookupPage() {
  const router = useRouter();
  const [bookingRef, setBookingRef] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingRef.trim() || !phone.trim()) {
      setError("Please enter both your booking reference and phone number");
      return;
    }
    router.push(`/lookup/${bookingRef.trim().toUpperCase()}?phone=${encodeURIComponent(phone.trim())}`);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <p className="mono-caption text-olive-branch mb-4">
          [ My appointment ]
        </p>
        <h1 className="text-heading font-display text-ink mb-3">
          Find Your Appointment
        </h1>
        <p className="text-body text-ink/70">
          Enter your booking reference and phone number
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card-until p-6 md:p-8 space-y-5">
        <div>
          <label className="block mono-caption text-ink mb-2">
            Booking Reference
          </label>
          <input
            type="text"
            value={bookingRef}
            onChange={(e) => {
              setBookingRef(e.target.value);
              setError("");
            }}
            placeholder="e.g. VH-A1B2C3D4"
            className="input-until font-mono uppercase tracking-wider"
          />
        </div>
        <div>
          <label className="block mono-caption text-ink mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError("");
            }}
            placeholder="+60 11-1062 2828"
            className="input-until"
          />
        </div>

        {error && (
          <div className="p-3 bg-red-50 text-red-700 text-body-sm border border-red-200 rounded-lg">
            {error}
          </div>
        )}

        <button type="submit" className="btn-pill w-full">
          Find Appointment
        </button>
      </form>
    </div>
  );
}