export const cvData = {
  personal: {
    name: 'Tran Nguyen Quoc Quy',
    role: 'Web Developer Intern',
    email: 'quocquytnqq@gmail.com',
    github: 'https://github.com/quoc-quy',
    linkedin: 'https://linkedin.com'
  },
  skills: {
    frontend: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'ReactJS', 'Next.js'],
    styling: ['Tailwind CSS', 'Shadcn/UI', 'Socket.io', 'Lucide Icons'],
    tools: [
      'Node.js',
      'Express',
      'Git/GitHub',
      'Zustand',
      'Axios',
      'MongoDB',
      'PostgreSQL',
      'Figma',
      'Postman'
    ]
  },
  projects: [
    {
      id: 'talentcore',
      title: 'TalentCore - AI-Powered ATS',
      descEn:
        'Cross-platform Applicant Tracking System (Next.js 16, NestJS, Expo) featuring PDF/DOCX CV parsing, 6-tier rubric AI matching with ESCO-inspired skill graph compensation, AWS SQS/S3 async pipeline, real-time Kanban, Jitsi Meet interviews, and OTP SMS offer verification.',
      descVi:
        'Hệ thống Quản lý Tuyển dụng ATS đa nền tảng (Next.js 16, NestJS, Expo) với bóc tách CV tự động, chấm điểm AI Rubric 6 mức kết hợp đồ thị kỹ năng ESCO, hàng đợi AWS SQS/S3, Kanban thời gian thực, phỏng vấn Jitsi Meet và xác thực Offer qua OTP SMS.',
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'NestJS',
        'MongoDB',
        'AWS SQS / S3',
        'Claude Haiku 5.5',
        'Socket.io'
      ],
      github: 'https://github.com/EricMai2112/TalentCore.git',
      demo: ''
    },
    {
      id: 'chatpulse',
      title: 'ChatPulse Real-Time Chat & Video Call',
      descEn:
        'Cross-platform 1-on-1/group messaging (Socket.io: online presence, delivered/seen, replies, reactions, pins) and LiveKit SFU WebRTC group video calling with complete call signaling across Web and Expo Mobile.',
      descVi:
        'Ứng dụng nhắn tin 1-1/nhóm (Socket.io: online/offline, đã nhận/đã xem, trả lời, cảm xúc, ghim) và gọi video nhóm LiveKit SFU WebRTC có signaling đầy đủ trên Web và Mobile Expo.',
      stack: [
        'React',
        'React Native (Expo)',
        'TypeScript',
        'Tailwind CSS',
        'Zustand',
        'Socket.io',
        'LiveKit',
        'Express',
        'MongoDB'
      ],
      github: 'https://github.com/quoc-quy/ChatPulse.git',
      demo: 'https://chatpulse-frontend.vercel.app/'
    },
    {
      id: 'tripbee',
      title: 'TripBee Tour Booking & Payments',
      descEn:
        'Multi-step tour booking platform with dynamic pricing, 5 booking statuses, policy-based cancellation estimates, dynamic VietQR payments verified via idempotent SePay webhooks, and automated 3-minute hold expiration.',
      descVi:
        'Nền tảng đặt tour du lịch đa bước với tính giá động, 5 trạng thái đơn, ước tính hoàn/hủy theo chính sách, thanh toán VietQR tự động đối soát qua SePay webhook (chống trùng) và tự động thu hồi đơn quá hạn 3 phút.',
      stack: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'TanStack Query',
        'Java (Spring Boot)',
        'PostgreSQL',
        'VietQR / SePay'
      ],
      github: 'https://github.com/quoc-quy/TripBee.git',
      demo: 'https://tripbeefrontend.vercel.app/'
    }
  ]
}
