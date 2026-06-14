export const HEADER_OFFSET = 80

export function scrollToSection(hash: string) {
  if (!hash || hash === "#") {
    window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }

  const id = hash.startsWith("#") ? hash.slice(1) : hash
  const el = document.getElementById(id)
  if (!el) return

  el.scrollIntoView({ behavior: "smooth", block: "start" })
  window.history.pushState(null, "", `#${id}`)
}
