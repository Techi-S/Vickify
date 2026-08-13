import prisma from '@/lib/prisma';

export interface DashboardMetrics {
  todayPostsCount: number;
  pendingApprovalsCount: number;
  scheduledPostsCount: number;
  publishedPostsCount: number;
  failedPostsCount: number;
  retryingPostsCount: number;
  futureContentCoverageDays: number;
  connectedSocialAccountsCount: number;
  recentPosts: Array<{
    id: string;
    title: string | null;
    caption: string;
    platform: string;
    status: string;
    scheduledAt: string | null;
    createdAt: string;
  }>;
}

export class DashboardService {
  /**
   * Fetches real-time aggregated metrics from PostgreSQL database via Prisma ORM.
   */
  public static async getDashboardMetrics(): Promise<DashboardMetrics> {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

    try {
      const [
        todayPostsCount,
        pendingApprovalsCount,
        scheduledPostsCount,
        publishedPostsCount,
        failedPostsCount,
        retryingPostsCount,
        connectedSocialAccountsCount,
        latestScheduledPost,
        recentPostsList,
      ] = await Promise.all([
        prisma.channelPost.count({
          where: {
            scheduledAt: {
              gte: startOfToday,
              lte: endOfToday,
            },
          },
        }),
        prisma.approval.count({
          where: {
            status: 'PENDING',
          },
        }),
        prisma.channelPost.count({
          where: {
            status: 'SCHEDULED',
          },
        }),
        prisma.channelPost.count({
          where: {
            status: 'PUBLISHED',
          },
        }),
        prisma.channelPost.count({
          where: {
            status: 'FAILED',
          },
        }),
        prisma.channelPost.count({
          where: {
            status: 'RETRYING',
          },
        }),
        prisma.socialAccount.count({
          where: {
            isActive: true,
          },
        }),
        prisma.channelPost.findFirst({
          where: {
            status: 'SCHEDULED',
            scheduledAt: {
              gte: now,
            },
          },
          orderBy: {
            scheduledAt: 'desc',
          },
          select: {
            scheduledAt: true,
          },
        }),
        prisma.channelPost.findMany({
          take: 6,
          orderBy: {
            createdAt: 'desc',
          },
          select: {
            id: true,
            title: true,
            caption: true,
            platform: true,
            status: true,
            scheduledAt: true,
            createdAt: true,
          },
        }),
      ]);

      // Calculate future content coverage in days
      let futureContentCoverageDays = 0;
      if (latestScheduledPost && latestScheduledPost.scheduledAt) {
        const diffTime = latestScheduledPost.scheduledAt.getTime() - now.getTime();
        futureContentCoverageDays = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
      }

      return {
        todayPostsCount,
        pendingApprovalsCount,
        scheduledPostsCount,
        publishedPostsCount,
        failedPostsCount,
        retryingPostsCount,
        futureContentCoverageDays,
        connectedSocialAccountsCount,
        recentPosts: recentPostsList.map((post) => ({
          id: post.id,
          title: post.title,
          caption: post.caption,
          platform: post.platform,
          status: post.status,
          scheduledAt: post.scheduledAt ? post.scheduledAt.toISOString() : null,
          createdAt: post.createdAt.toISOString(),
        })),
      };
    } catch (error: any) {
      console.warn('PostgreSQL database currently unreachable for dashboard query:', error?.message);
      // Fallback empty metrics if database server container is down
      return {
        todayPostsCount: 0,
        pendingApprovalsCount: 0,
        scheduledPostsCount: 0,
        publishedPostsCount: 0,
        failedPostsCount: 0,
        retryingPostsCount: 0,
        futureContentCoverageDays: 0,
        connectedSocialAccountsCount: 0,
        recentPosts: [],
      };
    }
  }
}
