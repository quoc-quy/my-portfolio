import type { Metadata } from 'next'
import { Be_Vietnam_Pro, JetBrains_Mono, Lora } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const beVietnamPro = Be_Vietnam_Pro({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'vietnamese'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
})

const lora = Lora({
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'vietnamese'],
  variable: '--font-lora',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://quocquy-portfolio.vercel.app'),
  title: {
    default: 'Trần Nguyễn Quốc Quý | Fullstack Developer',
    template: '%s | Trần Nguyễn Quốc Quý',
  },
  description:
    'Portfolio of Tran Nguyen Quoc Quy, Fullstack Developer (Frontend Focus) specializing in Next.js 16, React 19, TypeScript, NestJS, and real-time AI systems.',
  keywords: [
    'Tran Nguyen Quoc Quy',
    'Quoc Quy',
    'Web Developer',
    'Frontend Developer',
    'Fullstack Developer',
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Automation Land',
    'TalentCore',
    'ChatPulse',
    'TripBee',
  ],
  authors: [{ name: 'Trần Nguyễn Quốc Quý', url: 'https://github.com/quoc-quy' }],
  creator: 'Trần Nguyễn Quốc Quý',
  icons: {
    icon: '/logo.png',
    apple: '/icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://quocquy-portfolio.vercel.app',
    siteName: 'Trần Nguyễn Quốc Quý Portfolio',
    title: 'Trần Nguyễn Quốc Quý | Fullstack Developer',
    description:
      'Xây dựng ứng dụng web hiện đại với giao diện trực quan, hiệu năng cao và tích hợp AI.',
    images: [
      {
        url: '/avatar.png',
        width: 1200,
        height: 630,
        alt: 'Trần Nguyễn Quốc Quý',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trần Nguyễn Quốc Quý | Fullstack Developer',
    description:
      'Xây dựng ứng dụng web hiện đại với giao diện trực quan, hiệu năng cao và tích hợp AI.',
    images: ['/avatar.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${beVietnamPro.variable} ${lora.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground transition-colors duration-200`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
