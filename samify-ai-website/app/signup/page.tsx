import { Suspense } from "react"
import { AuthShell } from "@/components/auth/auth-shell"
import { SignupForm } from "@/components/auth/signup-form"

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Start your AI journey with Samify"
      alternatePrompt="Already have an account?"
      alternateHref="/login"
      alternateLabel="Sign in"
    >
      <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-muted" />}>
        <SignupForm />
      </Suspense>
    </AuthShell>
  )
}
