import { ArrowUpRight } from "lucide-react"
import { AnchorLink } from "@/components/anchor-link"
import { sectionHref } from "@/lib/nav"

const positions = [
  { role: "시니어 패션 디자이너", team: "디자인", type: "정규직 · 서울" },
  { role: "리테일 매니저", team: "리테일", type: "정규직 · 부산" },
  { role: "지속가능성 스페셜리스트", team: "운영", type: "정규직 · 서울" },
  { role: "브랜드 콘텐츠 에디터", team: "마케팅", type: "계약직 · 서울" },
]

export function CareersSection() {
  return (
    <section id="careers" className="scroll-mt-20 border-t border-border bg-secondary py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="mb-6 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Careers
          </p>
          <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-foreground text-balance lg:text-5xl">
            함께 옷을 짓는 사람들
          </h2>
          <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground">
            메종 에클라는 자신의 일에 진심인 동료를 찾습니다. 우리와 함께
            오래 남을 옷을 만들 분을 기다립니다.
          </p>
        </div>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {positions.map((position) => (
            <AnchorLink
              key={position.role}
              href={sectionHref("contact")}
              className="group flex flex-col gap-2 py-6 transition-colors hover:bg-background sm:flex-row sm:items-center sm:justify-between sm:px-4"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                <span className="font-serif text-xl font-medium text-foreground">
                  {position.role}
                </span>
                <span className="text-sm text-muted-foreground">{position.team}</span>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="text-sm text-muted-foreground">{position.type}</span>
                <ArrowUpRight className="size-5 text-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </AnchorLink>
          ))}
        </div>
      </div>
    </section>
  )
}
