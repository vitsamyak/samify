"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Sparkles } from "lucide-react"

type AuthShellProps = {
  title: string
  description: string
  children: React.ReactNode
  showAlternate?: boolean
  alternatePrompt?: string
  alternateHref?: string
  alternateLabel?: string
}

export function AuthShell({
  title,
  description,
  children,
  showAlternate = true,
  alternatePrompt,
  alternateHref,
  alternateLabel,
}: AuthShellProps) {
  return (
    <main className="flex min-h-screen">
      <div className="flex flex-1 items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <Link href="/" className="mb-12 flex items-center gap-2">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent glow-primary"
            >
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </motion.div>
            <span className="text-2xl font-bold text-foreground">Samify</span>
          </Link>

          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-foreground">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>

          {children}

          {showAlternate && alternatePrompt && alternateHref && alternateLabel && (
            <p className="mt-8 text-center text-muted-foreground">
              {alternatePrompt}{" "}
              <Link href={alternateHref} className="font-medium text-primary hover:underline">
                {alternateLabel}
              </Link>
            </p>
          )}

          <p className="mt-6 text-center text-xs text-muted-foreground">
            By continuing, you agree to our{" "}
            <Link href="#" className="text-primary hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative hidden flex-1 overflow-hidden lg:flex"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
        <div className="absolute inset-0 grid-background opacity-50" />

        <motion.div
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-primary/30 blur-[100px]"
        />
        <motion.div
          animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-accent/30 blur-[100px]"
        />

        <div className="relative z-10 flex w-full flex-col items-center justify-center p-12">
          <div className="three-d-placeholder animate-float mb-8 flex h-80 w-full max-w-md items-center justify-center">
            <div className="text-center">
              <Sparkles className="mx-auto mb-4 h-20 w-20 text-primary" />
              <p className="text-lg text-muted-foreground">Samify AI</p>
              <p className="text-sm text-muted-foreground/60">Your unified AI workspace</p>
            </div>
          </div>

          <div className="max-w-md text-center">
            <p className="mb-4 text-2xl font-semibold text-foreground">
              &ldquo;Samify has completely transformed how I work. It&apos;s like having a genius
              assistant available 24/7.&rdquo;
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-primary-foreground">
                SC
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">Sarah Chen</div>
                <div className="text-sm text-muted-foreground">CTO at TechVenture</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  )
}
