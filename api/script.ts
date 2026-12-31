import { prisma } from "./lib/prisma.js";

async function main() {
  // Create a new user with a post
  const request = await prisma.request.create({
    data: {
      title: "Alice",
      category: "Plumbing Work",
      budgetAed: 100,
      city: "Wonderland",
    },
  });
  console.log("Created user:", request);

  // Fetch all users with their posts
  const allRequests = await prisma.request.findMany();
  console.log("All requests:", JSON.stringify(allRequests, null, 2));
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
