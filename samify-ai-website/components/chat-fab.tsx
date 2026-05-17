"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function ChatFAB() {
  const [isVisible, setIsVisible] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    // Show FAB after a short delay
    const timer = setTimeout(() => setIsVisible(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  // Don't show on the chatbot page itself
  if (pathname === "/chatbot") return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4"
        >
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.5 }}
            className="glass rounded-2xl p-3 pr-8 text-sm shadow-xl relative"
          >
            <p className="font-medium">Need help? Chat with Samify AI</p>
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>

          <Link href="/chatbot">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent shadow-[0_0_40px_-10px_var(--primary)] transition-shadow hover:shadow-[0_0_60px_-15px_var(--primary)]"
            >
              <Bot className="h-8 w-8 text-primary-foreground transition-transform group-hover:scale-110" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                1
              </span>
            </motion.button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
