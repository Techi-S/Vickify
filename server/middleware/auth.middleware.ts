import { NextResponse } from 'next/server';
import { verifyJwtToken } from '@/lib/auth';
import { AuthService } from '../services/auth.service';
import { ROLE } from '@prisma/client';
import { Permission, AuthUser } from '../types/auth.types';

export interface AuthorizeOptions {
  allowedRoles?: ROLE[];
  requiredPermissions?: Permission[];
}

export type AuthRouteHandler = (
  req: Request,
  context: { user: AuthUser; [key: string]: any },
) => Promise<Response>;

/**
 * Server-side authorization wrapper for Next.js App Router API Routes.
 * Guarantees strict authentication and server-side RBAC validation.
 */
export function withAuth(handler: AuthRouteHandler, options: AuthorizeOptions = {}) {
  return async (req: Request, routeContext?: any) => {
    const token = AuthService.extractToken(req);

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized: Missing or invalid authentication token' },
        { status: 401 },
      );
    }

    const decoded = verifyJwtToken(token);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Unauthorized: Invalid or expired authentication token' },
        { status: 401 },
      );
    }

    // Role check (if specified)
    if (options.allowedRoles && options.allowedRoles.length > 0) {
      if (!AuthService.hasRole(decoded.role, options.allowedRoles)) {
        return NextResponse.json(
          {
            error: `Forbidden: Access restricted. Role '${decoded.role}' is not authorized. Required: [${options.allowedRoles.join(', ')}]`,
          },
          { status: 403 },
        );
      }
    }

    // Permission check (if specified)
    if (options.requiredPermissions && options.requiredPermissions.length > 0) {
      const hasAllPermissions = options.requiredPermissions.every((perm) =>
        AuthService.hasPermission(decoded.role, perm),
      );

      if (!hasAllPermissions) {
        return NextResponse.json(
          {
            error: `Forbidden: Access restricted. Role '${decoded.role}' lacks required permissions: [${options.requiredPermissions.join(', ')}]`,
          },
          { status: 403 },
        );
      }
    }

    const user: AuthUser = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };

    return handler(req, { ...routeContext, user });
  };
}
