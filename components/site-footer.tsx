import { AnchorLink } from "@/components/anchor-link"
import { footerLinks, sectionHref } from "@/lib/nav"

export function SiteFooter() {
  return (
    <footer id="footer" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-xl font-semibold tracking-tight text-foreground">
              MAISON ÉCLAT
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              오래 머무는 옷을 짓는 현대 패션 브랜드.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-medium tracking-wide text-foreground">
                {title}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <AnchorLink
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </AnchorLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © 2026 MAISON ÉCLAT. All rights reserved.
          </p>
          <div className="flex gap-6">
            <AnchorLink
              href={sectionHref("contact")}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              개인정보처리방침
            </AnchorLink>
            <AnchorLink
              href={sectionHref("contact")}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              이용약관
            </AnchorLink>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
