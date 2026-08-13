import prisma from '@/lib/prisma';
import { verifyPassword, signJwtToken, verifyJwtToken } from '@/lib/auth';
import { ROLE } from '@prisma/client';
import { Permission, ROLE_PERMISSIONS, AuthUser } from '../types/auth.types';

export class AuthService {
  /**
   * Real user authentication with hashed password verification.
   */
  public static async login(email: string, password?: string): Promise<{
    user: AuthUser;
    token: string;
  }> {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValidPassword = await verifyPassword(password, user.passwordHash);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    const token = signJwtToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    };
  }

  /**
   * Fetches current authenticated user profile by token payload.
   */
  public static async getCurrentUser(userId: string): Promise<AuthUser | null> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    });

    return user;
  }

  /**
   * Checks if a given role possesses a specific permission.
   */
  public static hasPermission(role: ROLE, permission: Permission): boolean {
    const permissions = ROLE_PERMISSIONS[role] || [];
    return permissions.includes(permission);
  }

  /**
   * Checks if a given user role is present in allowed roles array.
   */
  public static hasRole(role: ROLE, allowedRoles: ROLE[]): boolean {
    return allowedRoles.includes(role);
  }

  /**
   * Parses token from Cookie string or Authorization Bearer header.
   */
  public static extractToken(req: Request): string | null {
    // Check Authorization header
    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }

    // Check Cookie header
    const cookieHeader = req.headers.get('cookie');
    if (cookieHeader) {
      const match = cookieHeader.match(/auth_token=([^;]+)/);
      if (match) {
        return match[1];
      }
    }

    return null;
  }
}
