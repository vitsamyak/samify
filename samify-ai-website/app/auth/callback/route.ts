import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)
  )
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const code = url.searchParams.get("code")
  const nextPath = url.searchParams.get("next") ?? "/"

  if (!code || !hasSupabaseEnv()) {
    return NextResponse.redirect(new URL("/login?error=auth", url.origin))
  }

  try {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(new URL(nextPath, url.origin))
    }
  } catch {
    // Missing env (if check drifted) or exchange failure
  }

  return NextResponse.redirect(new URL("/login?error=auth", url.origin))
}
