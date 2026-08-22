"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, ArrowRight } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { apiClient } from "@/lib/api/client"

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      await apiClient.post("/auth/forgot-password", { email })
      toast.success("If an account exists for that email, you will receive a reset link.")
      setEmail("")
    } catch (error: any) {
      toast.error(error.message || "Failed to send reset link")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>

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

        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="group h-12 w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
        >
          <span className="flex items-center justify-center gap-2">
            {loading ? <Spinner className="h-5 w-5" /> : null}
            {loading ? "Sending…" : "Send reset link"}
            {!loading ? (
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            ) : null}
          </span>
        </Button>
      </form>

      <p className="mt-8 text-center text-muted-foreground">
        <Link href="/login" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      </p>
    </>
  )
}
