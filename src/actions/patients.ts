"use server";

import { db } from "@/lib/prisma";
import { ITEMS_PER_PAGE } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function getPatients(params: { page?: number; search?: string }) {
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
  const patient = await db.patient.update({ where: { id }, data });
  revalidatePath("/admin/patients");
  return patient;
}

export async function deletePatient(id: string) {
  await db.patient.delete({ where: { id } });
  revalidatePath("/admin/patients");
}
