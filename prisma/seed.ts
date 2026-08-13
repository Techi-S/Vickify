import { PrismaClient, PLATFORM, POST_STATUS, ROLE } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.info('Starting database seed for multi-channel social media CMS...');

  const passwordHash = await bcrypt.hash('AdminSecret123!', 10);

  // Create admin user
  const user = await prisma.user.upsert({
    where: { email: 'admin@local.cms' },
    update: {},
    create: {
      email: 'admin@local.cms',
      name: 'Local Admin',
      passwordHash,
      role: ROLE.ADMIN,
    },
  });

  console.info(`Seeded user: ${user.email} (${user.id}) [Role: ${user.role}]`);

  // Create default team
  const team = await prisma.team.upsert({
    where: { slug: 'default-team' },
    update: {},
    create: {
      name: 'Default Team',
      slug: 'default-team',
      members: {
        create: {
          userId: user.id,
          role: 'OWNER',
        },
      },
    },
  });

  console.info(`Seeded team: ${team.name} (${team.id})`);

  // Create initial master content item
  const masterContent = await prisma.contentItem.create({
    data: {
      teamId: team.id,
      authorId: user.id,
      title: 'Local-First Architecture Announcement',
      masterBody: 'We are thrilled to announce our local-first social media content management platform built on Next.js, Prisma, and PostgreSQL!',
      tags: ['announcement', 'local-first', 'tech'],
      channelPosts: {
        create: [
          {
            platform: PLATFORM.LINKEDIN,
            caption: 'Thrilled to announce our local-first social media CMS! Built with Next.js, Prisma, and PostgreSQL.',
            hashtags: ['LocalFirst', 'NextJS', 'Prisma', 'Tech'],
            status: POST_STATUS.DRAFT,
            timezone: 'Asia/Kolkata',
          },
          {
            platform: PLATFORM.INSTAGRAM,
            caption: 'Launching our local-first social media CMS foundation! 🚀✨',
            hashtags: ['Tech', 'Dev', 'LocalFirst'],
            status: POST_STATUS.DRAFT,
            timezone: 'Asia/Kolkata',
          },
        ],
      },
    },
    include: {
      channelPosts: true,
    },
  });

  console.info(
    `Seeded master ContentItem "${masterContent.title}" with ${masterContent.channelPosts.length} ChannelPosts.`,
  );
}

main()
  .catch((e) => {
    console.error('Error during database seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
