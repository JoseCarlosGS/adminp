import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getSession } from '@/app/lib/auth'

const protectedRoutes = ['/dashboard']
const adminRoutes = ['/dashboard/products']

export async function middleware(request: NextRequest) {
  const session = await getSession();
  const { pathname } = request.nextUrl

  // Redirect to login if trying to access a protected route without a session
  if (!session && protectedRoutes.some((route) => pathname.startsWith(route))) {
    const absoluteURL = new URL('/login', request.nextUrl.origin)
    return NextResponse.redirect(absoluteURL.toString())
  }

  // Redirect to dashboard if trying to access login page with a session
  if (session && pathname === '/login') {
    const absoluteURL = new URL('/dashboard', request.nextUrl.origin)
    return NextResponse.redirect(absoluteURL.toString())
  }
  
  // Redirect to unauthorized page if a non-admin tries to access an admin route
  if (session && adminRoutes.some((route) => pathname.startsWith(route)) && session.user?.rol !== 'admin') {
    const absoluteURL = new URL('/unauthorized', request.nextUrl.origin)
    return NextResponse.redirect(absoluteURL.toString())
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
