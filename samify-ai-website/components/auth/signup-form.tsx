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
import { apiClient } from "@/lib/api/client"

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
    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters")
      return
    }

    setLoading(true)
    try {
      await apiClient.post("/auth/register", { email, password, fullName })
      toast.success("Account created successfully")
      router.replace(nextPath)
      router.refresh()
    } catch (error: any) {
      toast.error(error.message || "Failed to create account")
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
