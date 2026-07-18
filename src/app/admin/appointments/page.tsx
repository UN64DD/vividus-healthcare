import { getAppointments } from "@/actions/appointments";
import AppointmentsTable from "@/components/AppointmentsTable";

export const dynamic = "force-dynamic";

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const search = typeof params.search === "string" ? params.search : "";
  const status = typeof params.status === "string" ? params.status : "";
  const date = typeof params.date === "string" ? params.date : "";

  let data;
  try {
    data = await getAppointments({ page, search, status, date });
  } catch {
    data = { appointments: [], total: 0, totalPages: 0, currentPage: 1 };
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Appointments</h1>
      <AppointmentsTable
        initialAppointments={JSON.parse(JSON.stringify(data.appointments))}
        total={data.total}
        totalPages={data.totalPages}
        currentPage={data.currentPage}
        initialSearch={search}
        initialStatus={status}
        initialDate={date}
      />
    </div>
  );
}
