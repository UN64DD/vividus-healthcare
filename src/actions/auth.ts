"use server";

import { db } from "@/lib/prisma";
import bcryptjs from "bcryptjs";
import { cookies } from "next/headers";

export async function login(email: string, password: string) {
  const user = await db.user.findUnique({ where: { email } });
  if (!user) {
    return { error: "Invalid email or password" };
  }

  const valid = await bcryptjs.compare(password, user.password);
  if (!valid) {
    return { error: "Invalid email or password" };
  }

  const cookieStore = await cookies();
  cookieStore.set("admin_session", user.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return { user: { id: user.id, name: user.name, email: user.email } };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
}

export async function getSession() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("admin_session")?.value;
  if (!sessionId) return null;

  const user = await db.user.findUnique({
    where: { id: sessionId },
    select: { id: true, name: true, email: true, role: true },
  });

  return user;
}
