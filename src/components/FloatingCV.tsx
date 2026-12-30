'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, X, Download } from 'lucide-react'

export const CV_FILE_PATH = '/TranNguyenQuocQuy_FullStack_CV.pdf'

export function openCVModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-cv-modal'))
  }
}

export default function FloatingCV({
  downloadLabel,
  lang,
}: {
  cvLabel?: string
  downloadLabel?: string
  lang?: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const isEn = lang === 'en'
  const displayDownloadLabel = isEn ? 'Download PDF' : downloadLabel || 'Tải xuống PDF'
  const drawerHeaderTitle = isEn ? 'Curriculum Vitae (PDF)' : 'Hồ Sơ Năng Lực (CV)'

  // Listen for global open-cv-modal event triggered from Navbar or Hero
  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener('open-cv-modal', handleOpen)
    return () => window.removeEventListener('open-cv-modal', handleOpen)
  }, [])

  // Close on Escape and lock body scroll
  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#0c0b0a]/70 backdrop-blur-xs z-[60]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={drawerHeaderTitle}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 h-[100dvh] w-full md:w-[760px] lg:w-[920px] bg-background shadow-2xl z-[70] flex flex-col border-l border-border"
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-border bg-background shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-primary shrink-0" />
                <h2 className="text-sm sm:text-base font-medium text-foreground truncate">
                  {drawerHeaderTitle}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={CV_FILE_PATH}
                  download="TranNguyenQuocQuy_FullStack_CV.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs font-medium transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden min-[375px]:inline">{displayDownloadLabel}</span>
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-md border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={isEn ? 'Close (ESC)' : 'Đóng (ESC)'}
                  title={isEn ? 'Close (ESC)' : 'Đóng (ESC)'}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-grow w-full h-full bg-secondary relative overflow-hidden">
              <iframe
                src={`${CV_FILE_PATH}#toolbar=0`}
                className="w-full h-full border-none"
                title={drawerHeaderTitle}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
