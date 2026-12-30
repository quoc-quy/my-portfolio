export default function Loading() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* Top Navbar Skeleton */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg sm:text-xl font-medium tracking-tight text-foreground">
              Quốc Quý
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-muted-foreground">
              / Fullstack Dev
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="h-3 w-14 rounded bg-secondary animate-pulse" />
            <div className="h-3 w-16 rounded bg-secondary animate-pulse" />
            <div className="h-3 w-12 rounded bg-secondary animate-pulse" />
            <div className="h-3 w-14 rounded bg-secondary animate-pulse" />
          </div>

          <div className="flex items-center gap-2">
            <div className="h-7 w-8 rounded-md bg-secondary animate-pulse" />
            <div className="h-7 w-16 rounded-md bg-secondary animate-pulse" />
          </div>
        </div>
      </header>

      {/* Editorial Hero Skeleton */}
      <main className="pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="h-3.5 w-52 rounded bg-secondary animate-pulse" />

            <div className="space-y-3">
              <div className="h-11 sm:h-14 w-3/4 rounded-md bg-secondary animate-pulse" />
              <div className="h-11 sm:h-14 w-1/2 rounded-md bg-secondary animate-pulse" />
            </div>

            <div className="space-y-2.5 max-w-[56ch] pt-1">
              <div className="h-4 w-full rounded bg-secondary animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-secondary animate-pulse" />
            </div>

            <div className="space-y-2 max-w-[60ch]">
              <div className="h-3.5 w-full rounded bg-secondary/80 animate-pulse" />
              <div className="h-3.5 w-11/12 rounded bg-secondary/80 animate-pulse" />
              <div className="h-3.5 w-3/4 rounded bg-secondary/80 animate-pulse" />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="h-10 w-28 rounded-md bg-secondary animate-pulse" />
              <div className="h-10 w-32 rounded-md border border-border bg-card animate-pulse" />
            </div>

            <div className="pt-6 border-t border-border/80 flex items-center gap-3 text-xs font-mono text-muted-foreground">
              <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Loading portfolio...</span>
            </div>
          </div>

          {/* Right Portrait & Metadata Skeleton */}
          <div className="lg:col-span-4 space-y-4">
            <div className="aspect-[4/4.3] w-full max-w-sm lg:max-w-none rounded-lg border border-border bg-secondary animate-pulse" />

            <div className="max-w-sm lg:max-w-none divide-y divide-border border-y border-border">
              <div className="py-3 flex justify-between">
                <div className="h-3 w-16 rounded bg-secondary animate-pulse" />
                <div className="h-3 w-28 rounded bg-secondary animate-pulse" />
              </div>
              <div className="py-3 flex justify-between">
                <div className="h-3 w-16 rounded bg-secondary animate-pulse" />
                <div className="h-3 w-32 rounded bg-secondary animate-pulse" />
              </div>
              <div className="py-3 flex justify-between">
                <div className="h-3 w-20 rounded bg-secondary animate-pulse" />
                <div className="h-3 w-24 rounded bg-secondary animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
