"use server";

import { MOCK_SERVICES } from "@/lib/mock-data";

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

export async function getActiveServices() {
  const db = await getDb();
  if (!db) return MOCK_SERVICES.filter((s) => s.isActive);

  return db.service.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
  });
}

export async function getAllServices() {
  const db = await getDb();
  if (!db) return MOCK_SERVICES;

  return db.service.findMany({ orderBy: { name: "asc" } });
}

export async function getService(id: string) {
  const db = await getDb();
  if (!db) return MOCK_SERVICES.find((s) => s.id === id) || null;

  return db.service.findUnique({ where: { id } });
}

export async function createService(data: {
  name: string;
  description?: string;
  duration: number;
  price?: number;
}) {
  const db = await getDb();
  if (!db) {
    return {
      id: data.name.toLowerCase().replace(/\s+/g, "-"),
      ...data,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  const service = await db.service.create({
    data: { ...data, isActive: true },
  });
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/services");
  return service;
}

export async function updateService(
  id: string,
  data: { name: string; description?: string; duration: number; price?: number; isActive: boolean }
) {
  const db = await getDb();
  if (!db) return { id, ...data, createdAt: new Date(), updatedAt: new Date() };

  const service = await db.service.update({ where: { id }, data });
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/services");
  return service;
}

export async function deleteService(id: string) {
  const db = await getDb();
  if (!db) return;

  await db.service.delete({ where: { id } });
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/services");
}
