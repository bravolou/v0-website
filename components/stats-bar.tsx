export function StatsBar() {
  const stats = [
    { value: "10년", label: "한결같은 장인정신" },
    { value: "42", label: "전국 오프라인 매장" },
    { value: "100%", label: "친환경 인증 소재" },
    { value: "320만", label: "함께한 고객" },
  ]

  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border px-6 lg:grid-cols-4 lg:px-10">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-2 py-10 ${i % 2 === 0 ? "pr-6" : "pl-6"} lg:px-8 lg:first:pl-0`}
          >
            <span className="font-serif text-4xl font-medium text-foreground lg:text-5xl">
              {stat.value}
            </span>
            <span className="text-sm leading-relaxed text-muted-foreground">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
