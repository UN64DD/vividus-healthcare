import Link from "next/link";

export default async function BookingConfirmation({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="card-until p-8 md:p-12">
        <div className="w-16 h-16 border border-ink rounded-full flex items-center justify-center mx-auto mb-8">
          <svg
            className="w-7 h-7 text-olive-branch"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <p className="mono-caption text-olive-branch mb-4">[ Booked ]</p>
        <h1 className="text-heading font-display text-ink mb-4">
          Appointment Booked!
        </h1>
        <p className="text-body text-ink/70 mb-8">
          Your appointment has been successfully scheduled. Please save your
          booking reference.
        </p>

        {ref && (
          <div className="bg-parchment border border-ink rounded-2xl p-5 mb-6">
            <p className="text-caption text-ink/60 mb-1">
              Your Booking Reference
            </p>
            <p className="text-heading-sm font-mono font-medium text-ink tracking-widest">
              {ref}
            </p>
          </div>
        )}

        <div className="bg-parchment border border-ink rounded-2xl p-5 mb-8 text-left">
          <p className="text-body-sm text-ink/70">
            <strong>Important:</strong> Save this reference along with your
            phone number. You will need both to view, reschedule, or cancel
            your appointment.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/lookup" className="btn-pill text-center">
            View My Appointment
          </Link>
          <Link href="/" className="btn-pill-ghost text-center">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}