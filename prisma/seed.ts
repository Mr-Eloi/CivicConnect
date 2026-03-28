import { PrismaClient, IssueCategory, IssueStatus } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("password123", 10);

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: "admin@civicconnect.com" },
    update: {},
    create: {
      email: "admin@civicconnect.com",
      name: "City Administrator",
      passwordHash: password,
      role: "ADMIN",
    },
  });

  // Create Citizen
  const citizen = await prisma.user.upsert({
    where: { email: "citizen@civicconnect.com" },
    update: {},
    create: {
      email: "citizen@civicconnect.com",
      name: "John Citizen",
      passwordHash: password,
      role: "CITIZEN",
    },
  });

  // Create some issues
  const issues = [
    {
      title: "Major Pothole on Oak Street",
      description: "There is a very large pothole near the intersection of Oak and Main that is causing cars to swerve.",
      category: IssueCategory.ROADS,
      status: IssueStatus.PENDING,
      location: "Oak St & Main St",
      userId: citizen.id,
    },
    {
      title: "Street light broken",
      description: "The street light in front of house #42 has been dark for three nights.",
      category: IssueCategory.ELECTRICITY,
      status: IssueStatus.IN_PROGRESS,
      location: "42 Pine Avenue",
      userId: citizen.id,
    },
    {
      title: "Water leak in park",
      description: "There is a constant stream of water coming from the ground near the community center in Central Park.",
      category: IssueCategory.WATER,
      status: IssueStatus.RESOLVED,
      location: "Central Park East",
      userId: citizen.id,
    },
    {
      title: "Missed trash collection",
      description: "Our entire block was skipped during Tuesday's scheduled trash pickup.",
      category: IssueCategory.SANITATION,
      status: IssueStatus.PENDING,
      location: "West Side Residential",
      userId: citizen.id,
    },
  ];

  for (const issue of issues) {
     await prisma.issue.create({ data: issue });
  }

  console.log("Seed data created successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
