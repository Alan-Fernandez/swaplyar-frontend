import { NextResponse } from 'next/server';
import { auth } from './src/modules/auth/auth';
import { configRoutes } from './src/modules/shared/infrastructure/constants';
import { createRouteMatchers } from './src/modules/shared/infrastructure/constants/route';

export default auth((req) => {
  try {
    const { nextUrl } = req;
    const pathname = nextUrl.pathname;

    // Early return for static files to prevent middleware interception
    if (
      pathname.startsWith('/_next') ||
      pathname.startsWith('/static') ||
      pathname.includes('.') ||
      pathname.includes('favicon.ico')
    ) {
      return NextResponse.next();
    }

    const { isProtectedRoute, isAuthRoute } = createRouteMatchers(configRoutes, req);

    const isLoggedIn = !!req.auth;

    if (isProtectedRoute && !isLoggedIn) {
      return NextResponse.redirect(new URL('/es/iniciar-sesion', req.url));
    }

    if (isLoggedIn && pathname === '/es/inicio') {
      return NextResponse.redirect(new URL('/es/auth/solicitud', req.url));
    }

    // 3) Si ya está logueado y visita rutas de Autenticación (Login/Registro)
    // Usamos 'isAuthRoute' para detectar si está intentando loguearse de nuevo
    if (isLoggedIn && isAuthRoute) {
      return NextResponse.redirect(new URL('/es/auth/solicitud', req.url));
    }

    // 4) Bloqueo de acceso directo a formularios específicos
    if (pathname === '/es/inicio/formulario-de-solicitud') {
      const hasRequestPass = req.cookies.get('requestPass');

      if (hasRequestPass?.value === '1') {
        const res = NextResponse.next();
        res.cookies.set('requestPass', '', { maxAge: 0, path: '/' });
        return res;
      }

      const referer = req.headers.get('referer');
      try {
        if (!referer) {
          return NextResponse.redirect(new URL('/', req.url));
        }
        const refUrl = new URL(referer);
        const curUrl = new URL(req.url);

        if (refUrl.origin !== curUrl.origin) {
          return NextResponse.redirect(new URL('/', req.url));
        }
      } catch {
        return NextResponse.redirect(new URL('/', req.url));
      }
    }

    return NextResponse.next();

  } catch (err) {
    console.error('Error de servidor en middleware:', err);
    return NextResponse.redirect(new URL('/error-500', req.url));
  }
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};