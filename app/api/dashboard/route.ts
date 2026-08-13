import { NextResponse } from 'next/server';
import { withAuth } from '@/server/middleware/auth.middleware';

export const GET = withAuth(
  async (req, { user }) => {
    return NextResponse.json({
      message: 'Dashboard read-only endpoint accessed successfully',
      actor: user,
    });
  },
  { allowedRoles: ['ADMIN', 'EDITOR', 'REVIEWER', 'VIEWER'], requiredPermissions: ['READ_ONLY'] },
);
