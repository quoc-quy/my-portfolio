'use client'

type SkillsProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
  lang?: string
}

export default function Skills({ data, lang }: SkillsProps) {
  const isVi = lang === 'vi'

  return (
    <section
      id="skills"
      className="py-16 md:py-28 px-4 sm:px-6 border-b border-border"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-border">
          <div className="lg:col-span-4 space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-primary font-medium">
              03 / {isVi ? 'Năng lực kỹ thuật' : 'Capabilities'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              {data.title}
            </h2>
          </div>

          <div className="lg:col-span-8 flex items-end">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[60ch]">
              {data.subtitle}
            </p>
          </div>
        </div>

        {/* 2-Column Editorial Spec List */}
        <div className="divide-y divide-border">
          {data.categories.map((category: any, idx: number) => (
            <div
              key={idx}
              className="py-7 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-1.5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-primary font-medium tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground">
                    {category.name}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed pl-7">
                  {category.desc}
                </p>
              </div>

              <div className="lg:col-span-7 flex flex-wrap gap-2 pl-7 lg:pl-0 pt-0.5">
                {category.items.map((item: string, i: number) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-xs font-mono rounded-md border border-border bg-card text-foreground/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
