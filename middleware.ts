import { NextResponse } from 'next/server'

export async function middleware(request: Request) {
  // Lightweight middleware for redirecting to /login if cookie missing.
  const url = new URL(request.url)
  if (url.pathname === '/login' || url.pathname.startsWith('/api')) return NextResponse.next()
  const cookie = request.headers.get('cookie') || ''
  if (cookie.includes('ets_quant_session=')) return NextResponse.next()
  return NextResponse.redirect(new URL('/login', request.url))
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico).*)',
}
