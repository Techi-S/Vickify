import { NextResponse } from 'next/server';
import { AuthService } from '@/server/services/auth.service';
import { COOKIE_NAME } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 },
      );
    }

    const { user, token } = await AuthService.login(email, password);

    const response = NextResponse.json(
      {
        message: 'Login successful',
        user,
      },
      { status: 200 },
    );

    // Set secure HTTP-only auth cookie
    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Authentication failed' },
      { status: 401 },
    );
  }
}
