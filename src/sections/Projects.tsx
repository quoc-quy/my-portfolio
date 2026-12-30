'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react'
import SystemDiagram from '@/components/SystemDiagram'
import Image from 'next/image'

type ProjectSectionProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
  lang: string
}

export default function Projects({ data, lang }: ProjectSectionProps) {
  const isVi = lang === 'vi'
  const [activeTab, setActiveTab] = useState<'featured' | 'labs'>('featured')
  const [activeLabCategory, setActiveLabCategory] = useState<string>('all')

  const [caseStudyTabs, setCaseStudyTabs] = useState<
    Record<string, 'architecture' | 'challenges' | 'tradeoffs'>
  >({
    talentcore: 'architecture',
    chatpulse: 'architecture',
    tripbee: 'architecture',
  })

  const [selectedImageMap, setSelectedImageMap] = useState<Record<string, number>>({
    talentcore: 0,
    chatpulse: 0,
    tripbee: 0,
  })

  const [lightboxData, setLightboxData] = useState<{
    images: { src: string; title: string }[]
    currentIndex: number
  } | null>(null)

  const featuredProjects = data.items.filter((item: any) => item.caseStudy)
  const labProjects = data.items.filter((item: any) => !item.caseStudy)

  const filteredLabProjects = labProjects.filter((project: any) => {
    if (activeLabCategory === 'all') return true
    return project.category === activeLabCategory
  })

  const setTabForProject = (
    projectId: string,
    tab: 'architecture' | 'challenges' | 'tradeoffs'
  ) => {
    setCaseStudyTabs((prev) => ({ ...prev, [projectId]: tab }))
  }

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

  const getProjectMetrics = (projectId: string) => {
    if (projectId === 'talentcore') {
      return [
        {
          value: '< 200ms',
          label: isVi ? 'Độ trễ phản hồi API' : 'API Response Latency',
          proof: isVi ? 'Apache Bench 50 req/s' : 'Apache Bench (50 req/s)',
        },
        {
          value: '6-Tier',
          label: isVi ? 'Chấm điểm AI tất định' : 'Deterministic AI Rubric',
          proof: isVi ? 'Đối soát bằng chứng CV thô' : 'Cross-checked raw CV tokens',
        },
        {
          value: '5 Stages',
          label: isVi ? 'Kanban kéo thả' : 'Kanban Drag & Drop',
          proof: isVi ? 'Optimistic UI, 60fps' : 'Optimistic UI at 60fps',
        },
        {
          value: 'Real-time',
          label: isVi ? 'Giám sát SLA' : 'SLA Analytics',
          proof: isVi ? 'MongoDB Aggregation' : 'MongoDB Aggregations',
        },
      ]
    }
    if (projectId === 'chatpulse') {
      return [
        {
          value: '92%',
          label: isVi ? 'Độ chính xác RAG' : 'RAG AI Accuracy',
          proof: isVi ? 'Gemini Text Embeddings' : 'Gemini Embeddings (0.78)',
        },
        {
          value: '7 Users',
          label: isVi ? 'Gọi video nhóm' : 'Concurrent Video',
          proof: isVi ? 'LiveKit SFU WebRTC' : 'LiveKit SFU WebRTC',
        },
        {
          value: '< 50ms',
          label: isVi ? 'Độ trễ nhắn tin' : 'Messaging Latency',
          proof: isVi ? 'Socket.IO & Redis' : 'Socket.IO + Redis Pub/Sub',
        },
        {
          value: '2,368',
          label: isVi ? 'Chunks Vector Search' : 'Indexed Vector Chunks',
          proof: isVi ? '37 văn bản luật giao thông' : '37 digitized legal docs',
        },
      ]
    }
    return [
      {
        value: '< 60s',
        label: isVi ? 'Triển khai CI/CD' : 'CI/CD Deploy Time',
        proof: isVi ? 'GitHub Actions tự động' : 'Automated GitHub Actions',
      },
      {
        value: '0%',
        label: isVi ? 'Tỷ lệ overbooking' : 'Overbooking Rate',
        proof: isVi ? 'Khóa lạc quan @Version' : 'JPA @Version Locking',
      },
      {
        value: isVi ? '3 Phút' : '3 Min',
        label: isVi ? 'Tự giải phóng chỗ' : 'Auto-release Hold',
        proof: isVi ? 'Cron hủy đơn quá hạn' : 'Scheduled cron rollback',
      },
      {
        value: '6 Filters',
        label: isVi ? 'Bộ lọc tìm kiếm' : 'Dynamic Filters',
        proof: isVi ? 'JPA Spec + Redis Cache' : 'JPA Spec + Redis Cache',
      },
    ]
  }

  return (
    <section
      id="projects"
      className="py-16 md:py-28 px-4 sm:px-6 border-b border-border"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-primary font-medium">
              02 / {isVi ? 'Dự án & Hệ thống' : 'Selected Work'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              {data.title}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-1">
              {isVi
                ? 'Các hệ thống fullstack trọng tâm về kiến trúc, xử lý đồng thời và tích hợp AI, cùng kho bài luyện tập giao diện.'
                : 'Core fullstack systems focused on architecture, concurrency, and AI workflows, alongside a compact archive of frontend labs.'}
            </p>
          </div>

          {/* Clean Tab Switcher */}
          <div className="inline-flex border border-border rounded-md bg-secondary/70 p-1 self-start md:self-end shrink-0">
            <button
              onClick={() => setActiveTab('featured')}
              className={`px-3.5 py-1.5 rounded text-xs font-medium transition-colors ${
                activeTab === 'featured'
                  ? 'bg-card text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {isVi ? 'Hệ thống chính (3)' : 'Core Systems (3)'}
            </button>
            <button
              onClick={() => setActiveTab('labs')}
              className={`px-3.5 py-1.5 rounded text-xs font-medium transition-colors ${
                activeTab === 'labs'
                  ? 'bg-card text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {isVi
                ? `Bài luyện tập (${labProjects.length})`
                : `Practice Labs (${labProjects.length})`}
            </button>
          </div>
        </div>

        {/* Tab Body */}
        <AnimatePresence mode="wait">
          {activeTab === 'featured' ? (
            <motion.div
              key="featured"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="divide-y divide-border"
            >
              {featuredProjects.map((project: any, idx: number) => {
                const activeTabForProj = caseStudyTabs[project.id] || 'architecture'
                const imagesList =
                  project.images && project.images.length > 0
                    ? project.images
                    : [{ src: project.image, title: project.title }]
                const currentImgIdx = selectedImageMap[project.id] || 0
                const currentImg = imagesList[currentImgIdx] || imagesList[0]
                const metrics = getProjectMetrics(project.id)

                return (
                  <article
                    key={project.id}
                    id={`project-card-${project.id}`}
                    className="py-14 md:py-20 space-y-8"
                  >
                    {/* Project Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground tabular-nums">
                          <span className="text-primary font-semibold">0{idx + 1}</span>
                          <span>/</span>
                          <span>{project.period}</span>
                          <span>·</span>
                          <span>{project.tagline}</span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-foreground tracking-tight">
                          {project.title}
                        </h3>
                      </div>

                      {/* Links */}
                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-card hover:bg-secondary text-xs font-medium text-foreground transition-colors"
                          >
                            <span>{data.viewGithub}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
                          </a>
                        )}
                        {project.demo && project.demo !== '#' ? (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs font-medium transition-colors"
                          >
                            <span>{data.viewDemo}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="px-3 py-1.5 rounded-md border border-border bg-secondary/70 text-[11px] font-mono text-muted-foreground">
                            {isVi ? 'Hệ thống nội bộ' : 'Internal Enterprise ATS'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Tech Stack Line */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.stack.map((tech: string, i: number) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 text-[11px] font-mono rounded border border-border bg-secondary/60 text-foreground/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Benchmarks Strip */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border border border-border rounded-lg bg-card overflow-hidden">
                      {metrics.map((m, mIdx) => (
                        <div key={mIdx} className="p-4 space-y-1">
                          <div className="font-serif text-2xl sm:text-3xl font-normal text-foreground tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-xs font-medium text-foreground">
                            {m.label}
                          </div>
                          <div className="text-[11px] font-mono text-muted-foreground">
                            {m.proof}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Main Split Grid: Media + Case Study */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                      {/* Left: Context, Solution & Deep Engineering Tabs (7/12) */}
                      <div className="lg:col-span-7 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-1.5 border-l-2 border-primary/70 pl-4">
                            <h4 className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                              {isVi ? 'Bối cảnh & Vấn đề' : 'Context & Problem'}
                            </h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {project.caseStudy.problem}
                            </p>
                          </div>
                          <div className="space-y-1.5 border-l-2 border-border pl-4">
                            <h4 className="font-mono text-[11px] uppercase tracking-wider text-foreground font-semibold">
                              {isVi ? 'Hướng giải quyết' : 'Solution'}
                            </h4>
                            <p className="text-sm text-foreground/85 leading-relaxed">
                              {project.caseStudy.solution}
                            </p>
                          </div>
                        </div>

                        {/* Engineering Deep Tabs — Visible on ALL viewports (Mobile & Desktop) */}
                        <div className="space-y-4 pt-2">
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-border">
                            <button
                              onClick={() => setTabForProject(project.id, 'architecture')}
                              className={`pb-2.5 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
                                activeTabForProj === 'architecture'
                                  ? 'border-primary text-foreground'
                                  : 'border-transparent text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {isVi ? 'Kiến trúc & Luồng dữ liệu' : 'Architecture & Flow'}
                            </button>
                            <button
                              onClick={() => setTabForProject(project.id, 'challenges')}
                              className={`pb-2.5 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
                                activeTabForProj === 'challenges'
                                  ? 'border-primary text-foreground'
                                  : 'border-transparent text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {isVi ? 'Thử thách kỹ thuật' : 'Technical Challenges'}
                            </button>
                            <button
                              onClick={() => setTabForProject(project.id, 'tradeoffs')}
                              className={`pb-2.5 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
                                activeTabForProj === 'tradeoffs'
                                  ? 'border-primary text-foreground'
                                  : 'border-transparent text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {isVi ? 'Đánh đổi & Kết quả' : 'Trade-offs & Results'}
                            </button>
                          </div>

                          <AnimatePresence mode="wait">
                            {activeTabForProj === 'architecture' && (
                              <motion.div
                                key="architecture"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.15 }}
                              >
                                <SystemDiagram projectId={project.id} lang={lang} />
                              </motion.div>
                            )}

                            {activeTabForProj === 'challenges' && (
                              <motion.div
                                key="challenges"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="divide-y divide-border border border-border rounded-lg bg-card"
                              >
                                {project.caseStudy.challenges.map(
                                  (c: any, cIdx: number) => (
                                    <div key={cIdx} className="p-4 sm:p-5 space-y-2">
                                      <h5 className="text-sm font-semibold text-foreground flex items-baseline gap-2.5">
                                        <span className="font-mono text-xs text-primary">
                                          0{cIdx + 1}
                                        </span>
                                        <span>{c.title}</span>
                                      </h5>
                                      <p className="text-sm text-muted-foreground leading-relaxed">
                                        {c.desc}
                                      </p>
                                      <p className="text-sm text-foreground/90 leading-relaxed pt-1">
                                        <strong className="font-medium text-primary">
                                          {isVi ? 'Giải pháp: ' : 'Resolution: '}
                                        </strong>
                                        {c.resolution}
                                      </p>
                                    </div>
                                  )
                                )}
                              </motion.div>
                            )}

                            {activeTabForProj === 'tradeoffs' && (
                              <motion.div
                                key="tradeoffs"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="space-y-4"
                              >
                                <div className="divide-y divide-border border border-border rounded-lg bg-card">
                                  {project.caseStudy.tradeOffs.map(
                                    (t: any, tIdx: number) => (
                                      <div key={tIdx} className="p-4 sm:p-5 space-y-1.5">
                                        <h5 className="text-sm font-semibold text-foreground">
                                          {t.title}
                                        </h5>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                          {t.desc}
                                        </p>
                                      </div>
                                    )
                                  )}
                                </div>

                                <div className="p-4 sm:p-5 rounded-lg border border-border bg-secondary/60 space-y-1.5">
                                  <h5 className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                                    {isVi ? 'Kết quả đạt được' : 'Key Outcomes'}
                                  </h5>
                                  <p className="text-sm text-foreground/90 leading-relaxed">
                                    {project.caseStudy.results}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Right: Clean Screen Gallery (5/12) */}
                      <div className="lg:col-span-5 space-y-3">
                        <div className="rounded-lg border border-border bg-card overflow-hidden">
                          <div
                            onClick={() => openLightbox(imagesList, currentImgIdx)}
                            className="relative aspect-video w-full bg-secondary overflow-hidden cursor-zoom-in group"
                          >
                            <Image
                              src={currentImg.src}
                              alt={currentImg.title || project.title}
                              fill
                              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                              unoptimized
                            />
                            {project.id === 'talentcore' && (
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

                          <div className="px-4 py-2.5 border-t border-border bg-card flex items-center justify-between gap-3 text-xs">
                            <span className="text-muted-foreground truncate">
                              {currentImg.title || project.title}
                            </span>
                            <button
                              onClick={() => openLightbox(imagesList, currentImgIdx)}
                              className="inline-flex items-center gap-1.5 font-mono text-foreground hover:text-primary transition-colors shrink-0"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                              <span>{isVi ? 'Phóng to' : 'Enlarge'}</span>
                            </button>
                          </div>
                        </div>

                        {imagesList.length > 1 && (
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                              <span>
                                {isVi ? 'Thư viện màn hình' : 'Screen gallery'}
                              </span>
                              <span className="tabular-nums">
                                {currentImgIdx + 1} / {imagesList.length}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 overflow-x-auto pb-1">
                              {imagesList.map((img: any, iIdx: number) => {
                                const isSelected = iIdx === currentImgIdx
                                return (
                                  <button
                                    key={iIdx}
                                    onClick={() => handleSelectImage(project.id, iIdx)}
                                    className={`relative w-20 aspect-video rounded overflow-hidden border transition-all shrink-0 ${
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
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </motion.div>
          ) : (
            <motion.div
              key="labs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pt-8 space-y-6"
            >
              {/* Category Filter Strip */}
              <div className="flex flex-wrap items-center gap-2">
                {Object.entries(data.categories || {})
                  .filter(([key]) => key !== 'main')
                  .map(([key, label]: [string, any]) => (
                    <button
                      key={key}
                      onClick={() => setActiveLabCategory(key)}
                      className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors border ${
                        activeLabCategory === key
                          ? 'bg-foreground text-background border-foreground'
                          : 'bg-card text-muted-foreground border-border hover:text-foreground hover:bg-secondary'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
              </div>

              {/* Compact Editorial Index List */}
              <div className="border-t border-border divide-y divide-border group/list">
                {filteredLabProjects.map((project: any, pIdx: number) => (
                  <div
                    key={project.title}
                    className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-opacity duration-200 md:group-hover/list:opacity-55 md:hover:!opacity-100"
                  >
                    {/* Thumbnail + Title */}
                    <div className="md:col-span-5 flex items-center gap-4">
                      <button
                        onClick={() =>
                          openLightbox([{ src: project.image, title: project.title }], 0)
                        }
                        className="relative w-20 aspect-video rounded border border-border overflow-hidden bg-secondary shrink-0 cursor-zoom-in"
                        title={isVi ? 'Xem ảnh lớn' : 'Preview screenshot'}
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover object-top"
                          unoptimized
                        />
                      </button>
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                            {String(pIdx + 1).padStart(2, '0')}
                          </span>
                          <h4 className="font-medium text-foreground text-sm sm:text-base truncate">
                            {project.title}
                          </h4>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                          {project.desc}
                        </p>
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="md:col-span-4 flex flex-wrap gap-1.5">
                      {project.stack.map((s: string, sIdx: number) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 text-[11px] font-mono rounded border border-border bg-secondary/60 text-muted-foreground"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="md:col-span-3 flex items-center md:justify-end gap-4 text-xs font-medium">
                      {project.demo && project.demo !== '#' && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:underline underline-offset-4"
                        >
                          <span>{data.viewDemo}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline underline-offset-4"
                      >
                        <span>{data.viewGithub}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
