"use client";

import { logout } from "@/actions/auth";
import { useRouter } from "next/navigation";

export default function AdminHeader({ user }: { user: { name: string; email: string } }) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      router.push("/admin/login");
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-4 md:px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3 min-w-0">
        <h2 className="text-sm font-medium text-gray-500 truncate">
          Welcome, {user.name}
        </h2>
      </div>
      <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-gray-700 transition-colors shrink-0">
        Sign Out
      </button>
    </div>
  );
}
