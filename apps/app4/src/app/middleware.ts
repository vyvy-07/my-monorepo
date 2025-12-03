// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  const host = req.headers.get('host');
  if (host) {
    // ✅ Gắn thêm header để server-side fetch biết host nào đang được gọi
    res.headers.set('x-site-host', host);
  }

  return res;
}

// Áp dụng cho mọi route, trừ file tĩnh
export const config = {
  matcher: ['/((?!_next|static|favicon.ico).*)'],
};
