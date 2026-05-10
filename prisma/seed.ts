import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const company = await prisma.company.create({
    data: {
      name: "OpenAI",
      slug: "openai",
      industry: "AI",
      city: "San Francisco",
      description: "AI research and deployment company",
    },
  });

  await prisma.review.createMany({
    data: [
      {
        companyId: company.id,
        anonId: "anon_1",

        title: "Amazing mission",
        pros: "Very smart people and exciting work.",
        cons: "Fast pace can become exhausting.",
        advice: "Improve onboarding.",

        rating: 5,
        workLife: 4,
        salary: 5,
        management: 4,
      },

      {
        companyId: company.id,
        anonId: "anon_2",

        title: "Intense environment",
        pros: "Great compensation and growth.",
        cons: "High pressure deadlines.",
        advice: "More realistic planning.",

        rating: 3,
        workLife: 2,
        salary: 5,
        management: 3,
      },
    ],
  });

  console.log("🌱 Seed complete");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });