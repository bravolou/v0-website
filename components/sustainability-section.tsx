import Image from "next/image"

export function SustainabilitySection() {
  const points = [
    {
      number: "01",
      title: "추적 가능한 공급망",
      desc: "모든 원단의 원산지와 생산 과정을 투명하게 공개합니다.",
    },
    {
      number: "02",
      title: "친환경 생산",
      desc: "물과 에너지 사용을 최소화한 공정으로 옷을 만듭니다.",
    },
    {
      number: "03",
      title: "오래 입는 디자인",
      desc: "유행을 타지 않는 디자인과 수선 서비스로 수명을 늘립니다.",
    },
  ]

  return (
    <section id="sustainability" className="scroll-mt-20 mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-6 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Sustainability
          </p>
          <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-foreground text-balance lg:text-5xl">
            지구를 위한
            <br />
            느린 패션
          </h2>
          <p className="mt-8 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            우리는 옷이 만들어지는 순간부터 버려지는 순간까지 책임을 다합니다.
            덜 만들고, 더 오래 입는 것이 진짜 럭셔리라고 믿습니다.
          </p>

          <div className="mt-12 space-y-8">
            {points.map((point) => (
              <div key={point.number} className="flex gap-6 border-t border-border pt-6">
                <span className="font-serif text-2xl text-accent">{point.number}</span>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {point.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto">
          <Image
            src="/sustainability.png"
            alt="자연 소재로 만든 천연 직물"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  )
}
