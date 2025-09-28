import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth

  const isApiAuthRoute = nextUrl.pathname.startsWith('/api/auth')
  const isPublicRoute = nextUrl.pathname === '/' || 
                       nextUrl.pathname.startsWith('/signin') || 
                       nextUrl.pathname.startsWith('/signup') ||
                       nextUrl.pathname.startsWith('/forgotpassword') ||
                       nextUrl.pathname.startsWith('/resetpassword') ||
                       nextUrl.pathname.startsWith('/verify') ||
                       nextUrl.pathname.startsWith('/waiting') ||
                       nextUrl.pathname.startsWith('/onboarding')

  if (isApiAuthRoute) {
    return NextResponse.next()
  }

  if (!isLoggedIn && !isPublicRoute) {
    return NextResponse.redirect(new URL('/signin', nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
}