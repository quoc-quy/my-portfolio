'use client'
import { useState } from 'react'
import { ArrowUpRight, Copy, Check } from 'lucide-react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Contact({ data, lang }: { data: any; lang: string }) {
  const isVi = lang === 'vi'
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email)
    } catch {
      // Fallback for non-HTTPS or restricted clipboard contexts
      const textarea = document.createElement('textarea')
      textarea.value = data.email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <>
      <section id="contact" className="py-16 md:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Invitation & Primary Email */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-wider text-primary font-medium">
              04 / {isVi ? 'Liên hệ & Hợp tác' : 'Contact'}
            </p>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-foreground leading-[1.12] max-w-[18ch]">
              {data.title}
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[52ch]">
              {data.subtitle}
            </p>

            {/* Primary Email + 1-Click Copy (Desktop & Mobile) */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${data.email}`}
                className="font-serif text-xl sm:text-2xl text-foreground hover:text-primary underline underline-offset-4 decoration-border hover:decoration-primary transition-colors break-all"
              >
                {data.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-card hover:bg-secondary text-xs font-mono text-foreground transition-colors"
                title={isVi ? 'Sao chép email' : 'Copy email'}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {isVi ? 'Đã sao chép' : 'Copied'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                    <span>{isVi ? 'Sao chép' : 'Copy'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Direct Details Table */}
          <div className="lg:col-span-5 lg:pt-8">
            <dl className="divide-y divide-border border-y border-border text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase text-muted-foreground">
                  {isVi ? 'Điện thoại' : 'Phone'}
                </dt>
                <dd>
                  <a
                    href={`tel:${data.phone.replace(/ /g, '')}`}
                    className="font-mono text-foreground hover:text-primary transition-colors tabular-nums"
                  >
                    {data.phone}
                  </a>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase text-muted-foreground">
                  {isVi ? 'Địa điểm' : 'Location'}
                </dt>
                <dd className="text-foreground text-right">
                  {data.location}{' '}
                  <span className="font-mono text-xs text-muted-foreground">(UTC+7)</span>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase text-muted-foreground">
                  {isVi ? 'Phản hồi' : 'Response'}
                </dt>
                <dd className="text-foreground">
                  {isVi ? 'Thường trong vòng 24 giờ' : 'Usually within 24 hours'}
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase text-muted-foreground">
                  {isVi ? 'Liên kết' : 'Profiles'}
                </dt>
                <dd className="flex items-center gap-4">
                  <a
                    href={data.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={data.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Semantic Editorial Footer */}
      <footer className="border-t border-border px-4 sm:px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Trần Nguyễn Quốc Quý.{' '}
            {isVi ? 'Thiết kế và phát triển thủ công.' : 'Designed and engineered with care.'}
          </p>
          <p className="font-mono text-[11px]">
            Next.js 16 · Tailwind CSS · Lora &amp; Be Vietnam Pro
          </p>
        </div>
      </footer>
    </>
  )
}
