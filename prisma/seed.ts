import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create user with fixed ID for server actions
  const user = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: { id: "admin-user-id" },
    create: {
      id: "admin-user-id",
      name: "Admin User",
      email: "admin@example.com",
    },
  });

  // Create events
  await prisma.event.createMany({
    data: [
      {
        title: "Next.js Conference 2024",
        description: "Annual Next.js conference featuring the latest updates and best practices.",
        date: new Date("2024-06-15"),
        location: "San Francisco, CA",
        capacity: 500,
        type: "CONFERENCE",
        createdBy: user.id,
      },
      {
        title: "React Summit",
        description: "The biggest React conference of the year with industry leaders.",
        date: new Date("2024-07-20"),
        location: "New York, NY",
        capacity: 800,
        type: "CONFERENCE",
        createdBy: user.id,
      },
      {
        title: "TypeScript Workshop",
        description: "Hands-on workshop covering advanced TypeScript patterns.",
        date: new Date("2024-08-10"),
        location: "Austin, TX",
        capacity: 100,
        type: "COMMUNITY",
        createdBy: user.id,
      },
    ],
  });

  console.log("✅ Database seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
