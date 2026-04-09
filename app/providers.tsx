"use client"

import type React from "react"

import { useEffect } from "react"
import { ThemeProvider } from "@/components/theme-provider"

interface ProvidersProps {
  children: React.ReactNode
}

export function Providers({ children }: ProvidersProps) {
  // Handle RTL/LTR direction changes
  useEffect(() => {
    const handleDirChange = () => {
      // Apply any global adjustments needed for RTL layout
      if (document.documentElement.dir === "rtl") {
        document.body.classList.add("rtl-layout")
      } else {
        document.body.classList.remove("rtl-layout")
      }
    }

    // Set up a MutationObserver to watch for dir attribute changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "dir") {
          handleDirChange()
        }
      })
    })

    observer.observe(document.documentElement, { attributes: true })

    // Initial check
    handleDirChange()

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      {children}
    </ThemeProvider>
  )
}

