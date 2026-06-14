"use client"

import { type MouseEvent, type ReactNode } from "react"
import { scrollToSection } from "@/lib/scroll"

type AnchorLinkProps = {
  href: string
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function AnchorLink({ href, children, className, onClick }: AnchorLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return

    e.preventDefault()
    scrollToSection(href)
    onClick?.()
  }

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  )
}
