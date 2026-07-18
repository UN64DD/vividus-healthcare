import Link from "next/link";
import { getSettings } from "@/actions/settings";

export default async function Footer() {
  let settings: Record<string, string> = {};
  try {
    settings = await getSettings();
  } catch {
    // Settings not available yet
  }

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="font-semibold text-white text-lg">
                {settings.clinic_name || "Vividus Health Care"}
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Quality healthcare services with compassionate care. Your health is our priority.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <p>{settings.clinic_address || "123 Health Avenue, Medical City, MC 12345"}</p>
              <p>{settings.clinic_phone || "(555) 123-4567"}</p>
              <p>{settings.clinic_email || "info@vividus.com"}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link href="/book" className="block hover:text-white transition-colors">Book Appointment</Link>
              <Link href="/lookup" className="block hover:text-white transition-colors">View Appointment</Link>
              <Link href="/admin" className="block hover:text-white transition-colors">Admin Portal</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {settings.clinic_name || "Vividus Health Care"}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
