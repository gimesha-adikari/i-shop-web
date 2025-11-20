import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    const url = req.nextUrl.clone();
    const pathname = req.nextUrl.pathname;

    if (pathname.startsWith("/admin")) {
        const access = req.cookies.get("ishop.accessToken") ?? req.cookies.get("accessToken");
        if (!access) {
            url.pathname = "/admin/login";
            return NextResponse.redirect(url);
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*", "/admin"],
};
