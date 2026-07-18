"use server";

import { db } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getActiveServices() {
  return db.service.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
  });
}

export async function getAllServices() {
  return db.service.findMany({ orderBy: { name: "asc" } });
}

export async function getService(id: string) {
  return db.service.findUnique({ where: { id } });
}

export async function createService(data: {
  name: string;
  description?: string;
  duration: number;
  price?: number;
}) {
  const service = await db.service.create({
    data: { ...data, isActive: true },
  });
  revalidatePath("/admin/services");
  return service;
}

export async function updateService(
  id: string,
  data: { name: string; description?: string; duration: number; price?: number; isActive: boolean }
) {
  const service = await db.service.update({ where: { id }, data });
  revalidatePath("/admin/services");
  return service;
}

export async function deleteService(id: string) {
  await db.service.delete({ where: { id } });
  revalidatePath("/admin/services");
}
