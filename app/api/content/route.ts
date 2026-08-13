import { NextResponse } from 'next/server';
import { withAuth } from '@/server/middleware/auth.middleware';

export const POST = withAuth(
  async (req, { user }) => {
    return NextResponse.json({
      message: 'Content creation endpoint accessed successfully',
      actor: user,
    });
  },
  { allowedRoles: ['ADMIN', 'EDITOR'] },
);
