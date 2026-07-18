import { getPatients } from "@/actions/patients";
import PatientsTable from "@/components/PatientsTable";

export const dynamic = "force-dynamic";

export default async function PatientsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const search = typeof params.search === "string" ? params.search : "";

  let data;
  try {
    data = await getPatients({ page, search });
  } catch {
    data = { patients: [], total: 0, totalPages: 0, currentPage: 1 };
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Patients</h1>
      <PatientsTable
        initialPatients={JSON.parse(JSON.stringify(data.patients))}
        total={data.total}
        totalPages={data.totalPages}
        currentPage={data.currentPage}
        initialSearch={search}
      />
    </div>
  );
}
