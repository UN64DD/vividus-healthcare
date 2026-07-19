"use server";

import { MOCK_USER } from "@/lib/mock-data";
import { cookies } from "next/headers";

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

export async function login(email: string, password: string) {
  const db = await getDb();

  if (!db) {
    if (email === "admin@vividus.com" && password === "admin123") {
      const cookieStore = await cookies();
      cookieStore.set("admin_session", "mock-admin", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return { user: MOCK_USER };
    }
    return { error: "Invalid email or password" };
  }

  const bcryptjs = await import("bcryptjs");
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

  if (sessionId === "mock-admin") {
    return MOCK_USER;
  }

  const db = await getDb();
  if (!db) return null;

  const user = await db.user.findUnique({
    where: { id: sessionId },
    select: { id: true, name: true, email: true, role: true },
  });

  return user;
}
