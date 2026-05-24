import { jwtVerify } from "jose"
import { NextResponse } from "next/server"

const secret = new TextEncoder().encode(process.env.NEXTAUTH_SECRET || "")

async function verifyAuth(token) {
  try {
    const verified = await jwtVerify(token, secret)
    return verified.payload
  } catch (err) {
    return null
  }
}

export async function middleware(request) {
  const { nextUrl } = request
  const token = request.cookies.get("authjs.session-token")?.value ||
                request.cookies.get("__Secure-authjs.session-token")?.value

  const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth")
  const isPublicRoute = ["/", "/about", "/contact", "/events", "/login", "/register"].includes(nextUrl.pathname) || 
                        nextUrl.pathname.startsWith("/events/")
  const isAdminRoute = nextUrl.pathname.startsWith("/admin")
  const isStudentDashboard = nextUrl.pathname.startsWith("/student")

  if (isApiAuthRoute) {
    return NextResponse.next()
  }

  let auth = null
  if (token) {
    auth = await verifyAuth(token)
  }

  const isLoggedIn = !!auth
  const userRole = auth?.role

  if (!isLoggedIn && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", nextUrl))
  }

  if (isAdminRoute && userRole !== "admin") {
    return NextResponse.redirect(new URL("/", nextUrl))
  }

  if (isStudentDashboard && userRole !== "student") {
    return NextResponse.redirect(new URL("/", nextUrl))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
}