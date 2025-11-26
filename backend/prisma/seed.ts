import { PrismaClient, DealStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Очистити поточні дані
  await prisma.deal.deleteMany();
  await prisma.client.deleteMany();

  // Створити 10 клієнтів
  const clients = await Promise.all(
    Array.from({ length: 10 }).map((_, index) => {
      const i = index + 1;
      return prisma.client.create({
        data: {
          name: `Client ${i}`,
          email: `client${i}@example.com`,
          phone: i % 3 === 0 ? `+38050000${String(i).padStart(3, '0')}` : null,
        },
      });
    }),
  );

  const clientIds = clients.map((c) => c.id);

  const statuses: DealStatus[] = [
    DealStatus.NEW,
    DealStatus.IN_PROGRESS,
    DealStatus.WON,
    DealStatus.LOST,
  ];

  // Створити 5 угод
  const dealsData = Array.from({ length: 5 }).map((_, index) => {
    const i = index + 1;
    const clientId = clientIds[index % clientIds.length];
    const status = statuses[index % statuses.length];

    return {
      title: `Deal ${i}`,
      amount: 1000 + i * 50,
      status,
      clientId,
    };
  });

  await prisma.deal.createMany({
    data: dealsData,
  });

  console.log('Seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


