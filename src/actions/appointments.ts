"use server";

import { db } from "@/lib/prisma";
import { generateBookingRef } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function getAppointments(params: {
  page?: number;
  search?: string;
  status?: string;
  date?: string;
}) {
  const page = params.page || 1;
  const take = 10;
  const skip = (page - 1) * take;

  const where: Record<string, unknown> = {};

  if (params.search) {
    where.OR = [
      { bookingRef: { contains: params.search, mode: "insensitive" } },
      { patient: { firstName: { contains: params.search, mode: "insensitive" } } },
      { patient: { lastName: { contains: params.search, mode: "insensitive" } } },
      { patient: { phone: { contains: params.search } } },
    ];
  }

  if (params.status) {
    where.status = params.status;
  }

  if (params.date) {
    const date = new Date(params.date);
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);
    where.date = { gte: date, lt: nextDay };
  }

  const [appointments, total] = await Promise.all([
    db.appointment.findMany({
      where,
      include: { patient: true, service: true },
      orderBy: { date: "desc" },
      skip,
      take,
    }),
    db.appointment.count({ where }),
  ]);

  return {
    appointments,
    total,
    totalPages: Math.ceil(total / take),
    currentPage: page,
  };
}

export async function getAppointmentByRef(bookingRef: string, phone: string) {
  const appointment = await db.appointment.findFirst({
    where: {
      bookingRef: bookingRef.toUpperCase(),
      patient: { phone },
    },
    include: { patient: true, service: true },
  });

  return appointment;
}

export async function createAppointment(data: {
  firstName: string;
  lastName: string;
  email?: string;
  phone: string;
  address?: string;
  notes?: string;
  serviceId: string;
  date: string;
  time: string;
}) {
  let patient = await db.patient.findFirst({
    where: { phone: data.phone },
  });

  if (patient) {
    patient = await db.patient.update({
      where: { id: patient.id },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        address: data.address,
      },
    });
  } else {
    patient = await db.patient.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        address: data.address,
      },
    });
  }

  const bookingRef = generateBookingRef();

  const appointment = await db.appointment.create({
    data: {
      bookingRef,
      date: new Date(data.date),
      time: data.time,
      notes: data.notes,
      patientId: patient.id,
      serviceId: data.serviceId,
      status: "PENDING",
    },
    include: { patient: true, service: true },
  });

  revalidatePath("/admin/appointments");
  revalidatePath("/admin");

  return appointment;
}

export async function updateAppointmentStatus(
  id: string,
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED"
) {
  const appointment = await db.appointment.update({
    where: { id },
    data: { status },
    include: { patient: true, service: true },
  });

  revalidatePath("/admin/appointments");
  revalidatePath("/admin");
  revalidatePath(`/lookup/${appointment.bookingRef}`);

  return appointment;
}

export async function rescheduleAppointment(
  bookingRef: string,
  phone: string,
  newDate: string,
  newTime: string
) {
  const existing = await db.appointment.findFirst({
    where: {
      bookingRef: bookingRef.toUpperCase(),
      patient: { phone },
      status: { not: "CANCELLED" },
    },
  });

  if (!existing) {
    return { error: "Appointment not found" };
  }

  const appointment = await db.appointment.update({
    where: { id: existing.id },
    data: { date: new Date(newDate), time: newTime },
    include: { patient: true, service: true },
  });

  revalidatePath("/admin/appointments");
  revalidatePath(`/lookup/${bookingRef}`);

  return { appointment };
}

export async function cancelAppointment(bookingRef: string, phone: string) {
  const existing = await db.appointment.findFirst({
    where: {
      bookingRef: bookingRef.toUpperCase(),
      patient: { phone },
      status: { notIn: ["COMPLETED", "CANCELLED"] },
    },
  });

  if (!existing) {
    return { error: "Appointment not found or cannot be cancelled" };
  }

  const appointment = await db.appointment.update({
    where: { id: existing.id },
    data: { status: "CANCELLED" },
    include: { patient: true, service: true },
  });

  revalidatePath("/admin/appointments");
  revalidatePath(`/lookup/${bookingRef}`);

  return { appointment };
}

export async function getDashboardStats() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [
    totalAppointments,
    todayAppointments,
    pendingCount,
    confirmedCount,
    completedCount,
    cancelledCount,
    totalPatients,
    totalServices,
  ] = await Promise.all([
    db.appointment.count(),
    db.appointment.count({
      where: { date: { gte: today, lt: tomorrow } },
    }),
    db.appointment.count({ where: { status: "PENDING" } }),
    db.appointment.count({ where: { status: "CONFIRMED" } }),
    db.appointment.count({ where: { status: "COMPLETED" } }),
    db.appointment.count({ where: { status: "CANCELLED" } }),
    db.patient.count(),
    db.service.count({ where: { isActive: true } }),
  ]);

  return {
    totalAppointments,
    todayAppointments,
    pendingCount,
    confirmedCount,
    completedCount,
    cancelledCount,
    totalPatients,
    totalServices,
  };
}
