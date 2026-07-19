"use server";

import { ITEMS_PER_PAGE } from "@/lib/utils";

let dbAvailable: boolean | null = null;
let dbLastChecked: number = 0;
const DB_RETRY_INTERVAL = 60_000;

async function getDb() {
  if (dbAvailable === false && Date.now() - dbLastChecked < DB_RETRY_INTERVAL) return null;
  try {
    const { db } = await import("@/lib/prisma");
    await db.$queryRaw`SELECT 1`;
    dbAvailable = true;
    return db;
  } catch {
    dbAvailable = false;
    dbLastChecked = Date.now();
    return null;
  }
}

export async function getPatients(params: { page?: number; search?: string }) {
  const db = await getDb();
  if (!db) {
    return { patients: [], total: 0, totalPages: 0, currentPage: params.page || 1 };
  }

  const page = params.page || 1;
  const skip = (page - 1) * ITEMS_PER_PAGE;

  const where: Record<string, unknown> = {};

  if (params.search) {
    where.OR = [
      { firstName: { contains: params.search, mode: "insensitive" } },
      { lastName: { contains: params.search, mode: "insensitive" } },
      { email: { contains: params.search, mode: "insensitive" } },
      { phone: { contains: params.search } },
    ];
  }

  const [patients, total] = await Promise.all([
    db.patient.findMany({
      where,
      include: { _count: { select: { appointments: true } } },
      orderBy: { createdAt: "desc" },
      skip,
      take: ITEMS_PER_PAGE,
    }),
    db.patient.count({ where }),
  ]);

  return {
    patients,
    total,
    totalPages: Math.ceil(total / ITEMS_PER_PAGE),
    currentPage: page,
  };
}

export async function getPatient(id: string) {
  const db = await getDb();
  if (!db) return null;

  return db.patient.findUnique({
    where: { id },
    include: {
      appointments: {
        include: { service: true },
        orderBy: { date: "desc" },
      },
    },
  });
}

export async function updatePatient(
  id: string,
  data: { firstName: string; lastName: string; email?: string; phone: string; address?: string; notes?: string }
) {
  const db = await getDb();
  if (!db) return { ...data, id };

  const patient = await db.patient.update({ where: { id }, data });
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/patients");
  return patient;
}

export async function deletePatient(id: string) {
  const db = await getDb();
  if (!db) return;

  await db.patient.delete({ where: { id } });
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/patients");
}
