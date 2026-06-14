"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { AnchorLink } from "@/components/anchor-link"
import { navItems, sectionHref } from "@/lib/nav"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <AnchorLink
          href={sectionHref("top")}
          className="font-serif text-xl font-semibold tracking-tight text-foreground"
        >
          MAISON ÉCLAT
        </AnchorLink>

        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <AnchorLink
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </AnchorLink>
          ))}
        </nav>

        <AnchorLink
          href={sectionHref("contact")}
          className="hidden border border-foreground px-5 py-2 text-sm tracking-wide text-foreground transition-colors hover:bg-foreground hover:text-background md:inline-block"
        >
          문의하기
        </AnchorLink>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-foreground md:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border bg-background px-6 py-4 md:hidden">
          {navItems.map((item) => (
            <AnchorLink
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-2 text-base text-foreground"
            >
              {item.label}
            </AnchorLink>
          ))}
          <AnchorLink
            href={sectionHref("contact")}
            onClick={() => setOpen(false)}
            className="mt-2 border border-foreground px-5 py-2 text-center text-sm text-foreground"
          >
            문의하기
          </AnchorLink>
        </nav>
      )}
    </header>
  )
}
