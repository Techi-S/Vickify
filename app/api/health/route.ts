import { NextResponse } from 'next/server';
import { HealthService } from '@/server/services/health.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { statusCode, data } = await HealthService.getHealthStatus();
    return NextResponse.json(data, { status: statusCode });
  } catch (err: any) {
    return NextResponse.json(
      {
        status: 'error',
        database: 'disconnected',
        message: err?.message || 'Internal Server Error',
      },
      { status: 500 },
    );
  }
}
