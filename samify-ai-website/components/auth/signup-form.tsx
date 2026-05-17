"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Mail, Lock, User, ArrowRight, Github, Chrome } from "lucide-react"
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

export function SignupForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const nextPath = searchParams.get("next") ?? "/"

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [oauthLoading, setOauthLoading] = useState<string | null>(null)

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
    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters")
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${getSiteUrl()}/auth/callback?next=${encodeURIComponent(nextPath)}`,
        data: {
          full_name: fullName,
        },
      },
    })
    setLoading(false)

    if (error) {
      toast.error(error.message)
      return
    }

    if (data.session) {
      toast.success("Account created")
      router.replace(nextPath)
      router.refresh()
      return
    }

    toast.success("Check your email to confirm your account before signing in.")
    router.push("/login")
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
          <Label htmlFor="name">Full Name</Label>
          <div className="relative">
            <User className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="name"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              className="h-12 border-border bg-secondary pl-10"
            />
          </div>
        </div>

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
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-12 border-border bg-secondary pl-10"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm">Confirm password</Label>
          <div className="relative">
            <Lock className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="confirm"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
            {loading ? "Creating account…" : "Create Account"}
            {!loading ? (
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            ) : null}
          </span>
        </Button>
      </form>
    </>
  )
}
