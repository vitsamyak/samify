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
import { apiClient } from "@/lib/api/client"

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

  async function handleGoogleOAuth() {
    setOauthLoading("google")
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || '/api'
    window.location.assign(`${backendUrl}/auth/google?next=${encodeURIComponent(nextPath)}`)
  }

  async function handleGithubOAuth() {
    setOauthLoading("github")
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || '/api'
    window.location.assign(`${backendUrl}/auth/github?next=${encodeURIComponent(nextPath)}`)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      await apiClient.post("/auth/login", { email, password })
      toast.success("Signed in")
      
      // Need a slight delay before navigating so cookies can be set if needed, though they are already set in response
      router.replace(nextPath)
      router.refresh()
    } catch (error: any) {
      toast.error(error.message || "Failed to sign in")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>

      <div className="mb-6 space-y-3">
        <Button
          type="button"
          variant="outline"
          className="h-12 w-full justify-start gap-3"
          disabled={!!oauthLoading}
          onClick={handleGoogleOAuth}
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
          onClick={handleGithubOAuth}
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
