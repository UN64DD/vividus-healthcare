import { redirect } from "next/navigation";
import { getSession } from "@/actions/auth";
import Sidebar from "@/components/Sidebar";
import AdminHeader from "@/components/AdminHeader";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="flex-1 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader user={session} />
        <div className="flex-1 p-4 md:p-6 bg-gray-50 overflow-auto">{children}</div>
      </div>
    </div>
  );
}
