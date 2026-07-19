"use server";

import { MOCK_SETTINGS } from "@/lib/mock-data";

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

export async function getSettings() {
  const db = await getDb();
  if (!db) return MOCK_SETTINGS;

  const settings = await db.setting.findMany();
  const result: Record<string, string> = {};
  for (const s of settings) {
    result[s.key] = s.value;
  }
  return { ...MOCK_SETTINGS, ...result };
}

export async function updateSettings(data: Record<string, string>) {
  const db = await getDb();
  if (!db) return;

  for (const [key, value] of Object.entries(data)) {
    await db.setting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/settings");
  revalidatePath("/");
}
