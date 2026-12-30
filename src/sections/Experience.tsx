'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Experience({ data, lang }: { data: any; lang?: string }) {
  const isVi = lang === 'vi'

  const [selectedImageMap, setSelectedImageMap] = useState<Record<string, number>>({
    'vinhomes-hoc-mon': 0,
    'cham-cong': 0,
    'bat-dong-san-so-do': 0,
  })

  const [lightboxData, setLightboxData] = useState<{
    images: { src: string; title: string }[]
    currentIndex: number
  } | null>(null)

  const handleSelectImage = (projectId: string, index: number) => {
    setSelectedImageMap((prev) => ({ ...prev, [projectId]: index }))
  }

  const openLightbox = (images: { src: string; title: string }[], index: number) => {
    setLightboxData({ images, currentIndex: index })
  }

  const closeLightbox = useCallback(() => setLightboxData(null), [])

  const nextLightbox = useCallback(() => {
    setLightboxData((prev) => {
      if (!prev) return null
      return { ...prev, currentIndex: (prev.currentIndex + 1) % prev.images.length }
    })
  }, [])

  const prevLightbox = useCallback(() => {
    setLightboxData((prev) => {
      if (!prev) return null
      return {
        ...prev,
        currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length,
      }
    })
  }, [])

  // Keyboard navigation for Lightbox (ESC, Left, Right)
  useEffect(() => {
    if (!lightboxData) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') nextLightbox()
      if (e.key === 'ArrowLeft') prevLightbox()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxData, closeLightbox, nextLightbox, prevLightbox])

  return (
    <section
      id="experience"
      className="py-16 md:py-28 px-4 sm:px-6 border-b border-border"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-border">
          <div className="lg:col-span-4 space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-primary font-medium">
              01 / {isVi ? 'Kinh nghiệm thực chiến' : 'Work Experience'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              {data.title}
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between gap-5">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[64ch]">
              {data.subtitle}
            </p>

            {/* Company Summary Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/70 text-sm">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-semibold text-foreground text-base">
                  {data.company}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-foreground/80">{data.role}</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground tabular-nums">
                <span>{data.period}</span>
                <span>·</span>
                <span className="text-primary font-medium">
                  {isVi ? '3 sản phẩm thực tế' : '3 production products'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="divide-y divide-border">
          {data.projects.map((proj: any) => {
            const currentImgIdx = selectedImageMap[proj.id] || 0
            const currentImg = proj.images[currentImgIdx] || proj.images[0]

            return (
              <article
                key={proj.id}
                id={proj.id}
                className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Left Sticky Info Column */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                  <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground tabular-nums">
                    <span className="text-primary font-semibold">{proj.number}</span>
                    <span>/</span>
                    <span>{proj.period}</span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-foreground tracking-tight">
                      {proj.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wide text-muted-foreground">
                      {proj.category}
                    </p>
                  </div>

                  {/* Clean inline tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tags.map((tag: string, tIdx: number) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 text-[11px] font-mono rounded border border-border bg-secondary/70 text-foreground/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {proj.link && (
                    <div className="pt-2">
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                      >
                        <span>{isVi ? 'Xem trang thực tế' : 'Visit live site'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Right Media & Contributions Column */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Main Image Preview */}
                  <div className="space-y-3">
                    <div className="rounded-lg border border-border bg-card overflow-hidden">
                      <div
                        onClick={() => openLightbox(proj.images, currentImgIdx)}
                        className="relative aspect-video w-full bg-secondary overflow-hidden cursor-zoom-in group"
                      >
                        <Image
                          src={currentImg.src}
                          alt={currentImg.title}
                          fill
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          unoptimized
                        />
                        {proj.id === 'cham-cong' && (
                          <div className="absolute top-3 left-3 z-10">
                            <span className="px-2.5 py-1 rounded text-[11px] font-mono bg-foreground/85 text-background flex items-center gap-1.5">
                              <AlertTriangle className="w-3 h-3 shrink-0" />
                              <span>
                                {isVi
                                  ? 'Dữ liệu hiển thị là dữ liệu mẫu'
                                  : 'Displayed data is mock data'}
                              </span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Clean Caption Bar */}
                      <div className="px-4 py-2.5 border-t border-border bg-card flex items-center justify-between gap-3 text-xs">
                        <span className="text-muted-foreground truncate">
                          {currentImg.title}
                        </span>
                        <button
                          onClick={() => openLightbox(proj.images, currentImgIdx)}
                          className="inline-flex items-center gap-1.5 font-mono text-foreground hover:text-primary transition-colors shrink-0"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>{isVi ? 'Phóng to' : 'Enlarge'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Thumbnails */}
                    {proj.images.length > 1 && (
                      <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                        {proj.images.map((img: any, iIdx: number) => {
                          const isSelected = iIdx === currentImgIdx
                          return (
                            <button
                              key={iIdx}
                              onClick={() => handleSelectImage(proj.id, iIdx)}
                              className={`relative w-20 sm:w-24 aspect-video rounded overflow-hidden border transition-all shrink-0 ${
                                isSelected
                                  ? 'border-primary ring-1 ring-primary opacity-100'
                                  : 'border-border opacity-60 hover:opacity-100'
                              }`}
                              title={img.title}
                            >
                              <Image
                                src={img.src}
                                alt={img.title}
                                fill
                                className="object-cover object-top"
                                unoptimized
                              />
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  {/* Technical Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    {proj.highlights.map((item: any, hIdx: number) => (
                      <div
                        key={hIdx}
                        className="space-y-1.5 border-t border-border/80 pt-4"
                      >
                        <h4 className="text-sm font-semibold text-foreground">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[100] bg-[#0c0b0a]/92 backdrop-blur-md flex items-center justify-center p-4 sm:px-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 p-2.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors z-50"
              title={isVi ? 'Đóng (ESC)' : 'Close (ESC)'}
              aria-label={isVi ? 'Đóng (ESC)' : 'Close (ESC)'}
            >
              <X className="w-5 h-5" />
            </button>

            {lightboxData.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    prevLightbox()
                  }}
                  className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors z-50"
                  title={isVi ? 'Ảnh trước' : 'Previous image'}
                  aria-label={isVi ? 'Ảnh trước' : 'Previous image'}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    nextLightbox()
                  }}
                  className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors z-50"
                  title={isVi ? 'Ảnh tiếp theo' : 'Next image'}
                  aria-label={isVi ? 'Ảnh tiếp theo' : 'Next image'}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[75vh] rounded-lg overflow-hidden border border-white/12 bg-black/50">
                <Image
                  src={lightboxData.images[lightboxData.currentIndex].src}
                  alt={lightboxData.images[lightboxData.currentIndex].title}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>

              <div className="mt-3 flex items-center justify-between w-full text-white/90 text-xs font-mono px-1">
                <span>{lightboxData.images[lightboxData.currentIndex].title}</span>
                <span className="text-white/60 tabular-nums">
                  {lightboxData.currentIndex + 1} / {lightboxData.images.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
