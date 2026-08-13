import { NextResponse } from 'next/server';
import { withAuth } from '@/server/middleware/auth.middleware';
import { AuthService } from '@/server/services/auth.service';

export const GET = withAuth(async (req, { user }) => {
  const userProfile = await AuthService.getCurrentUser(user.id);

  if (!userProfile) {
    return NextResponse.json({ error: 'User profile not found' }, { status: 404 });
  }

  return NextResponse.json({ user: userProfile }, { status: 200 });
});
