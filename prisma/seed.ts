import "dotenv/config";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "../src/generated/prisma/client";
import bcryptjs from "bcryptjs";

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL!,
  authToken: process.env.AUTH_TOKEN,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcryptjs.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@vividus.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@vividus.com",
      password: hashedPassword,
      role: "admin",
    },
  });

  const services = [
    {
      id: "general-consultation",
      name: "General Consultation",
      description: "Comprehensive health evaluation and consultation",
      duration: 30,
      price: 75,
    },
    {
      id: "annual-physical-exam",
      name: "Annual Physical Exam",
      description: "Complete annual health screening",
      duration: 60,
      price: 150,
    },
    {
      id: "follow-up-visit",
      name: "Follow-Up Visit",
      description: "Follow-up consultation for ongoing treatment",
      duration: 20,
      price: 50,
    },
    {
      id: "vaccination",
      name: "Vaccination",
      description: "Routine immunization and vaccine administration",
      duration: 15,
      price: 35,
    },
    {
      id: "lab-work-review",
      name: "Lab Work Review",
      description: "Review and discussion of laboratory results",
      duration: 20,
      price: 45,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { id: service.id },
      update: {},
      create: {
        ...service,
        isActive: true,
      },
    });
  }

  await prisma.setting.upsert({
    where: { key: "clinic_name" },
    update: {},
    create: { key: "clinic_name", value: "Vividus Health Care" },
  });

  await prisma.setting.upsert({
    where: { key: "clinic_phone" },
    update: {},
    create: { key: "clinic_phone", value: "(555) 123-4567" },
  });

  await prisma.setting.upsert({
    where: { key: "clinic_email" },
    update: {},
    create: { key: "clinic_email", value: "info@vividus.com" },
  });

  await prisma.setting.upsert({
    where: { key: "clinic_address" },
    update: {},
    create: {
      key: "clinic_address",
      value: "123 Health Avenue, Medical City, MC 12345",
    },
  });

  await prisma.setting.upsert({
    where: { key: "clinic_hours" },
    update: {},
    create: {
      key: "clinic_hours",
      value: JSON.stringify({
        monday: { open: "08:00", close: "17:00", isOpen: true },
        tuesday: { open: "08:00", close: "17:00", isOpen: true },
        wednesday: { open: "08:00", close: "17:00", isOpen: true },
        thursday: { open: "08:00", close: "17:00", isOpen: true },
        friday: { open: "08:00", close: "16:00", isOpen: true },
        saturday: { open: "09:00", close: "13:00", isOpen: true },
        sunday: { open: "00:00", close: "00:00", isOpen: false },
      }),
    },
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
