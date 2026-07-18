import Link from "next/link";

export default async function BookingConfirmation({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="card p-8">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Appointment Booked!</h1>
        <p className="text-gray-600 mb-6">
          Your appointment has been successfully scheduled. Please save your booking reference.
        </p>

        {ref && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-500 mb-1">Your Booking Reference</p>
            <p className="text-2xl font-mono font-bold text-emerald-600 tracking-wider">{ref}</p>
          </div>
        )}

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-left">
          <p className="text-sm text-amber-800">
            <strong>Important:</strong> Save this reference along with your phone number. You will need both to view, reschedule, or cancel your appointment.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/lookup" className="btn-primary text-center">
            View My Appointment
          </Link>
          <Link href="/" className="btn-secondary text-center">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
