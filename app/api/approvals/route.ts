import { NextResponse } from 'next/server';
import { withAuth } from '@/server/middleware/auth.middleware';

export const POST = withAuth(
  async (req, { user }) => {
    return NextResponse.json({
      message: 'Reviewer approval endpoint accessed successfully',
      actor: user,
    });
  },
  { allowedRoles: ['ADMIN', 'REVIEWER'], requiredPermissions: ['APPROVE_REJECT'] },
);
