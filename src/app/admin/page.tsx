import { getDashboardStats } from "@/actions/appointments";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  let stats;
  try {
    stats = await getDashboardStats();
  } catch {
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
          <a href="/admin/appointments" className="btn-primary">
            View Appointments
          </a>
          <a href="/admin/patients" className="btn-secondary">
            Manage Patients
          </a>
          <a href="/admin/services" className="btn-secondary">
            Manage Services
          </a>
          <a href="/admin/schedule" className="btn-secondary">
            Clinic Schedule
          </a>
        </div>
      </div>
    </div>
  );
}
