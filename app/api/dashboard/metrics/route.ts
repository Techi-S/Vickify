import { NextResponse } from 'next/server';
import { DashboardService } from '@/server/services/dashboard.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const metrics = await DashboardService.getDashboardMetrics();
    return NextResponse.json(metrics, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to retrieve dashboard metrics' },
      { status: 500 },
    );
  }
}
