import type { ConfigRoutes } from '@/src/modules/shared/domain/types/routes';
import type { NextRequest } from 'next/server';

/**
 * Creates route matchers based on the provided routes configuration and request object.
 * @param {import("@/data/types/routes").ConfigRoutes} routes - The routes configuration object containing public, protected, auth, and API routes.
 * @param {import("next/server").NextRequest} req - The Next.js request object.
 * @returns {{
 *  isPublicRoute: boolean,
 *  isProtectedRoute: boolean,
 *  isAuthRoute: boolean,
 *  isApiRoute: boolean
 * }} An object containing boolean values indicating whether the current request path matches public, protected, auth, and API routes.
 */
export const createRouteMatchers = (routes: ConfigRoutes, req: NextRequest) => {
  const { publicRoutes, protectedRoutes, authRoutes, apiRoutes } = routes;
  const pathName = req.nextUrl.pathname;

  const match = (routeList: string[]) => routeList.some((route) => pathName.startsWith(route));

  return {
    isPublicRoute: match(publicRoutes),
    isProtectedRoute: match(protectedRoutes),
    isAuthRoute: match(authRoutes),
    isApiRoute: match(apiRoutes),
  };
};
