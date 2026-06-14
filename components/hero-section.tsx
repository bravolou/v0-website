import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { AnchorLink } from "@/components/anchor-link"
import { sectionHref } from "@/lib/nav"

export function HeroSection() {
  return (
    <section
      id="top"
      className="scroll-mt-20 mx-auto max-w-7xl px-6 pb-16 pt-12 lg:px-10 lg:pb-24 lg:pt-20"
    >
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-6 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Since 2014 · Seoul
          </p>
          <h1 className="font-serif text-5xl font-medium leading-[1.05] tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl">
            입는 사람을 위한
            <br />
            정직한 옷을 만듭니다
          </h1>
          <p className="mt-8 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            메종 에클라는 시간이 지나도 변치 않는 소재와 장인의 손길로 일상에
            오래 머무는 옷을 짓습니다.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <AnchorLink
              href={sectionHref("collections")}
              className="inline-flex items-center gap-2 bg-foreground px-7 py-3.5 text-sm tracking-wide text-background transition-opacity hover:opacity-90"
            >
              컬렉션 보기
              <ArrowRight className="size-4" />
            </AnchorLink>
            <AnchorLink
              href={sectionHref("brand")}
              className="inline-flex items-center gap-2 px-2 py-3.5 text-sm tracking-wide text-foreground underline-offset-4 hover:underline"
            >
              브랜드 이야기
            </AnchorLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <Image
              src="/hero-fashion.png"
              alt="메종 에클라의 시그니처 룩을 착용한 모델"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
