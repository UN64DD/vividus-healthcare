import Link from "next/link";
import Image from "next/image";
import { getSettings } from "@/actions/settings";

export default async function Footer() {
  let settings: Record<string, string> = {};
  try {
    settings = await getSettings();
  } catch {
    // Settings not available yet
  }

  const clinicName = settings.clinic_name || "Vividus Wellness";
  const clinicPhone = settings.clinic_phone || "+60 11-1062 2828";
  const clinicEmail = settings.clinic_email || "vividuscustomerservice@gmail.com";
  const clinicAddress = settings.clinic_address || "6-0, Lorong Batu Nilam 3b, Bandar Bukit Tinggi 1, 41200 Klang, Selangor";

  return (
    <footer className="bg-paper border-t border-ink text-ink">
      <div className="container-until pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/images/vividus-logo.jpg"
                alt="Vividus Wellness"
                width={140}
                height={40}
                className="h-9 w-auto"
              />
            </div>
            <p className="text-body-sm text-ink/70 leading-relaxed mb-8 max-w-sm">
              Not a product. A recovery system. The Vividus Structural Rebuild
              System (VSRS) rebuilds how your body moves &mdash; not just in the
              clinic, but long after you leave it.
            </p>
            <p className="mono-caption text-olive-branch">
              [ In vividus you are not alone ]
            </p>
          </div>

          <div>
            <h3 className="mono-caption text-ink mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#approach"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  Our Approach
                </Link>
              </li>
              <li>
                <Link
                  href="/#journey"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  Patient Journey
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mono-caption text-ink mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/#services"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  General Podiatry
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  Diabetic Foot Care
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  Sports Injury Treatment
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  Custom Orthotics
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
                >
                  Book Assessment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mono-caption text-ink mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <p className="text-body-sm text-ink/70">{clinicAddress}</p>
              </div>
              <a
                href={`tel:${clinicPhone}`}
                className="text-body-sm text-ink/70 hover:text-olive-branch transition-colors"
              >
                {clinicPhone}
              </a>
              <a
                href={`mailto:${clinicEmail}`}
                className="block text-body-sm text-ink/70 hover:text-olive-branch transition-colors break-all"
              >
                {clinicEmail}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-ink">
        <div className="container-until py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-caption text-ink/60">
            &copy; {new Date().getFullYear()} {clinicName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-caption text-ink/60 hover:text-ink transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-caption text-ink/60 hover:text-ink transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-caption text-ink/60 hover:text-ink transition-colors"
            >
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}