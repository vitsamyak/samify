"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Mail, Lock, ArrowRight, Github, Chrome } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client"

function getSiteUrl() {
  if (typeof window === "undefined") return ""
  return window.location.origin
}

function oauthRedirectTo(next: string) {
  return `${getSiteUrl()}/auth/callback?next=${encodeURIComponent(next)}`
}

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const nextPath = searchParams.get("next") ?? "/"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [oauthLoading, setOauthLoading] = useState<string | null>(null)

  useEffect(() => {
    if (searchParams.get("error") === "auth") {
      toast.error("Authentication failed. Try again or use another method.")
    }
  }, [searchParams])

  async function handleOAuth(provider: "google" | "github") {
    if (!isSupabaseConfigured()) {
      toast.error("Supabase is not configured. Add credentials to .env.local.")
      return
    }
    setOauthLoading(provider)
    const supabase = createClient()
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: oauthRedirectTo(nextPath),
      },
    })
    if (error) {
      toast.error(error.message)
      setOauthLoading(null)
      return
    }
    if (data.url) {
      window.location.assign(data.url)
    } else {
      setOauthLoading(null)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isSupabaseConfigured()) {
      toast.error("Supabase is not configured. Add credentials to .env.local.")
      return
    }
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      toast.error(error.message)
      return
    }
    toast.success("Signed in")
    router.replace(nextPath)
    router.refresh()
  }

  return (
    <>
      {!isSupabaseConfigured() && (
        <Alert variant="destructive" className="mb-6">
          <AlertTitle>Supabase not configured</AlertTitle>
          <AlertDescription>
            Add <code className="rounded bg-muted px-1">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code className="rounded bg-muted px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
            <code className="rounded bg-muted px-1">.env.local</code>, then restart the dev server.
          </AlertDescription>
        </Alert>
      )}

      <div className="mb-6 space-y-3">
        <Button
          type="button"
          variant="outline"
          className="h-12 w-full justify-start gap-3"
          disabled={!!oauthLoading}
          onClick={() => handleOAuth("google")}
        >
          {oauthLoading === "google" ? (
            <Spinner className="h-5 w-5" />
          ) : (
            <Chrome className="h-5 w-5" />
          )}
          Continue with Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-12 w-full justify-start gap-3"
          disabled={!!oauthLoading}
          onClick={() => handleOAuth("github")}
        >
          {oauthLoading === "github" ? (
            <Spinner className="h-5 w-5" />
          ) : (
            <Github className="h-5 w-5" />
          )}
          Continue with GitHub
        </Button>
      </div>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-background px-4 text-muted-foreground">or continue with email</span>
        </div>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <div className="relative">
            <Mail className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-12 border-border bg-secondary pl-10"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="/forgot-password" className="text-sm text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-12 border-border bg-secondary pl-10"
            />
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="group h-12 w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
        >
          <span className="flex items-center justify-center gap-2">
            {loading ? <Spinner className="h-5 w-5" /> : null}
            {loading ? "Signing in…" : "Sign In"}
            {!loading ? (
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            ) : null}
          </span>
        </Button>
      </form>
    </>
  )
}
