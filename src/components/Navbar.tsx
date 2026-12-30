'use client'
import { useState, useEffect } from 'react'
import { useTheme } from '@/components/ThemeProvider'
import { usePathname, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun, Menu, X, FileText } from 'lucide-react'
import { openCVModal } from '@/components/FloatingCV'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function Navbar({ lang, navData }: { lang: string; navData: any[] }) {
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isVi = lang === 'vi'

  const [mounted, setMounted] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40

      if (isAtBottom && navData.length > 0) {
        setActiveSection(navData[navData.length - 1].id)
        return
      }

      for (const item of navData) {
        const element = document.getElementById(item.id)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navData])

  const getLangUrl = (newLang: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('lang', newLang)
    return `${pathname}?${params.toString()}`
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Left: Wordmark */}
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-1.5 -ml-1.5 text-muted-foreground hover:text-foreground rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a href="#about" className="flex items-baseline gap-2 group">
            <span className="font-serif text-lg sm:text-xl font-medium tracking-tight text-foreground group-hover:text-primary transition-colors">
              Quốc Quý
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-muted-foreground">
              / {isVi ? 'Fullstack Dev' : 'Fullstack Dev'}
            </span>
          </a>
        </div>

        {/* Center: Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {navData.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm transition-colors relative py-1 ${
                  isActive
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-primary" />
                )}
              </a>
            )
          })}
        </div>

        {/* Right: Language 1-click Toggle, Theme Toggle, View CV */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href={getLangUrl(isVi ? 'en' : 'vi')}
            className="px-2.5 py-1.5 rounded-md text-xs font-mono font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors border border-transparent hover:border-border"
            title={isVi ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
          >
            {isVi ? 'EN' : 'VI'}
          </Link>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label={isVi ? 'Chuyển giao diện sáng tối' : 'Toggle color theme'}
            title={isVi ? 'Chuyển giao diện sáng tối' : 'Toggle color theme'}
          >
            {mounted && theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={openCVModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs font-medium transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{isVi ? 'Xem CV' : 'Resume'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-border bg-background overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
              {navData.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-md text-sm transition-colors ${
                      isActive
                        ? 'text-primary font-medium bg-secondary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
