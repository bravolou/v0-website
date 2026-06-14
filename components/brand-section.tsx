import Image from "next/image"

export function BrandSection() {
  return (
    <section id="brand" className="scroll-mt-20 mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src="/story-atelier.png"
            alt="메종 에클라 아틀리에에서 원단을 다루는 장인의 손"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="mb-6 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Our Story
          </p>
          <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-foreground text-balance lg:text-5xl">
            작은 아틀리에에서 시작된 옷에 대한 고집
          </h2>
          <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-muted-foreground">
            <p>
              2014년 서울의 작은 작업실에서 시작한 메종 에클라는 유행보다
              본질에 집중합니다. 우리는 한 벌의 옷이 만들어지는 모든 과정에서
              타협하지 않습니다.
            </p>
            <p>
              엄선한 천연 소재, 정교한 패턴, 그리고 오래 입을수록 깊어지는
              마감. 빠르게 소비되고 버려지는 옷이 아니라, 곁에 두고 아끼는
              옷을 짓는 것이 우리의 변치 않는 약속입니다.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-8 border-t border-border pt-8">
            <div>
              <h3 className="font-serif text-lg font-medium text-foreground">
                정직한 소재
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                추적 가능한 원산지의 천연 섬유만을 사용합니다.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-foreground">
                장인의 마감
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                숙련된 봉제 기술로 한 벌 한 벌 완성합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
