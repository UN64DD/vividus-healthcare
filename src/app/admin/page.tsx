import Link from "next/link";
import { getDashboardStats } from "@/actions/appointments";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  let stats;
  let dbError = false;
  try {
    stats = await getDashboardStats();
    dbError = stats.dbConnected === false;
  } catch {
    dbError = true;
    stats = {
      totalAppointments: 0,
      todayAppointments: 0,
      pendingCount: 0,
      confirmedCount: 0,
      completedCount: 0,
      cancelledCount: 0,
      totalPatients: 0,
      totalServices: 0,
    };
  }

  const cards = [
    {
      label: "Today's Appointments",
      value: stats.todayAppointments,
      color: "bg-blue-50 text-blue-700",
      icon: "bg-blue-100",
    },
    {
      label: "Pending",
      value: stats.pendingCount,
      color: "bg-amber-50 text-amber-700",
      icon: "bg-amber-100",
    },
    {
      label: "Confirmed",
      value: stats.confirmedCount,
      color: "bg-emerald-50 text-emerald-700",
      icon: "bg-emerald-100",
    },
    {
      label: "Completed",
      value: stats.completedCount,
      color: "bg-gray-50 text-gray-700",
      icon: "bg-gray-100",
    },
    {
      label: "Total Patients",
      value: stats.totalPatients,
      color: "bg-purple-50 text-purple-700",
      icon: "bg-purple-100",
    },
    {
      label: "Active Services",
      value: stats.totalServices,
      color: "bg-teal-50 text-teal-700",
      icon: "bg-teal-100",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {dbError && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="text-sm font-medium text-amber-800">Database not connected</p>
              <p className="text-xs text-amber-600">Check that <code>DATABASE_URL</code> and <code>AUTH_TOKEN</code> environment variables are set correctly in your Vercel project settings.</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
              </div>
              <div className={`w-10 h-10 ${card.icon} rounded-lg flex items-center justify-center`}>
                <div className={`w-2.5 h-2.5 rounded-full ${card.color.replace("50", "400")}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/appointments" className="btn-primary">
            View Appointments
          </Link>
          <Link href="/admin/patients" className="btn-secondary">
            Manage Patients
          </Link>
          <Link href="/admin/services" className="btn-secondary">
            Manage Services
          </Link>
          <Link href="/admin/schedule" className="btn-secondary">
            Clinic Schedule
          </Link>
        </div>
      </div>
    </div>
  );
}
