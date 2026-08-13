import { NextResponse } from 'next/server';
import { withAuth } from '@/server/middleware/auth.middleware';

export const GET = withAuth(
  async (req, { user }) => {
    return NextResponse.json({
      message: 'Admin users management endpoint accessed successfully',
      actor: user,
    });
  },
  { allowedRoles: ['ADMIN'], requiredPermissions: ['MANAGE_USERS'] },
);
