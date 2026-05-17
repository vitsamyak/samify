"use client"

import { useState, useEffect } from "react"

export function useProStatus() {
  const [isPro, setIsPro] = useState(false)

  useEffect(() => {
    // Check initial state
    const status = localStorage.getItem("isPro") === "true"
    setIsPro(status)

    // Listen for storage changes across tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "isPro") {
        setIsPro(e.newValue === "true")
      }
    }

    // Custom event to listen for changes within the same window
    const handleLocalChange = () => {
      setIsPro(localStorage.getItem("isPro") === "true")
    }

    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("proStatusChanged", handleLocalChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("proStatusChanged", handleLocalChange)
    }
  }, [])

  return isPro
}
