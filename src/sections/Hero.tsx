'use client'
import Image from 'next/image'
import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { CV_FILE_PATH, openCVModal } from '@/components/FloatingCV'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Hero({ data, lang }: { data: any; lang?: string }) {
  const isVi = lang === 'vi'

  return (
    <section
      id="about"
      className="pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 border-b border-border"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Editorial Intro */}
        <div className="lg:col-span-8 space-y-6 text-left">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-muted-foreground uppercase tracking-wider">
            <span className="inline-flex items-center gap-2 text-foreground font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-500" />
              {isVi ? 'Sẵn sàng cho cơ hội mới' : 'Available for opportunities'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{data.role}</span>
          </div>

          <h1 className="font-serif text-[2.5rem] sm:text-5xl lg:text-[4rem] font-normal tracking-[-0.025em] leading-[1.08] text-foreground">
            {data.name1}{' '}
            <span className="italic text-primary block sm:inline">{data.name2}</span>
          </h1>

          <p className="text-lg sm:text-xl text-foreground/90 font-normal leading-relaxed max-w-[56ch]">
            {data.hook}
          </p>

          <p className="text-sm sm:text-base text-muted-foreground leading-[1.7] max-w-[62ch]">
            {data.summary}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={openCVModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>{data.viewCV}</span>
            </button>

            <a
              href={CV_FILE_PATH}
              download="TranNguyenQuocQuy_FullStack_CV.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border bg-card hover:bg-secondary text-foreground text-sm font-medium transition-colors"
            >
              <Download className="w-4 h-4 text-muted-foreground" />
              <span>{data.cta1}</span>
            </a>

            <div className="flex items-center gap-4 pl-1 sm:pl-3 text-sm font-medium">
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Core Focus Strip */}
          <div className="pt-6 border-t border-border/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-muted-foreground">
            <span className="text-foreground font-medium">
              {isVi ? 'Trọng tâm:' : 'Focus:'}
            </span>
            <span>React & Next.js</span>
            <span>·</span>
            <span>TypeScript</span>
            <span>·</span>
            <span>NestJS & Spring Boot</span>
            <span>·</span>
            <span>Real-time & AI Integration</span>
          </div>
        </div>

        {/* Right Column: Clean Portrait & Fact Sheet */}
        <div className="lg:col-span-4 space-y-4">
          <div className="relative aspect-[4/4.3] w-full max-w-sm lg:max-w-none rounded-lg overflow-hidden border border-border bg-secondary">
            <Image
              src="/avatar.png"
              alt="Trần Nguyễn Quốc Quý"
              fill
              priority
              className="object-cover object-top"
              unoptimized
            />
          </div>

          <dl className="max-w-sm lg:max-w-none divide-y divide-border border-y border-border text-xs">
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt className="font-mono text-muted-foreground uppercase">
                {isVi ? 'Địa điểm' : 'Location'}
              </dt>
              <dd className="text-foreground font-medium text-right">
                {isVi ? 'TP. Hồ Chí Minh (UTC+7)' : 'Ho Chi Minh City (UTC+7)'}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt className="font-mono text-muted-foreground uppercase">
                {isVi ? 'Học vấn' : 'Education'}
              </dt>
              <dd className="text-foreground font-medium text-right">
                {isVi ? 'Kỹ thuật Phần mềm, IUH' : 'Software Engineering, IUH'}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <dt className="font-mono text-muted-foreground uppercase">
                {isVi ? 'Kinh nghiệm' : 'Experience'}
              </dt>
              <dd className="text-foreground font-medium text-right">
                Automation Land (3 {isVi ? 'sản phẩm' : 'products'})
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
