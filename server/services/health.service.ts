import prisma from '@/lib/prisma';
import { HealthCheckResponse } from '../validators/health.validator';

export class HealthService {
  /**
   * Checks the application and PostgreSQL database connectivity status.
   */
  public static async getHealthStatus(): Promise<{
    statusCode: number;
    data: HealthCheckResponse;
  }> {
    try {
      // Execute raw query to verify database response time & connection
      await prisma.$queryRaw`SELECT 1`;

      return {
        statusCode: 200,
        data: {
          status: 'ok',
          database: 'connected',
        },
      };
    } catch (error: any) {
      console.error('Database connection health check failed:', error?.message || error);

      return {
        statusCode: 503,
        data: {
          status: 'ok', // API route is running
          database: 'disconnected',
          error: error?.message || 'Database ping failed',
        },
      };
    }
  }
}
