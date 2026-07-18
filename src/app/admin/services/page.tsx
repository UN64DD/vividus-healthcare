import { getAllServices } from "@/actions/services";
import ServicesPageClient from "@/components/ServicesPageClient";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  let services: Awaited<ReturnType<typeof getAllServices>> = [];
  try {
    services = await getAllServices();
  } catch {
    services = [];
  }

  return (
    <ServicesPageClient
      initialServices={JSON.parse(JSON.stringify(services))}
    />
  );
}
