"use client"

import { useEffect } from "react"
import { scrollToSection } from "@/lib/scroll"

export function HashScrollHandler() {
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    requestAnimationFrame(() => {
      scrollToSection(hash)
    })
  }, [])

  return null
}
