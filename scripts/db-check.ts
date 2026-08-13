import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkDatabaseConnection() {
  console.info('Testing connection to PostgreSQL database...');
  try {
    const result = await prisma.$queryRaw`SELECT 1 as connected, NOW() as current_time`;
    console.info('Successfully connected to PostgreSQL database!', result);
    process.exit(0);
  } catch (error: any) {
    console.error('Failed to connect to PostgreSQL database:', error.message);
    console.error('Ensure Docker Compose PostgreSQL container is running (`npm run db:up`)');
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

checkDatabaseConnection();
