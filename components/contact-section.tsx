import { ArrowRight } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-foreground py-20 text-background lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-balance lg:text-6xl">
              메종 에클라와
              <br />
              이야기를 나눠보세요
            </h2>
            <p className="mt-8 max-w-md text-pretty text-base leading-relaxed text-background/70">
              브랜드 협업, 입점 제안, 미디어 문의 등 어떤 이야기든 환영합니다.
              가까운 매장을 방문하거나 아래로 연락 주세요.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-8">
            <div className="border-t border-background/20 pt-6">
              <p className="text-sm uppercase tracking-[0.2em] text-background/50">
                이메일
              </p>
              <a
                href="mailto:hello@maisoneclat.com"
                className="mt-2 inline-block font-serif text-2xl text-background underline-offset-4 hover:underline"
              >
                hello@maisoneclat.com
              </a>
            </div>
            <div className="border-t border-background/20 pt-6">
              <p className="text-sm uppercase tracking-[0.2em] text-background/50">
                플래그십 스토어
              </p>
              <p className="mt-2 font-serif text-2xl text-background">
                서울 성동구 성수동 24-1
              </p>
            </div>
            <a
              href="mailto:hello@maisoneclat.com"
              className="mt-2 inline-flex w-fit items-center gap-2 bg-background px-7 py-3.5 text-sm tracking-wide text-foreground transition-opacity hover:opacity-90"
            >
              문의 보내기
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
