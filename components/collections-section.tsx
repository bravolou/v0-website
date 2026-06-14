import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { AnchorLink } from "@/components/anchor-link"
import { sectionHref } from "@/lib/nav"

const collections = [
  {
    name: "에센셜 코트",
    season: "2026 가을·겨울",
    image: "/collection-1.png",
  },
  {
    name: "소프트 니트",
    season: "2026 가을·겨울",
    image: "/collection-2.png",
  },
  {
    name: "테일러드 수트",
    season: "2026 가을·겨울",
    image: "/collection-3.png",
  },
]

export function CollectionsSection() {
  return (
    <section id="collections" className="scroll-mt-20 border-t border-border bg-secondary py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-6 text-sm uppercase tracking-[0.25em] text-muted-foreground">
              Collections
            </p>
            <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-foreground text-balance lg:text-5xl">
              이번 시즌의 시선
            </h2>
          </div>
          <AnchorLink
            href={sectionHref("collections")}
            className="inline-flex items-center gap-2 text-sm tracking-wide text-foreground underline-offset-4 hover:underline"
          >
            전체 컬렉션 보기
            <ArrowUpRight className="size-4" />
          </AnchorLink>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((item) => (
            <AnchorLink key={item.name} href={sectionHref("collections")} className="group block">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={`${item.name} 컬렉션 룩`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="font-serif text-xl font-medium text-foreground">
                  {item.name}
                </h3>
                <span className="text-sm text-muted-foreground">{item.season}</span>
              </div>
            </AnchorLink>
          ))}
        </div>
      </div>
    </section>
  )
}
