import { getAppointmentByRef } from "@/actions/appointments";
import { getSettings } from "@/actions/settings";
import AppointmentDetailClient from "@/components/AppointmentDetailClient";

export const dynamic = "force-dynamic";

export default async function AppointmentDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ reference: string }>;
  searchParams: Promise<{ phone?: string }>;
}) {
  const { reference } = await params;
  const { phone } = await searchParams;

  if (!phone) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="card-until p-8 md:p-12">
          <p className="mono-caption text-olive-branch mb-4">[ Phone required ]</p>
          <h1 className="text-heading-sm font-display text-ink mb-2">Phone Required</h1>
          <p className="text-body text-ink/70">Please provide your phone number to view your appointment.</p>
        </div>
      </div>
    );
  }

  let appointment = null;
  try {
    appointment = await getAppointmentByRef(reference, phone);
  } catch {
    // Database not available
  }

  if (!appointment) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="card-until p-8 md:p-12">
          <div className="w-12 h-12 border border-ink rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-5 h-5 text-ink/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <p className="mono-caption text-olive-branch mb-4">[ Not found ]</p>
          <h1 className="text-heading-sm font-display text-ink mb-2">Appointment Not Found</h1>
          <p className="text-body text-ink/70 mb-6">Please check your reference and phone number.</p>
        </div>
      </div>
    );
  }

  const settings = await getSettings();
  const clinicHours = settings.clinic_hours
    ? JSON.parse(settings.clinic_hours)
    : {};

  return (
    <AppointmentDetailClient
      appointment={JSON.parse(JSON.stringify(appointment))}
      bookingRef={reference}
      phone={phone}
      clinicHours={clinicHours}
    />
  );
}
