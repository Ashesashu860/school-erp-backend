import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const DEMO_SCHOOL = {
  name: "Demo International School",
  institutionType: "K-12 School",
  educationBoard: "CBSE",
  affiliationKey: "CBSE/AFF/000001",
  officialEmail: "admin@demoschool.edu",
  primaryPhone: "+910000000000",
};

const DEMO_ADMIN = {
  name: "Demo Admin",
  email: "admin@demoschool.edu",
  phone: "+910000000000",
  password: "Admin@123",
  role: "ADMIN",
} as const;

async function main(): Promise<void> {
  const existing = await prisma.school.findFirst({
    where: { officialEmail: DEMO_SCHOOL.officialEmail },
  });

  const school =
    existing ??
    (await prisma.school.create({
      data: { ...DEMO_SCHOOL, status: "ACTIVE" },
    }));

  const passwordHash = await bcrypt.hash(DEMO_ADMIN.password, 10);

  await prisma.user.upsert({
    where: {
      schoolId_email: { schoolId: school.id, email: DEMO_ADMIN.email },
    },
    update: { passwordHash, name: DEMO_ADMIN.name, role: DEMO_ADMIN.role },
    create: {
      schoolId: school.id,
      name: DEMO_ADMIN.name,
      email: DEMO_ADMIN.email,
      phone: DEMO_ADMIN.phone,
      passwordHash,
      role: DEMO_ADMIN.role,
    },
  });

  console.log(
    `Seeded school "${school.name}" (${school.id}) with admin ${DEMO_ADMIN.email} / ${DEMO_ADMIN.password}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    void prisma.$disconnect();
  });
