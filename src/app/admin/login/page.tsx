import { redirect } from "next/navigation";
import { login } from "@/actions/auth";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  async function handleLogin(formData: FormData) {
    "use server";
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    let result;
    try {
      result = await login(email, password);
    } catch {
      redirect("/admin/login?error=1");
    }
    if (result!.error) {
      redirect("/admin/login?error=1");
    }
    redirect("/admin");
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-xl">V</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">Admin Portal</h1>
          <p className="text-sm text-gray-600 mt-1">Sign in to manage your clinic</p>
        </div>

        <form action={handleLogin} className="card p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              defaultValue="admin@vividus.com"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              defaultValue="admin123"
              className="input-field"
            />
          </div>

          <div className="p-2 bg-amber-50 text-amber-700 text-xs rounded-lg">
            Demo: admin@vividus.com / admin123
          </div>

          <button type="submit" className="btn-primary w-full">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
