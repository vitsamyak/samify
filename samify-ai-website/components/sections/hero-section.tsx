"use client"

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { useProStatus } from "@/hooks/use-pro-status"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isScrollDriven = !prefersReducedMotion
  const isPro = useProStatus()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const contentOpacity = useTransform(scrollYProgress, [0.8, 1], [1, 0])
  const contentY = useTransform(scrollYProgress, [0.8, 1], [0, -50])

  const blobPrimaryY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const blobAccentY = useTransform(scrollYProgress, [0, 1], [0, -200])
  const blobPrimaryScale = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1.12, 1.05])
  const blobAccentScale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 1.18, 1.08])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 72])
  const ringScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1.06, 1.14])
  const innerRingRotate = useTransform(scrollYProgress, [0, 1], [0, -48])
  const meshOpacity = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [0.55, 0.85, 0.7, 0.45])
  const highlightX = useTransform(scrollYProgress, [0, 1], [0, -40])
  const highlightY = useTransform(scrollYProgress, [0, 1], [0, -90])

  return (
    <section
      ref={containerRef}
      className={`relative bg-background ${isScrollDriven ? "h-[300vh]" : "flex min-h-screen items-center justify-center pt-32 pb-20"}`}
    >
      <div
        className={`${isScrollDriven ? "sticky top-0 h-screen w-full overflow-hidden" : "relative z-10 w-full"}`}
      >
        {isScrollDriven && (
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="absolute inset-0 bg-background" />
            <div className="absolute inset-0 grid-background opacity-[0.22] dark:opacity-[0.14]" />

            <motion.div
              style={{ opacity: meshOpacity }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_-5%,color-mix(in_oklch,var(--primary)_32%,transparent),transparent_55%),radial-gradient(ellipse_70%_50%_at_100%_60%,color-mix(in_oklch,var(--accent)_22%,transparent),transparent_50%),radial-gradient(ellipse_60%_45%_at_0%_80%,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_45%)]"
            />

            <motion.div
              style={{ y: blobPrimaryY, scale: blobPrimaryScale }}
              className="pointer-events-none absolute -top-[18%] left-[8%] h-[min(72vw,520px)] w-[min(72vw,520px)] rounded-full bg-primary/30 blur-[100px] dark:bg-primary/25"
            />
            <motion.div
              style={{ y: blobAccentY, scale: blobAccentScale }}
              className="pointer-events-none absolute -bottom-[22%] -right-[12%] h-[min(95vw,640px)] w-[min(95vw,640px)] rounded-full bg-accent/25 blur-[120px] dark:bg-accent/22"
            />
            <motion.div
              style={{ y: highlightY, x: highlightX }}
              className="pointer-events-none absolute top-[38%] right-[5%] h-[min(40vw,280px)] w-[min(40vw,280px)] rounded-full bg-foreground/[0.06] blur-[80px] dark:bg-foreground/[0.09]"
            />

            <motion.div
              style={{
                rotate: ringRotate,
                scale: ringScale,
                left: "50%",
                top: "48%",
                x: "-50%",
                y: "-50%",
              }}
              className="pointer-events-none absolute h-[min(88vmin,720px)] w-[min(88vmin,720px)] rounded-full border-2 border-dashed border-primary/30"
            />
            <motion.div
              style={{
                rotate: innerRingRotate,
                scale: ringScale,
                left: "50%",
                top: "48%",
                x: "-50%",
                y: "-50%",
              }}
              className="pointer-events-none absolute h-[min(62vmin,480px)] w-[min(62vmin,480px)] rounded-full border border-muted-foreground/20"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-transparent to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/25 via-transparent to-background/25" />
          </div>
        )}

        {!isScrollDriven && (
          <div className="absolute inset-0 z-0 grid-background opacity-50" />
        )}

        <motion.div
          style={isScrollDriven ? { opacity: contentOpacity, y: contentY } : {}}
          className={`relative z-10 mx-auto max-w-7xl px-6 text-center ${isScrollDriven ? "pt-[30vh]" : ""}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mb-8 inline-flex items-center gap-2 rounded-full bg-background/50 px-4 py-2 backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm text-foreground">Now available worldwide</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 text-5xl leading-tight font-bold drop-shadow-xl md:text-7xl lg:text-8xl"
          >
            <span className="text-foreground">The Future of</span>
            <br />
            <span className="animate-gradient bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Artificial Intelligence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mb-10 max-w-2xl text-lg font-medium text-muted-foreground drop-shadow-md md:text-xl"
          >
            Samify combines the best features of ChatGPT, Gemini, Claude, and Cursor into one
            revolutionary platform. Experience AI like never before.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/chatbot" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="glow-primary group w-full bg-gradient-to-r from-primary to-accent px-8 py-6 text-lg text-primary-foreground shadow-xl transition-all hover:opacity-90"
              >
                {isPro ? "Go to Chatbot" : "Start for Free"}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="glass w-full sm:w-auto border-border px-8 py-6 text-lg text-foreground shadow-xl backdrop-blur-md hover:bg-secondary"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
