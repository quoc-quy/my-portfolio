'use client'
import React from 'react'

type DiagramProps = {
  projectId: string
  lang: string
}

export default function SystemDiagram({ projectId, lang }: DiagramProps) {
  const isVi = lang === 'vi'

  if (projectId === 'talentcore') {
    return (
      <div className="w-full bg-card border border-border rounded-lg p-4 sm:p-5 font-mono text-xs text-foreground select-none">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 mb-5">
          <span className="text-[11px] uppercase text-muted-foreground font-medium tracking-wider">
            {isVi
              ? 'Kiến trúc ATS & AI Matching Pipeline'
              : 'ATS Architecture & AI Matching Pipeline'}
          </span>
          <span className="text-[11px] text-primary font-semibold">
            TALENTCORE / ATS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-2">
          {/* Client Block */}
          <div className="md:col-span-3 p-3.5 bg-secondary/70 border border-border rounded-md space-y-1 text-center">
            <span className="text-primary text-[10px] font-semibold">DUAL PORTALS</span>
            <div className="font-semibold text-foreground text-xs sm:text-sm">
              Next.js 16 Web
            </div>
            <div className="text-[10px] text-muted-foreground">Admin & Candidate</div>
            <div className="text-[10px] text-foreground/75">TanStack + @dnd-kit</div>
          </div>

          {/* Connections 1 */}
          <div className="hidden md:col-span-2 md:flex flex-col justify-around h-32 items-center text-[10px] text-muted-foreground">
            <span>REST / SSR →</span>
            <span>← WebSocket</span>
            <span>Live Stage →</span>
          </div>

          {/* Server / Async Workers */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <div className="p-3 bg-secondary/70 border border-border rounded-md space-y-0.5 text-center">
              <span className="text-primary text-[10px] font-semibold">MODULAR CORE</span>
              <div className="font-semibold text-foreground text-xs sm:text-sm">
                NestJS API
              </div>
              <div className="text-[10px] text-muted-foreground">RBAC & DTOs</div>
            </div>
            <div className="p-3 bg-secondary/70 border border-border rounded-md space-y-0.5 text-center">
              <span className="text-primary text-[10px] font-semibold">ASYNC WORKER</span>
              <div className="font-semibold text-foreground text-xs sm:text-sm">
                AI Processor & Cron
              </div>
              <div className="text-[10px] text-muted-foreground">
                Jitter Retries & Upsert
              </div>
            </div>
          </div>

          {/* Connections 2 */}
          <div className="hidden md:col-span-1 md:flex items-center justify-center text-muted-foreground text-xs">
            →
          </div>

          {/* Intelligence & Storage */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <div className="p-2.5 bg-background border border-border rounded-md space-y-0.5 text-center">
              <span className="text-primary text-[9px] font-semibold">AI ENGINE</span>
              <div className="font-semibold text-foreground text-xs">Claude Haiku 5.5</div>
              <div className="text-[10px] text-muted-foreground">
                {isVi ? 'Rubric 6 mức (0-100)' : '6-Tier Rubric (0-100)'}
              </div>
            </div>
            <div className="p-2.5 bg-background border border-border rounded-md space-y-0.5 text-center">
              <span className="text-muted-foreground text-[9px] font-semibold">
                STORAGE & SLA
              </span>
              <div className="font-semibold text-foreground text-xs">
                MongoDB Aggregations
              </div>
            </div>
            <div className="p-2 bg-background border border-border rounded-md text-center">
              <div className="text-[10px] font-medium text-muted-foreground">
                Socket.IO & Email SES
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-muted-foreground border-t border-border pt-3 mt-4 leading-relaxed font-sans">
          <strong className="text-foreground font-medium">
            {isVi ? 'Luồng xử lý AI: ' : 'AI Pipeline: '}
          </strong>
          {isVi
            ? 'Ứng viên nộp CV → NestJS lưu DB & đẩy AWS SQS → Worker chạy nền kích hoạt → Claude Haiku 5.5 đối soát Rubric 6 mức và kiểm chứng bằng chứng CV → Tự động cập nhật Stage và báo HR qua Socket.IO.'
            : 'Candidate submits CV → NestJS persists & enqueues AWS SQS → Background worker triggers → Claude Haiku 5.5 evaluates 6-tier rubric with raw CV evidence verification → Auto stage promotion and live Socket.IO alert.'}
        </div>
      </div>
    )
  }

  if (projectId === 'chatpulse') {
    return (
      <div className="w-full bg-card border border-border rounded-lg p-4 sm:p-5 font-mono text-xs text-foreground select-none">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 mb-5">
          <span className="text-[11px] uppercase text-muted-foreground font-medium tracking-wider">
            {isVi
              ? 'Kiến trúc hệ thống (SFU + RAG)'
              : 'System Architecture (SFU + RAG)'}
          </span>
          <span className="text-[11px] text-primary font-semibold">
            CHATPULSE / REAL-TIME
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-2">
          {/* Client Block */}
          <div className="md:col-span-3 p-3.5 bg-secondary/70 border border-border rounded-md space-y-1 text-center">
            <span className="text-primary text-[10px] font-semibold">CLIENT</span>
            <div className="font-semibold text-foreground text-xs sm:text-sm">
              React Web App
            </div>
            <div className="text-[10px] text-muted-foreground">Zustand State</div>
          </div>

          {/* Connections 1 */}
          <div className="hidden md:col-span-2 md:flex flex-col justify-around h-28 items-center text-[10px] text-muted-foreground">
            <span>REST →</span>
            <span>Socket.IO →</span>
            <span>WebRTC →</span>
          </div>

          {/* Server Gateway / Media */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <div className="p-3 bg-secondary/70 border border-border rounded-md space-y-0.5 text-center">
              <span className="text-primary text-[10px] font-semibold">API GATEWAY</span>
              <div className="font-semibold text-foreground text-xs sm:text-sm">
                Node.js Express
              </div>
            </div>
            <div className="p-3 bg-secondary/70 border border-border rounded-md space-y-0.5 text-center">
              <span className="text-primary text-[10px] font-semibold">MEDIA ENGINE</span>
              <div className="font-semibold text-foreground text-xs sm:text-sm">
                LiveKit SFU
              </div>
            </div>
          </div>

          {/* Connections 2 */}
          <div className="hidden md:col-span-1 md:flex items-center justify-center text-muted-foreground text-xs">
            →
          </div>

          {/* Storage & DB */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <div className="p-3 bg-background border border-border rounded-md space-y-0.5 text-center">
              <span className="text-muted-foreground text-[9px] font-semibold">
                OBJECT STORAGE
              </span>
              <div className="font-semibold text-foreground text-xs">AWS S3</div>
              <div className="text-[10px] text-muted-foreground">
                {isVi ? 'Multipart trực tiếp' : 'Direct Multipart'}
              </div>
            </div>
            <div className="p-3 bg-background border border-border rounded-md space-y-0.5 text-center">
              <span className="text-primary text-[9px] font-semibold">VECTOR DB</span>
              <div className="font-semibold text-foreground text-xs">MongoDB Atlas</div>
              <div className="text-[10px] text-muted-foreground">Vector Search</div>
            </div>
          </div>
        </div>

        <div className="text-xs text-muted-foreground border-t border-border pt-3 mt-4 leading-relaxed font-sans">
          <strong className="text-foreground font-medium">
            {isVi ? 'Luồng RAG: ' : 'RAG Pipeline: '}
          </strong>
          {isVi
            ? 'Câu hỏi người dùng → Node.js Gateway → Gemini Text Embeddings → MongoDB Atlas Vector Search → Truy xuất ngữ cảnh luật → Trả lời trực tiếp về Client.'
            : 'Client Query → Node.js Gateway → Gemini Text Embeddings → MongoDB Atlas Vector Search → Context Matching → Stream Answer back to Client.'}
        </div>
      </div>
    )
  }

  if (projectId === 'tripbee') {
    return (
      <div className="w-full bg-card border border-border rounded-lg p-4 sm:p-5 font-mono text-xs text-foreground select-none">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 mb-5">
          <span className="text-[11px] uppercase text-muted-foreground font-medium tracking-wider">
            {isVi
              ? 'Luồng đặt chỗ & CI/CD Pipeline'
              : 'Booking Transaction & CI/CD Diagram'}
          </span>
          <span className="text-[11px] text-primary font-semibold">
            TRIPBEE / BOOKING
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-2">
          {/* Client */}
          <div className="md:col-span-3 p-3.5 bg-secondary/70 border border-border rounded-md space-y-1 text-center">
            <span className="text-primary text-[10px] font-semibold">FRONTEND</span>
            <div className="font-semibold text-foreground text-xs sm:text-sm">
              React Web App
            </div>
            <div className="text-[10px] text-muted-foreground">Zustand State</div>
          </div>

          {/* Connections 1 */}
          <div className="hidden md:col-span-2 md:flex flex-col justify-around h-24 items-center text-[10px] text-muted-foreground">
            <span>REST →</span>
            <span>← Webhook</span>
          </div>

          {/* Backend */}
          <div className="md:col-span-3">
            <div className="p-3.5 bg-secondary/70 border border-border rounded-md space-y-1 text-center">
              <span className="text-primary text-[10px] font-semibold">API SERVICE</span>
              <div className="font-semibold text-foreground text-xs sm:text-sm">
                Spring Boot
              </div>
              <div className="text-[10px] text-foreground/75">
                {isVi ? 'Khóa lạc quan (@Version)' : 'Optimistic Lock (@Version)'}
              </div>
            </div>
          </div>

          {/* Connections 2 */}
          <div className="hidden md:col-span-1 md:flex items-center justify-center text-muted-foreground text-xs">
            →
          </div>

          {/* DB & Payments */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <div className="p-3 bg-background border border-border rounded-md space-y-0.5 text-center">
              <span className="text-muted-foreground text-[9px] font-semibold">
                RELATIONAL DB
              </span>
              <div className="font-semibold text-foreground text-xs">PostgreSQL</div>
              <div className="text-[10px] text-muted-foreground">JPA Versioning</div>
            </div>
            <div className="p-3 bg-background border border-border rounded-md space-y-0.5 text-center">
              <span className="text-primary text-[9px] font-semibold">PAYMENTS</span>
              <div className="font-semibold text-foreground text-xs">SePay / VietQR</div>
              <div className="text-[10px] text-muted-foreground">
                {isVi ? 'QR & Webhook tự động' : 'VietQR & Webhook'}
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-muted-foreground border-t border-border pt-3 mt-4 leading-relaxed flex flex-wrap items-center justify-between gap-2 font-sans">
          <span>
            <strong className="text-foreground font-medium">
              {isVi ? 'Khóa chỗ trống: ' : 'Inventory Lock: '}
            </strong>
            {isVi
              ? 'Kiểm tra @Version chống overbooking, tự động giải phóng chỗ chưa thanh toán sau 3 phút.'
              : 'Checks @Version against race conditions and releases unpaid holds automatically after 3 minutes.'}
          </span>
          <span className="font-mono text-[11px] text-primary font-medium">
            CI/CD: GitHub Actions &lt; 60s
          </span>
        </div>
      </div>
    )
  }

  return null
}
