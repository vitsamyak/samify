import { NextResponse, type NextRequest } from "next/server"

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })

  // The custom backend token is valid for 7 days and does not need 
  // to be refreshed on every single route request.
  // Bypassing this fetch prevents Next.js Edge runtime from hanging 
  // on initial page load or exhausting connection pools.

  return response
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
