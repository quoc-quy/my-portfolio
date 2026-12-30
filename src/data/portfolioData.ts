export const portfolioData = {
  vi: {
    nav: [
      { id: 'about', label: 'Giới thiệu' },
      { id: 'experience', label: 'Kinh nghiệm' },
      { id: 'projects', label: 'Dự án' },
      { id: 'skills', label: 'Kỹ năng' },
      { id: 'contact', label: 'Liên hệ' }
    ],
    hero: {
      role: 'Fullstack Developer (Frontend Focus)',
      name1: 'Trần Nguyễn',
      name2: 'Quốc Quý',
      hook: 'Xây dựng ứng dụng web hiện đại với giao diện trực quan, hiệu năng tốt và trải nghiệm người dùng mượt mà.',
      summary:
        'Sinh viên Kỹ thuật Phần mềm tại IUH, đã hoàn thành chương trình học và đang chờ nhận bằng tốt nghiệp, đã hoàn thành kỳ thực tập 3 tháng tại Automation Land với vai trò phát triển giao diện (UI/UX & Frontend) cho 3 sản phẩm production. Thành thạo React/Next.js, TypeScript, Tailwind CSS và có kinh nghiệm xây dựng hệ thống fullstack, real-time (Socket.io, LiveKit), thanh toán tự động (VietQR/SePay) và tích hợp AI.',
      cta1: 'Tải Xuống CV',
      cta2: 'Liên Hệ Ngay',
      viewCV: 'Xem CV',
      github: 'https://github.com/quoc-quy',
      linkedin: 'https://www.linkedin.com/in/quocquy/'
    },
    about: {
      title: 'Về Mình',
      description:
        'Mình là sinh viên Kỹ thuật Phần mềm tại Đại học Công nghiệp TP.HCM, đã hoàn thành chương trình học và đang chờ nhận bằng tốt nghiệp. Trong quá trình thực tập, mình đã trực tiếp xây dựng và tối ưu giao diện cho 3 sản phẩm thực tế — từ nền tảng bất động sản PropTech đến hệ thống chấm công doanh nghiệp. Song song đó, mình phát triển các đồ án fullstack như TalentCore (ATS tích hợp AI), ChatPulse (chat & gọi video realtime) và TripBee (đặt tour & thanh toán tự động).',
      professionalSummary:
        'Đang tìm kiếm vị trí Fullstack Developer (Frontend-leaning) tại môi trường sản phẩm, nơi có thể đóng góp kinh nghiệm React/Next.js và NestJS vào các sản phẩm ảnh hưởng thực tế đến người dùng.',
      educationTitle: 'Học Vấn',
      greeting: 'Xin chào, mình là Trần Nguyễn Quốc Quý!',
      education: [
        {
          time: '09/2022 - Dự kiến 12/2026',
          title: 'Kỹ thuật Phần mềm',
          desc: 'Đại học Công nghiệp TP.HCM (IUH)'
        }
      ]
    },
    experience: {
      badge: 'KINH NGHIỆM THỰC CHIẾN',
      title: 'Kinh Nghiệm Làm Việc',
      subtitle:
        'Thực tập sinh Frontend Developer tại Công ty Automation Land (07/2026 – 10/2026) — Tập trung thiết kế và phát triển giao diện cho 3 sản phẩm thực tế từ PropTech đến hệ thống quản trị doanh nghiệp.',
      company: 'Automation Land',
      period: '07/2026 - 10/2026',
      role: 'Frontend Developer Intern',
      projects: [
        {
          id: 'vinhomes-hoc-mon',
          number: '01',
          name: 'Vinhomes Hóc Môn',
          category: 'Giao Diện PropTech & Sa Bàn 360°',
          role: 'Frontend Developer',
          period: '07/2026 - 10/2026',
          tags: [
            'Next.js 15',
            'React 19',
            'Tailwind CSS',
            'Swiper',
            'Google Maps',
            'ApexCharts'
          ],
          highlights: [
            {
              title: 'Giao Diện Phân Khu, Bản Đồ Tương Tác & Sa Bàn 360°',
              desc: 'Xây dựng cổng thông tin dự án bằng Next.js 15, React 19 và Tailwind CSS với đầy đủ trang phân khu (Khu 1–3, Mặt bằng, Tiện ích, Vị trí). Phát triển bản đồ sử dụng đất tương tác (InteractiveLandUseMap), bộ chọn sản phẩm nhà ở/mặt bằng thấp tầng, slider tiện ích Swiper, Lightbox ảnh và nhúng sa bàn 360°.'
            },
            {
              title: 'UI Chuyển Đổi Khách Hàng, SEO & Giao Diện Admin',
              desc: 'Thiết kế hệ thống nút liên hệ nổi (Sticky Contact, Zalo), modal yêu cầu báo giá, điều hướng từng phần (SectionStepNavigator), chuyển đổi ngôn ngữ và cấu trúc JSON-LD SEO (Organization, Article, Breadcrumb). Đồng thời hoàn thiện giao diện quản trị Next.js 16 + Tailwind v4 tích hợp biểu đồ ApexCharts và trình soạn thảo SunEditor.'
            }
          ],
          images: [
            {
              src: '/automation-land/vinhomes-hoc-mon/vinhomes-hoc-mon-hero.png',
              title: 'Giao diện chính'
            },
            {
              src: '/automation-land/vinhomes-landing-page/vinhomes-landing-sa-ban.png',
              title: 'Sa bàn ảo 360°'
            },
            {
              src: '/automation-land/vinhomes-landing-page/vinhomes-landing-hero.png',
              title: 'Banner phân khu'
            }
          ]
        },
        {
          id: 'cham-cong',
          number: '02',
          name: 'Hệ Thống Chấm Công',
          category: 'Giao Diện Web Admin Doanh Nghiệp',
          role: 'Frontend Developer',
          period: '07/2026 - 10/2026',
          tags: [
            'React 19',
            'Tailwind CSS v4',
            'shadcn/ui',
            'TanStack Query v5',
            'Recharts'
          ],
          highlights: [
            {
              title: 'Dashboard Web Admin React 19 & Biểu Đồ Recharts',
              desc: 'Phát triển giao diện quản trị trên React 19, Vite, Tailwind CSS v4 và shadcn/Radix UI với thanh tìm kiếm lệnh nhanh (Command Palette), bảng dữ liệu kèm Skeleton Loading, InfiniteSelect và modal thống kê chi tiết. Trực quan hóa dữ liệu chuyên cần bằng Recharts (tuân thủ theo phòng ban, top đi trễ, biểu đồ xu hướng).'
            },
            {
              title: 'Giao Diện Đa Module Nghiệp Vụ Nhân Sự & Chấm Công',
              desc: 'Xây dựng UI xuyên suốt các phân hệ chấm công, lịch làm việc, báo cáo ngày, bàn giao ca, phòng ban, nhân sự, tuyển dụng, bảng lương và tạm ứng, đảm bảo bố cục đồng nhất, thao tác lọc/tìm kiếm mượt mà và trải nghiệm tối ưu cho bộ phận nhân sự.'
            }
          ],
          images: [
            {
              src: '/automation-land/cham-cong/cham-cong-login.png',
              title: 'Màn hình đăng nhập'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-ql-cham-cong.png',
              title: 'Quản lý chấm công'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-thong-ke-1-nv.png',
              title: 'Thống kê nhân viên'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-ql-lich-lam-viec.png',
              title: 'Lịch làm việc'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-lich-lam-viec-ca-nhan.png',
              title: 'Lịch cá nhân'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-phong-ban.png',
              title: 'Phòng ban'
            }
          ]
        },
        {
          id: 'bat-dong-san-so-do',
          number: '03',
          name: 'Môi Giới Bất Động Sản Sổ Đỏ',
          category: 'Giao Diện Cổng BĐS & Ký Gửi',
          role: 'Frontend Developer',
          period: '07/2026 - 10/2026',
          link: 'https://moigioibatdongsansodo.com/',
          tags: [
            'Next.js 16',
            'React 19',
            'Tailwind CSS',
            'Framer Motion',
            'Leaflet / MapLibre',
            'Responsive UI'
          ],
          highlights: [
            {
              title: 'Trang Chủ Đa Tầng, Bản Đồ Tương Tác & Giá Đất',
              desc: 'Thiết kế giao diện trang chủ bằng Next.js 16 và Tailwind CSS với Hero tìm kiếm lọc bất động sản đa tầng, bố cục thẻ quỹ căn chồng lớp (Floating Overlap), bản đồ khu vực kèm điểm nóng tương tác (AnimatedHotspot) và trang bản đồ giá đất (Leaflet / MapLibre GL). Tạo hiệu ứng mượt mà cho FAQ, tab tài liệu và các section bằng Framer Motion.'
            },
            {
              title: 'Luồng Ký Gửi 3 Bước & Giao Diện Thi Thử Chứng Chỉ',
              desc: 'Hoàn thiện giao diện ký gửi bất động sản theo quy trình Stepper 3 bước (Thông tin cơ bản → Mô tả chi tiết → Xem lại & xác nhận) kèm kiểm tra dữ liệu trực tiếp và sửa lỗi hiển thị SunEditor trên di động. Thiết kế thêm giao diện thi thử chứng chỉ môi giới (bộ câu hỏi, sidebar tiến độ, modal xác nhận nộp bài) và bộ công cụ tính lãi vay/thuế BĐS.'
            }
          ],
          images: [
            {
              src: '/automation-land/so-do/so-do-hero.png',
              title: 'Trang chủ tìm kiếm'
            },
            {
              src: '/automation-land/so-do/so-do-ky-gui.png',
              title: 'Form ký gửi'
            },
            {
              src: '/automation-land/so-do/so-do-thi-chung-chi.png',
              title: 'Thi chứng chỉ BĐS'
            }
          ]
        }
      ]
    },
    skills: {
      title: 'Hệ Sinh Thái Kỹ Năng',
      subtitle: 'Phân loại chi tiết năng lực kỹ thuật và quy trình làm việc.',
      categories: [
        {
          name: 'Frontend',
          desc: 'Viết mã nguồn JavaScript, TypeScript sạch, thiết kế giao diện responsive và xây dựng UI component chuẩn hóa.',
          items: [
            'JavaScript',
            'TypeScript',
            'React',
            'Next.js',
            'Tailwind CSS',
            'Shadcn UI'
          ]
        },
        {
          name: 'Backend & DB',
          desc: 'Xây dựng RESTful API bảo mật, kiến trúc backend module hóa và quản lý cơ sở dữ liệu quan hệ & NoSQL.',
          items: [
            'Node.js',
            'NestJS',
            'Java / Spring Boot',
            'PostgreSQL',
            'MongoDB',
            'Redis'
          ]
        },
        {
          name: 'State & Data',
          desc: 'Quản lý client state, xử lý asynchronous data fetching, validate dữ liệu form và quản lý luồng dữ liệu.',
          items: ['TanStack Query', 'React Hook Form', 'Zod', 'Redux', 'Zustand']
        },
        {
          name: 'Nền Tảng Cloud & Infrastructure',
          desc: 'Container hóa ứng dụng, tự động hóa pipeline CI/CD, lưu trữ đám mây và triển khai hệ thống real-time.',
          items: [
            'Docker',
            'AWS S3',
            'GitHub Actions (CI/CD)',
            'Socket.io',
            'LiveKit (WebRTC)',
            'Vercel',
            'Railway'
          ]
        },
        {
          name: 'Công Cụ',
          desc: 'Công cụ hỗ trợ quản lý mã nguồn version control, thiết kế UI/UX, thử nghiệm API và quản lý dự án.',
          items: ['Git', 'GitHub', 'Figma', 'Postman', 'Jira']
        },
        {
          name: 'AI Integration',
          desc: 'Tích hợp mô hình ngôn ngữ lớn (LLM), kỹ thuật RAG Vector Search, kết nối API AI và trợ lý lập trình.',
          items: [
            'RAG',
            'Google Gemini API',
            'OpenRouter',
            'AI-Assisted Development'
          ]
        }
      ]
    },
    projects: {
      title: 'Dự Án Nổi Bật',
      viewGithub: 'Mã Nguồn',
      viewDemo: 'Xem Demo',
      categories: {
        all: 'Tất cả',
        main: 'Dự án chính',
        tailwind: 'Tailwind CSS',
        js: 'JavaScript',
        'html-css': 'HTML & CSS'
      },
      items: [
        {
          id: 'talentcore',
          period: '07/2026 - Hiện tại',
          title: 'TalentCore - Hệ Thống Tuyển Dụng ATS Tích Hợp AI',
          tagline: 'Hệ sinh thái tuyển dụng đa nền tảng (Web & Mobile) tích hợp AI',
          desc: 'Hệ thống Quản lý Tuyển dụng (ATS) gồm 2 cổng web (Next.js 16) và 2 ứng dụng di động (React Native Expo). Các chức năng trọng tâm: tự động bóc tách CV (PDF/DOCX), chấm điểm AI có giải trình theo thang Rubric 6 mức kết hợp đồ thị kỹ năng tham khảo ESCO (Claude Haiku 5.5 qua OpenRouter), xử lý bất đồng bộ qua AWS SQS/S3, bảng Kanban kéo-thả thời gian thực (@dnd-kit + Socket.io), gợi ý ứng viên cũ, phỏng vấn trực tuyến Jitsi Meet, thư mời nhận việc xác thực OTP SMS và Dashboard KPI/SLA.',
          stack: [
            'Next.js 16',
            'React 19',
            'TypeScript',
            'Tailwind CSS',
            'TanStack Query',
            '@dnd-kit',
            'NestJS',
            'MongoDB',
            'AWS SQS / S3',
            'Claude Haiku 5.5',
            'Socket.io',
            'React Native (Expo)'
          ],
          github: 'https://github.com/EricMai2112/TalentCore.git',
          demo: '',
          image: '/projects/talentcore/talentcore-dashboard.png',
          images: [
            {
              src: '/projects/talentcore/talentcore-dashboard.png',
              title: 'Dashboard Quản Trị ATS & Phân Tích SLA'
            },
            {
              src: '/projects/talentcore/talentcore-kanban.png',
              title: 'Bảng Kanban Tuyển Dụng Kéo Thả (@dnd-kit)'
            },
            {
              src: '/projects/talentcore/talentcore-career.png',
              title: 'Cổng Nghề Nghiệp Ứng Viên Chuẩn SEO'
            },
            {
              src: '/projects/talentcore/talentcore-tieu-chi.png',
              title: 'Bộ Tiêu Chí Chấm Điểm AI (Rubric 6 Mức)'
            },
            {
              src: '/projects/talentcore/talentcore-application.png',
              title: 'Giao Diện Nộp Đơn & Ứng Tuyển'
            },
            {
              src: '/projects/talentcore/talentcore-JD.png',
              title: 'Bản Mô Tả Công Việc (Job Description)'
            },
            {
              src: '/projects/talentcore/talentcore-calendar.png',
              title: 'Lịch Phỏng Vấn Tuyển Dụng (Jitsi Meet)'
            },
            {
              src: '/projects/talentcore/talentcore-calendar-candidate.png',
              title: 'Lịch Phỏng Vấn Của Ứng Viên'
            },
            {
              src: '/projects/talentcore/talentcore-offer.png',
              title: 'Quản Lý Thư Mời Nhận Việc (OTP SMS)'
            },
            {
              src: '/projects/talentcore/talentcore-email.png',
              title: 'Hệ Thống Email Tự Động Hóa'
            },
            {
              src: '/projects/talentcore/talentcore-profile.png',
              title: 'Hồ Sơ Năng Lực Ứng Viên'
            },
            {
              src: '/projects/talentcore/talentcore-login.png',
              title: 'Đăng Nhập Phân Quyền Đa Cổng'
            }
          ],
          category: 'main',
          caseStudy: {
            problem:
              'Quy trình tuyển dụng thủ công qua email và bảng tính khiến HR quá tải khi sàng lọc CV, dễ đánh giá cảm tính, khó theo dõi tiến độ ứng viên giữa nhiều phòng ban và thiếu công cụ phối hợp phỏng vấn – phê duyệt Offer khép kín.',
            solution:
              'Xây dựng hệ sinh thái ATS đa nền tảng (2 cổng web Next.js 16 + 2 mobile app React Native Expo + NestJS Modular API). Tích hợp AI bóc tách CV & chấm điểm Rubric 6 mức kết hợp đồ thị tri thức kỹ năng ESCO có kiểm chứng bằng chứng; tách tải tác vụ AI bằng AWS SQS & lưu trữ AWS S3; trực quan hóa quy trình bằng Kanban kéo-thả thời gian thực; tự động sinh phòng họp Jitsi Meet và xác thực phản hồi Offer Letter qua mã OTP SMS.',
            architecture: {
              nodes: [
                {
                  id: '1',
                  label: 'Web Admin & Cổng Ứng Viên (Next.js 16) + 2 App Expo',
                  type: 'frontend'
                },
                { id: '2', label: 'NestJS Modular API Server', type: 'backend' },
                {
                  id: '3',
                  label: 'AWS SQS Worker & Cron Scheduler',
                  type: 'service'
                },
                {
                  id: '4',
                  label: 'Claude Haiku 5.5 (via OpenRouter)',
                  type: 'service'
                },
                {
                  id: '5',
                  label: 'MongoDB Atlas + Đồ thị kỹ năng (ESCO)',
                  type: 'database'
                },
                {
                  id: '6',
                  label: 'AWS S3 (Lưu CV/Offer) & CloudWatch',
                  type: 'storage'
                },
                {
                  id: '7',
                  label: 'Socket.IO, Jitsi Meet, Email & SMS OTP',
                  type: 'service'
                }
              ],
              edges: [
                { from: '1', to: '2', label: 'REST API / SSR Data Fetching' },
                {
                  from: '1',
                  to: '7',
                  label: 'WebSockets (Kanban & Thông báo)'
                },
                { from: '2', to: '5', label: 'Đọc / Ghi dữ liệu tuyển dụng' },
                { from: '2', to: '6', label: 'Lưu trữ CV & Offer Letter' },
                {
                  from: '2',
                  to: '3',
                  label: 'Đẩy tác vụ AI vào hàng đợi SQS'
                },
                { from: '3', to: '4', label: 'Chấm Rubric 6 mức (T = 0)' },
                {
                  from: '3',
                  to: '5',
                  label: 'Bù điểm đồ thị kỹ năng & cập nhật kết quả'
                }
              ]
            },
            challenges: [
              {
                title: 'AI Chấm Điểm Cảm Tính & Hạn Chế Ảo Giác',
                desc: 'Nếu để LLM chấm điểm liên tục 0–100 tự do, điểm số dễ thiếu nhất quán, không giải trình được và có thể bỏ sót ứng viên có kỹ năng tương đương.',
                resolution:
                  'Áp dụng thang Rubric 6 mức rời rạc (0, 20, 40, 60, 80, 100) với temperature = 0.0, bắt buộc trích dẫn bằng chứng nguyên văn (evidence) và giải thích lý do (reasoning). Kết hợp đồ thị tri thức kỹ năng tham khảo ESCO để bù điểm có kiểm soát (chặn liên ngành) cho kỹ năng gần giống và tái kiểm chứng bằng chứng ở backend.'
              },
              {
                title: 'Tách Tải Bất Đồng Bộ Cho Tác Vụ AI Nặng',
                desc: 'Việc bóc tách PDF/DOCX và gọi LLM chấm điểm tốn vài giây mỗi hồ sơ; nếu xử lý đồng bộ sẽ làm nghẽn API khi nhiều ứng viên nộp đơn cùng lúc.',
                resolution:
                  'Tích hợp AWS SQS làm hàng đợi xử lý nền (AwsSqsService & AiMatchingProcessor), lưu trữ file gốc trên AWS S3, giám sát qua AWS CloudWatch và gọi mô hình claude-haiku-5.5 qua OpenRouter kèm cơ chế retry tự động khi gặp lỗi.'
              },
              {
                title: 'Khép Kín Phỏng Vấn, Offer & Kéo-Thả Kanban Mượt Mà',
                desc: 'Quy trình thực tế cần phối hợp đồng bộ giữa Admin, HR, Trưởng phòng, Người phỏng vấn và Ứng viên trên cả web và di động mà không giật lag UI.',
                resolution:
                  'Sử dụng @dnd-kit kết hợp Optimistic UI và Socket.io để cập nhật Kanban tức thì; tự động tạo link phòng họp Jitsi Meet duy nhất cho mỗi lịch phỏng vấn kèm phiếu chấm điểm (InterviewEvaluation); quản lý Offer Letter kèm OTP SMS hết hạn sau 5 phút và xuất báo cáo Excel (exceljs/xlsx).'
              }
            ],
            tradeOffs: [
              {
                title: 'Kiến trúc Modular Monolith kết hợp Hàng đợi Đám mây',
                desc: 'Tổ chức backend theo 15 module nghiệp vụ gọn gàng trên NestJS Modular Monolith thay vì chia Microservices quá sớm, giúp giảm độ trễ giao tiếp nội bộ nhưng vẫn tách tải được phần nặng nhất (AI Matching) qua AWS SQS.'
              },
              {
                title: 'Sử dụng Claude Haiku 5.5 qua OpenRouter',
                desc: 'Lựa chọn mô hình claude-haiku-5.5 (qua OpenRouter) giúp cân bằng tốt giữa tốc độ suy luận, chi phí token và chất lượng trích xuất bằng chứng/chấm điểm theo cấu trúc JSON Schema nghiêm ngặt.'
              }
            ],
            results:
              'Hoàn thiện hệ sinh thái ATS gồm 2 cổng web (Admin & Ứng viên) và 2 ứng dụng di động (Expo), bao phủ 15 module nghiệp vụ: quản lý JD & tiêu chí AI, bóc tách CV tự động, chấm điểm Rubric 6 mức kèm đồ thị kỹ năng ESCO, gợi ý tái ứng tuyển từ kho hồ sơ cũ, Kanban động kéo-thả thời gian thực, lịch phỏng vấn tự sinh Jitsi Meet kèm phiếu đánh giá, Offer Letter xác thực OTP SMS 5 phút, thông báo Email/WebSocket và Dashboard KPI/phễu/SLA.'
          }
        },
        {
          id: 'chatpulse',
          period: '01/2026 - 05/2026',
          title: 'ChatPulse - Nhắn Tin & Gọi Video Thời Gian Thực',
          tagline: 'Real-time Messaging & Group Video Calling Platform',
          desc: 'Ứng dụng nhắn tin 1-1/nhóm và gọi video thời gian thực đa nền tảng (Web React & Mobile React Native Expo). Tích hợp Socket.io cho nhắn tin tức thời (online/offline, đã nhận/đã xem, trả lời, thả cảm xúc, ghim tin nhắn) và LiveKit SFU WebRTC cho cuộc gọi thoại/video nhóm có signaling đầy đủ (gọi, tham gia, chấp nhận, từ chối, bật/tắt mic & camera). Bổ sung lưu trữ tệp AWS S3 Multipart và trợ lý AI tra cứu luật.',
          stack: [
            'React',
            'React Native (Expo)',
            'TypeScript',
            'Tailwind CSS',
            'Zustand',
            'Socket.io',
            'LiveKit (WebRTC)',
            'Express',
            'MongoDB'
          ],
          github: 'https://github.com/quoc-quy/ChatPulse.git',
          demo: 'https://chatpulse-frontend.vercel.app/',
          image: '/projects/chatpulse/chatpulse.png',
          images: [
            {
              src: '/projects/chatpulse/chatpulse.png',
              title: 'Giao Diện Nhắn Tin Thời Gian Thực'
            },
            {
              src: '/projects/chatpulse/web-call.png',
              title: 'Gọi Video Nhóm (LiveKit SFU WebRTC)'
            },
            {
              src: '/projects/chatpulse/web-ai.png',
              title: 'Trợ Lý AI Tra Cứu Luật (RAG)'
            },
            {
              src: '/projects/chatpulse/login-form.png',
              title: 'Đăng Nhập & Xác Thực Người Dùng'
            },
            {
              src: '/projects/chatpulse/mobile-chat.jpg',
              title: 'Giao Diện Chat Trên Điện Thoại'
            },
            {
              src: '/projects/chatpulse/mobile-call.jpg',
              title: 'Cuộc Gọi Video Trên Di Động'
            },
            {
              src: '/projects/chatpulse/mobile-profile.jpg',
              title: 'Trang Cá Nhân & Cài Đặt Di Động'
            }
          ],
          category: 'main',
          caseStudy: {
            problem:
              'Người dùng cần một nền tảng nhắn tin và gọi video ổn định trên cả web lẫn di động, hỗ trợ đầy đủ tương tác thời gian thực (trạng thái trực tuyến, đã xem, trả lời, cảm xúc, nhóm chat) và gọi video nhóm không bị giật lag khi nhiều người tham gia.',
            solution:
              'Xây dựng kiến trúc nhắn tin qua Socket.io kết hợp signaling cuộc gọi đầy đủ; tích hợp LiveKit SFU (Selective Forwarding Unit) cấp JWT token từ backend để truyền tải luồng video/âm thanh tối ưu cho Web và React Native Mobile; hỗ trợ thêm tải file dung lượng lớn qua AWS S3 Multipart Upload và trợ lý AI tra cứu luật giao thông (RAG).',
            architecture: {
              nodes: [
                {
                  id: '1',
                  label: 'Client (Web React & Mobile Expo)',
                  type: 'frontend'
                },
                { id: '2', label: 'Express API Server', type: 'backend' },
                {
                  id: '3',
                  label: 'Socket.IO (Chat & Call Signaling)',
                  type: 'service'
                },
                {
                  id: '4',
                  label: 'LiveKit SFU (Video/Audio Media)',
                  type: 'service'
                },
                { id: '5', label: 'AWS S3 (Object Storage)', type: 'storage' },
                {
                  id: '6',
                  label: 'MongoDB (Messages, Calls, RAG)',
                  type: 'database'
                }
              ],
              edges: [
                { from: '1', to: '2', label: 'HTTP REST & LiveKit Token' },
                {
                  from: '1',
                  to: '3',
                  label: 'WebSockets (Chat, Seen, Call Signaling)'
                },
                { from: '1', to: '4', label: 'WebRTC (Video/Audio Streams)' },
                { from: '1', to: '5', label: 'S3 Multipart Upload' },
                { from: '2', to: '6', label: 'Lưu hội thoại, tin nhắn & cuộc gọi' }
              ]
            },
            challenges: [
              {
                title: 'Đồng Bộ Nhắn Tin & Trạng Thái Realtime Đa Thiết Bị',
                desc: 'Khi một người dùng mở nhiều tab hoặc đăng nhập đồng thời trên web và mobile, trạng thái online/offline và biên nhận đã gửi/đã xem rất dễ bị sai lệch.',
                resolution:
                  'Quản lý room theo `userId` trên Socket.io, kiểm tra danh sách socket đang kết nối (`fetchSockets`) trước khi phát sự kiện offline kèm `lastActiveAt`; đồng bộ chính xác `message_delivered`, `message_seen`, trả lời tin nhắn (`replyToId`), thả biểu cảm (`reactions`), ghim và xóa tin nhắn.'
              },
              {
                title: 'Tối Ưu Cuộc Gọi Video Nhóm & Luồng Signaling',
                desc: 'Mô hình WebRTC Peer-to-Peer làm quá tải băng thông client khi gọi nhóm, đồng thời việc xử lý đồng bộ trạng thái cuộc gọi (đang đổ chuông, chấp nhận, từ chối, rời phòng) dễ bị treo UI.',
                resolution:
                  'Chuyển sang kiến trúc LiveKit SFU kết hợp cấp phát JWT token (`livekit-server-sdk`) từ backend. Xây dựng bộ sự kiện signaling qua Socket.io (`call:initiate`, `call:join`, `call:accepted`, `call:reject`, `call:leave`, `call:toggle-media`) cùng giao diện `GlobalCallUI` có chế độ thu nhỏ và xử lý graceful khi thiếu camera/mic.'
              }
            ],
            tradeOffs: [
              {
                title: 'LiveKit SFU so với WebRTC Peer-to-Peer (Mesh)',
                desc: 'Chọn LiveKit SFU để mỗi thiết bị chỉ cần đẩy lên một luồng media duy nhất và nhận luồng phù hợp từ server, giúp giảm mạnh tải CPU/băng thông so với Mesh P2P khi có nhiều người tham gia cùng lúc.'
              }
            ],
            results:
              'Hoàn thiện nền tảng nhắn tin 1-1/nhóm thời gian thực (online/offline, đã gửi/đã xem, reply, reaction, ghim, quản lý nhóm, kết bạn) và gọi video/thoại nhóm ổn định trên cả Web React lẫn Mobile Expo qua LiveKit SFU (thử nghiệm tối đa 7 người tham gia đồng thời). Bổ sung chia sẻ tệp lớn qua AWS S3 Multipart Upload (chunk 5MB) và trợ lý AI tra cứu luật giao thông.'
          }
        },
        {
          id: 'tripbee',
          period: '10/2025 - 05/2026',
          title: 'TripBee - Đặt Tour & Thanh Toán Tự Động',
          tagline: 'Travel Booking & VietQR Automated Payment Platform',
          desc: 'Nền tảng đặt tour du lịch đa bước với tìm kiếm/lọc linh hoạt, quy trình đặt chỗ an toàn, quản lý 5 trạng thái đơn và tính phí hủy tour theo chính sách. Tích hợp thanh toán tự động qua mã QR động VietQR kết hợp SePay Webhook (chống trùng giao dịch, retry tự động) và Scheduler giải phóng chỗ trống sau 3 phút nếu quá hạn thanh toán.',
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
          demo: 'https://tripbeefrontend.vercel.app/',
          image: '/projects/tripbee/tripbee.png',
          images: [
            {
              src: '/projects/tripbee/tripbee.png',
              title: 'Trang Chủ & Tìm Kiếm Tour Đa Bộ Lọc'
            },
            {
              src: '/projects/tripbee/tripbee-tour.jpg',
              title: 'Chi Tiết Tour & Quy Trình Đặt Chỗ'
            },
            {
              src: '/projects/tripbee/tripbee-about.png',
              title: 'Trang Giới Thiệu & Dịch Vụ Tour'
            }
          ],
          category: 'main',
          caseStudy: {
            problem:
              'Đơn đặt tour chưa thanh toán dễ giữ chỗ ảo gây thất thoát doanh thu; đồng thời quy trình đối soát chuyển khoản thủ công chậm trễ, dễ nhầm lẫn mã đơn hoặc xử lý trùng khi webhook thanh toán gửi lại.',
            solution:
              'Xây dựng luồng đặt tour trọn vẹn (PROCESSING → CONFIRMED → COMPLETED / CANCELED / CANCELLATION_REQUESTED) kèm chính sách hoàn hủy tự động. Tích hợp sinh mã VietQR động và đối soát tự động qua SePay Webhook (`/api/webhooks/seepay`), kết hợp Scheduler định kỳ mỗi phút tự động thu hồi booking quá hạn 3 phút.',
            architecture: {
              nodes: [
                {
                  id: '1',
                  label: 'Client App (React & TanStack Query)',
                  type: 'frontend'
                },
                { id: '2', label: 'Spring Boot API Server', type: 'backend' },
                { id: '3', label: 'PostgreSQL Database', type: 'database' },
                {
                  id: '4',
                  label: 'VietQR & SePay Webhook Gateway',
                  type: 'service'
                },
                {
                  id: '5',
                  label: 'Scheduler (60s) & Email Service',
                  type: 'service'
                }
              ],
              edges: [
                { from: '1', to: '2', label: 'REST API & Polling trạng thái' },
                { from: '2', to: '3', label: 'JPA @Transactional Queries' },
                { from: '4', to: '2', label: 'Webhook xác nhận giao dịch' },
                { from: '5', to: '3', label: 'Thu hồi đơn quá hạn 3 phút' }
              ]
            },
            challenges: [
              {
                title: 'Đối Soát Thanh Toán Tự Động & Chống Trùng Giao Dịch',
                desc: 'Webhook từ cổng thanh toán có thể gửi lặp lại cùng một mã giao dịch hoặc nội dung chuyển khoản không chứa đúng mã đơn đặt tour.',
                resolution:
                  'Thiết kế bảng `PendingPayment` lưu log mọi giao dịch đến theo `transactionCode`: bỏ qua nếu đã ở trạng thái `RESOLVED`, ghi nhận `PENDING` để admin kiểm tra tay nếu không tìm thấy mã booking. Áp dụng `@Retryable` (tối đa 3 lần, backoff 3–5s) và `@Transactional` khi cập nhật trạng thái đơn sang `CONFIRMED`.'
              },
              {
                title: 'Giữ Chỗ Có Thời Hạn & Đồng Bộ UI Thanh Toán Realtime',
                desc: 'Nếu người dùng tạo đơn rồi rời đi không chuyển khoản, số chỗ trống sẽ bị treo vĩnh viễn và giao diện không phản ánh đúng thời gian còn lại.',
                resolution:
                  'Xây dựng màn hình thanh toán hiển thị mã QR động VietQR (đúng số tiền + nội dung chuyển khoản) kèm đồng hồ đếm ngược 3 phút và cơ chế TanStack Query polling tự ngắt ngay khi `CONFIRMED`/`CANCELED`/hết hạn. Ở backend, `@Scheduled(fixedRate = 60000)` tự động xóa các đơn `PROCESSING` quá 3 phút.'
              }
            ],
            tradeOffs: [
              {
                title: 'HTTP Polling có điều kiện so với WebSocket cho màn hình thanh toán',
                desc: 'Sử dụng TanStack Query polling chỉ bật trong vòng 3 phút khi đang chờ thanh toán và tự dừng ngay khi đổi trạng thái, giúp đơn giản hóa hạ tầng backend mà vẫn đảm bảo trải nghiệm xác nhận đơn tức thì.'
              }
            ],
            results:
              'Hoàn thiện luồng đặt tour & thanh toán tự động: tìm kiếm lọc tour đa tiêu chí, tính giá theo loại hành khách, theo dõi lịch sử & 5 trạng thái đơn, ước tính hoàn/hủy tour theo chính sách kèm email tự động. Thanh toán qua mã QR động VietQR đối soát bằng SePay Webhook (có log chống trùng) và tự động thu hồi booking chưa thanh toán sau 3 phút.'
          }
        },
        {
          title: 'Tea-Station Store',
          desc: 'Trang thương mại trà thảo mộc responsive với Tailwind CSS, tối ưu tốc độ tải trang và hiệu ứng hover mượt mà.',
          stack: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
          github: 'https://github.com/quoc-quy/tea-station.git',
          demo: 'https://quoc-quy.github.io/tea-station/',
          image: '/tea_station.png',
          category: 'tailwind'
        },
        {
          title: 'Uppo-Modal Library',
          desc: 'Thư viện modal gọn nhẹ bằng Vanilla JavaScript, không phụ thuộc framework, tối ưu cho khả năng tái sử dụng và tích hợp linh hoạt.',
          stack: ['HTML', 'CSS', 'JavaScript'],
          github: 'https://github.com/quoc-quy/Uppo-Modal.git',
          demo: 'https://quoc-quy.github.io/Uppo-Modal/',
          image: '/uppo-modal.png',
          category: 'js'
        },
        {
          title: 'Tabex Tab Library',
          desc: 'Thư viện quản lý tab nội dung bằng JavaScript thuần, viết theo hướng module với xử lý sự kiện tối ưu và chuyển đổi tab mượt mà.',
          stack: ['HTML', 'CSS', 'JavaScript'],
          github: 'https://github.com/quoc-quy/Tabex.git',
          demo: 'https://quoc-quy.github.io/Tabex/',
          image: '/tabex.png',
          category: 'js'
        },
        {
          title: 'Todo-List App',
          desc: 'Ứng dụng quản lý công việc với CRUD hoàn chỉnh, quản lý vòng đời dữ liệu và đồng bộ offline qua localStorage.',
          stack: ['HTML', 'CSS', 'JavaScript'],
          github: 'https://github.com/quoc-quy/Todo-List.git',
          demo: 'https://quoc-quy.github.io/Todo-List/',
          image: '/todo_list.png',
          category: 'js'
        },
        {
          title: 'Web Layout Mockup',
          desc: 'Giao diện web giới thiệu dịch vụ chuẩn pixel-perfect, áp dụng cấu trúc HTML5 ngữ nghĩa (semantic) và CSS3 có tổ chức.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-02.git',
          demo: 'https://quoc-quy.github.io/f8-project-02/',
          image: '/html-01.png',
          category: 'html-css'
        },
        {
          title: 'Studio Landing Page',
          desc: 'Landing page studio sáng tạo với hiệu ứng hover mượt mà và giao diện tương thích đa trình duyệt.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-03.git',
          demo: 'https://quoc-quy.github.io/f8-project-03/',
          image: '/html-02.png',
          category: 'html-css'
        },
        {
          title: 'SaaS Platform Landing',
          desc: 'Landing page sản phẩm SaaS với Flexbox và CSS Grid, xử lý co giãn màn hình phức tạp và responsive đa thiết bị.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-04.git',
          demo: 'https://quoc-quy.github.io/f8-project-04/',
          image: '/html-03.png',
          category: 'html-css'
        },
        {
          title: 'Custom Web Design',
          desc: 'Giao diện web độc lập với CSS tổ chức theo phương pháp BEM, dễ bảo trì và mở rộng quy mô.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-doc-lap-1.git',
          demo: 'https://quoc-quy.github.io/f8-project-doc-lap-1/',
          image: '/html-04.png',
          category: 'html-css'
        },
        {
          title: 'Digital Agency Layout',
          desc: 'Giao diện doanh nghiệp kỹ thuật số hiện đại với hiệu ứng glassmorphism, gradient nổi bật và CSS tối ưu dung lượng.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-doc-lap-2.git',
          demo: 'https://quoc-quy.github.io/f8-project-doc-lap-2/',
          image: '/html-05.png',
          category: 'html-css'
        },
        {
          title: 'Corporate Web Portal',
          desc: 'Layout doanh nghiệp phức tạp với sidebar responsive, lưới thông tin dạng dashboard và hiệu ứng tương tác hover.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-05.git',
          demo: 'https://quoc-quy.github.io/f8-project-05/',
          image: '/html-06.png',
          category: 'html-css'
        }
      ]
    },
    contact: {
      title: 'Cùng Xây Dựng Sản Phẩm Tiếp Theo.',
      subtitle:
        'Bạn đang tìm một developer nhiệt huyết hoặc có dự án thú vị? Hãy kết nối ngay.',
      avatar: '/avatar.png',
      email: 'quocquytnqq@gmail.com',
      phone: '0353 870 787',
      github: 'https://github.com/quoc-quy',
      linkedin: 'https://www.linkedin.com/in/quocquy/',
      location: 'TP. Hồ Chí Minh, Việt Nam',
      formTitle: 'Gửi Tin Nhắn Nhanh',
      formName: 'Họ và tên của bạn',
      formEmail: 'Email liên hệ',
      formMessage: 'Lời nhắn',
      formSubmit: 'Gửi liên hệ',
      formSuccess: 'Cảm ơn bạn! Lời nhắn của bạn đã được ghi nhận.'
    }
  },
  en: {
    nav: [
      { id: 'about', label: 'About' },
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'skills', label: 'Skills' },
      { id: 'contact', label: 'Contact' }
    ],
    hero: {
      role: 'Fullstack Developer (Frontend Focus)',
      name1: 'Tran Nguyen',
      name2: 'Quoc Quy',
      hook: 'Building modern web applications with intuitive interfaces, strong performance, and seamless user experiences.',
      summary:
        'Software Engineering student at IUH who has completed all coursework and is awaiting graduation, having completed a 3-month internship at Automation Land focused on UI/UX and frontend development across 3 production products. Proficient in React/Next.js, TypeScript, and Tailwind CSS, with fullstack experience in real-time systems (Socket.io, LiveKit), automated payments (VietQR/SePay), and AI integration.',
      cta1: 'Download CV',
      cta2: 'Get In Touch',
      viewCV: 'View CV',
      github: 'https://github.com/quoc-quy',
      linkedin: 'https://www.linkedin.com/in/quocquy/'
    },
    about: {
      title: 'About Me',
      description:
        'I am a Software Engineering student at the Industrial University of Ho Chi Minh City who has completed all coursework and is awaiting graduation. During my internship, I focused on designing and refining user interfaces for 3 production products — from PropTech real estate portals to an enterprise attendance platform. Alongside that, I built fullstack projects including TalentCore (AI-powered ATS), ChatPulse (real-time chat & video calling), and TripBee (tour booking & automated payments).',
      professionalSummary:
        'Seeking a Fullstack Developer (Frontend-leaning) position in a product-driven environment where I can contribute my React/Next.js and NestJS experience to products that make a real impact on users.',
      educationTitle: 'Education',
      greeting: "Hello, I'm Tran Nguyen Quoc Quy!",
      education: [
        {
          time: '09/2022 - Expected 12/2026',
          title: 'Software Engineering',
          desc: 'Industrial University of Ho Chi Minh City (IUH)'
        }
      ]
    },
    experience: {
      badge: 'WORK EXPERIENCE',
      title: 'Work Experience',
      subtitle:
        'Frontend Developer Intern at Automation Land (07/2026 – 10/2026) — Focused on designing and developing user interfaces across 3 production products from PropTech portals to enterprise dashboards.',
      company: 'Automation Land',
      period: '07/2026 - 10/2026',
      role: 'Frontend Developer Intern',
      projects: [
        {
          id: 'vinhomes-hoc-mon',
          number: '01',
          name: 'Vinhomes Hoc Mon',
          category: 'PropTech UI & 360° Virtual Tour',
          role: 'Frontend Developer',
          period: '07/2026 - 10/2026',
          tags: [
            'Next.js 15',
            'React 19',
            'Tailwind CSS',
            'Swiper',
            'Google Maps',
            'ApexCharts'
          ],
          highlights: [
            {
              title: 'Subdivision Pages, Interactive Map & 360° Virtual Tour',
              desc: 'Built the customer-facing portal with Next.js 15, React 19, and Tailwind CSS covering subdivision pages (Zones 1–3, Master Plan, Amenities, Location). Implemented the interactive land-use map (InteractiveLandUseMap), housing/low-rise layout selectors, Swiper amenity sliders, image lightbox, and embedded 360° virtual tours.'
            },
            {
              title: 'Lead-Conversion UI, SEO & Admin Dashboard',
              desc: 'Designed floating contact controls (Sticky Contact, Zalo), quote request modals, section-step navigation, language switcher, and structured JSON-LD SEO schemas (Organization, Article, Breadcrumb). Also built the Next.js 16 + Tailwind v4 admin UI with ApexCharts analytics and SunEditor.'
            }
          ],
          images: [
            {
              src: '/automation-land/vinhomes-hoc-mon/vinhomes-hoc-mon-hero.png',
              title: 'Main Portal View'
            },
            {
              src: '/automation-land/vinhomes-landing-page/vinhomes-landing-sa-ban.png',
              title: '360° Virtual Tour'
            },
            {
              src: '/automation-land/vinhomes-landing-page/vinhomes-landing-hero.png',
              title: 'Subdivision Showcase'
            }
          ]
        },
        {
          id: 'cham-cong',
          number: '02',
          name: 'Attendance System',
          category: 'Enterprise Web Admin UI',
          role: 'Frontend Developer',
          period: '07/2026 - 10/2026',
          tags: [
            'React 19',
            'Tailwind CSS v4',
            'shadcn/ui',
            'TanStack Query v5',
            'Recharts'
          ],
          highlights: [
            {
              title: 'React 19 Admin Dashboard & Recharts Visualizations',
              desc: 'Developed the admin interface with React 19, Vite, Tailwind CSS v4, and shadcn/Radix UI featuring a quick-action Command Palette, data tables with skeleton loading, InfiniteSelect, and employee analytics modals. Built interactive Recharts dashboards for department compliance, top late employees, and trend lines.'
            },
            {
              title: 'Multi-Module HR & Attendance Business UI',
              desc: 'Designed consistent interfaces across attendance, schedules, daily reports, shift handover, departments, employees, recruitment, payroll, and salary advances, ensuring unified layouts, responsive filtering/search, and an intuitive HR workflow.'
            }
          ],
          images: [
            {
              src: '/automation-land/cham-cong/cham-cong-login.png',
              title: 'Login Screen'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-ql-cham-cong.png',
              title: 'Attendance Log Table'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-thong-ke-1-nv.png',
              title: 'Employee Analytics'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-ql-lich-lam-viec.png',
              title: 'Schedule Management'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-lich-lam-viec-ca-nhan.png',
              title: 'Personal Roster'
            },
            {
              src: '/automation-land/cham-cong/cham-cong-phong-ban.png',
              title: 'Departments'
            }
          ]
        },
        {
          id: 'bat-dong-san-so-do',
          number: '03',
          name: 'So Do Real Estate Brokerage',
          category: 'Real Estate Portal & Consignment UI',
          role: 'Frontend Developer',
          period: '07/2026 - 10/2026',
          link: 'https://moigioibatdongsansodo.com/',
          tags: [
            'Next.js 16',
            'React 19',
            'Tailwind CSS',
            'Framer Motion',
            'Leaflet / MapLibre',
            'Responsive UI'
          ],
          highlights: [
            {
              title: 'Multi-Layer Homepage, Interactive Map & Land Price UI',
              desc: 'Designed the homepage with Next.js 16 and Tailwind CSS featuring a multi-level property search hero, Floating Overlap inventory cards, regional interactive maps with animated hotspots, and a land price map view (Leaflet / MapLibre GL). Added smooth Framer Motion animations for FAQs, document tabs, and sections.'
            },
            {
              title: '3-Step Consignment Stepper & Certification Exam UI',
              desc: 'Delivered the 3-step property consignment UI (Basic Info → Description → Review & Confirm) with real-time validation and fixed SunEditor mobile layout issues. Built the brokerage certification mock-exam interface (question cards, progress sidebar, submit confirmation modal) plus loan and real-estate tax calculator tools.'
            }
          ],
          images: [
            {
              src: '/automation-land/so-do/so-do-hero.png',
              title: 'Homepage Property Search'
            },
            {
              src: '/automation-land/so-do/so-do-ky-gui.png',
              title: 'Consignment Form'
            },
            {
              src: '/automation-land/so-do/so-do-thi-chung-chi.png',
              title: 'Certification Exam'
            }
          ]
        }
      ]
    },
    skills: {
      title: 'Skill Ecosystem',
      subtitle:
        'Technical capabilities organized by domains. Strictly no arbitrary percentage scales.',
      categories: [
        {
          name: 'Frontend',
          desc: 'Writing clean JavaScript and TypeScript, building responsive interfaces, and modular UI components.',
          items: [
            'JavaScript',
            'TypeScript',
            'React',
            'Next.js',
            'Tailwind CSS',
            'Shadcn UI'
          ]
        },
        {
          name: 'Backend & DB',
          desc: 'Building secure RESTful APIs, modular backend architecture, and relational & NoSQL databases.',
          items: [
            'Node.js',
            'NestJS',
            'Java / Spring Boot',
            'PostgreSQL',
            'MongoDB',
            'Redis'
          ]
        },
        {
          name: 'State & Data',
          desc: 'Managing application state, asynchronous data fetching, form validation, and complex data flows.',
          items: ['TanStack Query', 'React Hook Form', 'Zod', 'Redux', 'Zustand']
        },
        {
          name: 'Cloud & Infrastructure',
          desc: 'Containerization, automated CI/CD pipelines, cloud object storage, and real-time streaming infrastructure.',
          items: [
            'Docker',
            'AWS S3',
            'GitHub Actions (CI/CD)',
            'Socket.io',
            'LiveKit (WebRTC)',
            'Vercel',
            'Railway'
          ]
        },
        {
          name: 'Developer Tools',
          desc: 'Standard tools for version control, UI design, API testing, and team project management.',
          items: ['Git', 'GitHub', 'Figma', 'Postman', 'Jira']
        },
        {
          name: 'AI Integration',
          desc: 'LLM integrations, RAG vector search, AI API routing, and AI-assisted development tools.',
          items: [
            'RAG',
            'Google Gemini API',
            'OpenRouter',
            'AI-Assisted Development'
          ]
        }
      ]
    },
    projects: {
      title: 'Featured Projects',
      viewGithub: 'Source Code',
      viewDemo: 'Live Demo',
      categories: {
        all: 'All',
        main: 'Featured',
        tailwind: 'Tailwind CSS',
        js: 'JavaScript',
        'html-css': 'HTML & CSS'
      },
      items: [
        {
          id: 'talentcore',
          period: '07/2026 - Present',
          title: 'TalentCore - AI-Powered Recruitment ATS',
          tagline: 'Cross-Platform (Web & Mobile) AI Applicant Tracking Ecosystem',
          desc: 'An Applicant Tracking System (ATS) spanning 2 web portals (Next.js 16) and 2 mobile apps (React Native Expo). Core capabilities include automated PDF/DOCX CV parsing, explainable AI matching with a 6-tier rubric and ESCO-inspired skill graph compensation (Claude Haiku 5.5 via OpenRouter), async processing via AWS SQS & S3, real-time drag-and-drop Kanban (@dnd-kit + Socket.io), candidate rediscovery, Jitsi Meet interview scheduling, OTP SMS offer verification, and KPI/SLA analytics.',
          stack: [
            'Next.js 16',
            'React 19',
            'TypeScript',
            'Tailwind CSS',
            'TanStack Query',
            '@dnd-kit',
            'NestJS',
            'MongoDB',
            'AWS SQS / S3',
            'Claude Haiku 5.5',
            'Socket.io',
            'React Native (Expo)'
          ],
          github: 'https://github.com/EricMai2112/TalentCore.git',
          demo: '',
          image: '/projects/talentcore/talentcore-dashboard.png',
          images: [
            {
              src: '/projects/talentcore/talentcore-dashboard.png',
              title: 'Admin ATS Workspace & SLA Dashboard'
            },
            {
              src: '/projects/talentcore/talentcore-kanban.png',
              title: 'Interactive Drag-and-Drop Kanban (@dnd-kit)'
            },
            {
              src: '/projects/talentcore/talentcore-career.png',
              title: 'SEO-Optimized Candidate Career Portal'
            },
            {
              src: '/projects/talentcore/talentcore-tieu-chi.png',
              title: 'AI Scoring Criteria (6-Tier Rubric)'
            },
            {
              src: '/projects/talentcore/talentcore-application.png',
              title: 'Candidate Application Submission Form'
            },
            {
              src: '/projects/talentcore/talentcore-JD.png',
              title: 'Job Description & Requirement Specs'
            },
            {
              src: '/projects/talentcore/talentcore-calendar.png',
              title: 'Recruiter Interview Calendar (Jitsi Meet)'
            },
            {
              src: '/projects/talentcore/talentcore-calendar-candidate.png',
              title: 'Candidate Interview Invitation View'
            },
            {
              src: '/projects/talentcore/talentcore-offer.png',
              title: 'Offer Letter Management (OTP SMS)'
            },
            {
              src: '/projects/talentcore/talentcore-email.png',
              title: 'Automated Email Outreach Gateway'
            },
            {
              src: '/projects/talentcore/talentcore-profile.png',
              title: 'Candidate Profile & CV Verification'
            },
            {
              src: '/projects/talentcore/talentcore-login.png',
              title: 'Multi-Role RBAC Authentication'
            }
          ],
          category: 'main',
          caseStudy: {
            problem:
              'Manual hiring workflows across spreadsheets and emails overwhelm recruiters during CV screening, introduce subjective scoring bias, fragment communication across departments, and lack end-to-end interview and offer coordination.',
            solution:
              'Built a cross-platform ATS ecosystem (2 Next.js 16 web portals + 2 Expo React Native mobile apps + NestJS Modular API). Integrated AI CV parsing and a 6-tier rubric matcher backed by an ESCO-inspired skill graph and evidence verification; decoupled heavy AI workloads via AWS SQS & S3; added a real-time Kanban pipeline, auto-generated Jitsi Meet interview rooms, and 5-minute OTP SMS offer verification.',
            architecture: {
              nodes: [
                {
                  id: '1',
                  label: 'Admin & Candidate Portals (Next.js 16) + 2 Expo Apps',
                  type: 'frontend'
                },
                { id: '2', label: 'NestJS Modular API Server', type: 'backend' },
                {
                  id: '3',
                  label: 'AWS SQS Worker & Cron Scheduler',
                  type: 'service'
                },
                {
                  id: '4',
                  label: 'Claude Haiku 5.5 (via OpenRouter)',
                  type: 'service'
                },
                {
                  id: '5',
                  label: 'MongoDB Atlas + Skill Graph (ESCO)',
                  type: 'database'
                },
                {
                  id: '6',
                  label: 'AWS S3 (CV/Offer Storage) & CloudWatch',
                  type: 'storage'
                },
                {
                  id: '7',
                  label: 'Socket.IO, Jitsi Meet, Email & SMS OTP',
                  type: 'service'
                }
              ],
              edges: [
                { from: '1', to: '2', label: 'REST API / SSR Data Fetching' },
                {
                  from: '1',
                  to: '7',
                  label: 'WebSockets (Kanban & Alerts)'
                },
                { from: '2', to: '5', label: 'Read / Write Recruitment Data' },
                { from: '2', to: '6', label: 'Store CVs & Offer Letters' },
                {
                  from: '2',
                  to: '3',
                  label: 'Enqueue Heavy AI Jobs via SQS'
                },
                { from: '3', to: '4', label: '6-Tier Rubric Scoring (T = 0)' },
                {
                  from: '3',
                  to: '5',
                  label: 'Skill Graph Compensation & Persistence'
                }
              ]
            },
            challenges: [
              {
                title: 'Reducing LLM Hallucinations & Subjective Scoring',
                desc: 'Unconstrained 0–100 LLM scoring leads to inconsistent grades, unexplainable decisions, and false rejections of candidates holding equivalent skills.',
                resolution:
                  'Enforced a discrete 6-tier rubric (0, 20, 40, 60, 80, 100) at temperature = 0.0 requiring verbatim CV evidence and concise reasoning. Layered an ESCO-inspired skill knowledge graph with cross-sector boundaries to provide bounded compensation for closely related skills, plus backend evidence verification.'
              },
              {
                title: 'Decoupling Heavy AI Workloads from API Latency',
                desc: 'Parsing PDF/DOCX resumes and running LLM evaluations takes several seconds per candidate, risking request timeouts during hiring spikes if executed synchronously.',
                resolution:
                  'Implemented an asynchronous AWS SQS pipeline (AwsSqsService & AiMatchingProcessor) with AWS S3 object storage, CloudWatch observability, and claude-haiku-5.5 via OpenRouter with automatic retry handling.'
              },
              {
                title: 'End-to-End Coordination Across Kanban, Interviews & Offers',
                desc: 'Modern hiring requires real-time collaboration among Admins, HR, Department Managers, Interviewers, and Candidates across web and mobile without UI lag.',
                resolution:
                  'Combined @dnd-kit with Optimistic UI and Socket.io for instant Kanban moves; automated unique Jitsi Meet room URLs and structured interview scorecards (InterviewEvaluation); secured offer responses with 5-minute SMS OTP codes; and enabled Excel report exports (exceljs/xlsx).'
              }
            ],
            tradeOffs: [
              {
                title: 'Modular Monolith + Cloud Queue vs. Microservices',
                desc: 'Organized the NestJS backend into 15 cohesive domain modules instead of premature microservices, avoiding distributed transaction overhead while offloading heavy AI matching to AWS SQS.'
              },
              {
                title: 'Using Claude Haiku 5.5 via OpenRouter',
                desc: 'Selecting claude-haiku-5.5 (via OpenRouter) balances fast inference latency, token cost efficiency, and reliable structured JSON Schema outputs for rubric scoring and evidence extraction.'
              }
            ],
            results:
              'Delivered a cross-platform ATS spanning 2 web portals (Admin & Candidate) and 2 Expo mobile apps across 15 backend modules: JD & weighted criteria management, automated CV parsing, 6-tier rubric matching with ESCO-inspired skill graph compensation, candidate rediscovery, real-time drag-and-drop Kanban, Jitsi Meet scheduling with scorecards, 5-minute SMS OTP offer confirmation, email/WebSocket alerts, and KPI/funnel/SLA dashboards.'
          }
        },
        {
          id: 'chatpulse',
          period: '01/2026 - 05/2026',
          title: 'ChatPulse - Real-Time Chat & Video Calling',
          tagline: 'Real-time Messaging & Group Video Calling Platform',
          desc: 'A cross-platform (Web React & Mobile Expo) messaging and video calling app. Features Socket.io real-time 1-on-1/group chat (online presence, delivered/seen receipts, replies, reactions, pinned messages) and LiveKit SFU WebRTC group calls with complete signaling (initiate, join, accept, reject, leave, mic/camera toggle). Supplemented by AWS S3 multipart file uploads and a RAG traffic-law assistant.',
          stack: [
            'React',
            'React Native (Expo)',
            'TypeScript',
            'Tailwind CSS',
            'Zustand',
            'Socket.io',
            'LiveKit (WebRTC)',
            'Express',
            'MongoDB'
          ],
          github: 'https://github.com/quoc-quy/ChatPulse.git',
          demo: 'https://chatpulse-frontend.vercel.app/',
          image: '/projects/chatpulse/chatpulse.png',
          images: [
            {
              src: '/projects/chatpulse/chatpulse.png',
              title: 'Real-Time Messaging Interface'
            },
            {
              src: '/projects/chatpulse/web-call.png',
              title: 'Group Video Conferencing (LiveKit SFU WebRTC)'
            },
            {
              src: '/projects/chatpulse/web-ai.png',
              title: 'RAG Legal Assistant'
            },
            {
              src: '/projects/chatpulse/login-form.png',
              title: 'Authentication & Session Portal'
            },
            {
              src: '/projects/chatpulse/mobile-chat.jpg',
              title: 'Responsive Mobile Chat View'
            },
            {
              src: '/projects/chatpulse/mobile-call.jpg',
              title: 'Mobile Video Calling Interface'
            },
            {
              src: '/projects/chatpulse/mobile-profile.jpg',
              title: 'Mobile User Profile & Settings'
            }
          ],
          category: 'main',
          caseStudy: {
            problem:
              'Users needed a unified chat and video calling experience across web and mobile with responsive real-time feedback (presence, seen receipts, replies, reactions, group controls) and smooth multi-party video calls.',
            solution:
              'Engineered real-time messaging and call signaling over Socket.io; integrated LiveKit SFU (Selective Forwarding Unit) with backend-issued JWT tokens for scalable video/audio calls on Web and React Native Mobile; supplemented with AWS S3 multipart uploads and a RAG assistant.',
            architecture: {
              nodes: [
                {
                  id: '1',
                  label: 'Client (Web React & Mobile Expo)',
                  type: 'frontend'
                },
                { id: '2', label: 'Express API Server', type: 'backend' },
                {
                  id: '3',
                  label: 'Socket.IO (Chat & Call Signaling)',
                  type: 'service'
                },
                {
                  id: '4',
                  label: 'LiveKit SFU (Video/Audio Media)',
                  type: 'service'
                },
                { id: '5', label: 'AWS S3 (Object Storage)', type: 'storage' },
                {
                  id: '6',
                  label: 'MongoDB (Messages, Calls, RAG)',
                  type: 'database'
                }
              ],
              edges: [
                { from: '1', to: '2', label: 'HTTP REST & LiveKit Token' },
                {
                  from: '1',
                  to: '3',
                  label: 'WebSockets (Chat, Seen, Call Signaling)'
                },
                { from: '1', to: '4', label: 'WebRTC (Video/Audio Streams)' },
                { from: '1', to: '5', label: 'S3 Multipart Upload' },
                { from: '2', to: '6', label: 'Persist Chats & Call Logs' }
              ]
            },
            challenges: [
              {
                title: 'Multi-Device Presence & Real-Time Receipt Sync',
                desc: 'When a user connects from multiple browser tabs or both web and mobile, online/offline indicators and delivered/seen states can easily drift out of sync.',
                resolution:
                  'Scoped Socket.io rooms by `userId` and checked active connections (`fetchSockets`) before emitting offline status with `lastActiveAt`; synchronized `message_delivered`, `message_seen`, replies (`replyToId`), reactions, pins, and deletions consistently.'
              },
              {
                title: 'Group Video Scaling & Call Signaling Lifecycle',
                desc: 'Mesh Peer-to-Peer WebRTC degrades quickly in group calls, and unsynchronized ringing/accept/reject states can leave call overlays stuck.',
                resolution:
                  'Adopted LiveKit SFU with backend JWT generation (`livekit-server-sdk`). Built a complete Socket.io signaling flow (`call:initiate`, `call:join`, `call:accepted`, `call:reject`, `call:leave`, `call:toggle-media`) paired with a minimizable `GlobalCallUI` and graceful handling when cameras/mics are unavailable.'
              }
            ],
            tradeOffs: [
              {
                title: 'LiveKit SFU vs. Mesh Peer-to-Peer WebRTC',
                desc: 'Selected LiveKit SFU so each participant uploads one media stream and receives optimized downstream tracks, significantly reducing client CPU and bandwidth usage during group video calls.'
              }
            ],
            results:
              'Shipped cross-platform 1-on-1/group real-time messaging (presence, delivered/seen, replies, reactions, pins, friend & group management) and LiveKit SFU group video calling (tested with up to 7 concurrent participants) across Web React and Mobile Expo, plus AWS S3 5MB-chunk multipart uploads and a traffic-law RAG assistant.'
          }
        },
        {
          id: 'tripbee',
          period: '10/2025 - 05/2026',
          title: 'TripBee - Tour Booking & Automated Payments',
          tagline: 'Travel Booking & VietQR Automated Payment Platform',
          desc: 'A multi-step tour booking platform featuring flexible search/filters, dynamic passenger pricing, 5 booking statuses, and policy-based cancellation estimates. Integrates automated VietQR payments via SePay webhooks (duplicate-transaction protection, Spring @Retryable) and a 60-second scheduler that releases unpaid bookings after 3 minutes.',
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
          demo: 'https://tripbeefrontend.vercel.app/',
          image: '/projects/tripbee/tripbee.png',
          images: [
            {
              src: '/projects/tripbee/tripbee.png',
              title: 'Home & Multi-filter Tour Search'
            },
            {
              src: '/projects/tripbee/tripbee-tour.jpg',
              title: 'Tour Details & Booking Workflow'
            },
            {
              src: '/projects/tripbee/tripbee-about.png',
              title: 'Company Intro & Services Page'
            }
          ],
          category: 'main',
          caseStudy: {
            problem:
              'Unpaid reservations can hold tour inventory indefinitely, while manual bank-transfer reconciliation is slow and vulnerable to duplicate webhook deliveries or mismatched transfer descriptions.',
            solution:
              'Built an end-to-end booking lifecycle (`PROCESSING`, `CONFIRMED`, `COMPLETED`, `CANCELED`, `CANCELLATION_REQUESTED`) with automated refund estimation. Integrated dynamic VietQR generation with SePay webhook verification (`/api/webhooks/seepay`) and a scheduled job that releases expired holds after 3 minutes.',
            architecture: {
              nodes: [
                {
                  id: '1',
                  label: 'Client App (React & TanStack Query)',
                  type: 'frontend'
                },
                { id: '2', label: 'Spring Boot API Server', type: 'backend' },
                { id: '3', label: 'PostgreSQL Database', type: 'database' },
                {
                  id: '4',
                  label: 'VietQR & SePay Webhook Gateway',
                  type: 'service'
                },
                {
                  id: '5',
                  label: 'Scheduler (60s) & Email Service',
                  type: 'service'
                }
              ],
              edges: [
                { from: '1', to: '2', label: 'REST API & Status Polling' },
                { from: '2', to: '3', label: 'JPA @Transactional Queries' },
                { from: '4', to: '2', label: 'Payment Confirmation Webhook' },
                { from: '5', to: '3', label: 'Release Unpaid Holds (3m)' }
              ]
            },
            challenges: [
              {
                title: 'Automated Payment Reconciliation & Idempotency',
                desc: 'Payment webhooks may retry the same transaction or arrive with transfer notes missing a valid booking ID.',
                resolution:
                  'Added a `PendingPayment` log keyed by `transactionCode` to ignore already-`RESOLVED` events and flag unmatched transfers as `PENDING` for admin review. Applied `@Retryable` (max 3 attempts, 3–5s backoff) inside `@Transactional` when confirming bookings.'
              },
              {
                title: 'Timed Slot Holds & Real-Time Checkout Feedback',
                desc: 'Abandoned checkouts lock tour seats if left uncleaned, and users need live payment confirmation with clear expiration feedback.',
                resolution:
                  'Built the payment screen with dynamic VietQR codes (exact amount & transfer content), a 3-minute countdown timer, and conditional TanStack Query polling that stops immediately upon `CONFIRMED`, `CANCELED`, or timeout. A backend `@Scheduled(fixedRate = 60000)` job purges `PROCESSING` bookings older than 3 minutes.'
              }
            ],
            tradeOffs: [
              {
                title: 'Conditional HTTP Polling vs. WebSockets for Checkout',
                desc: 'Used TanStack Query polling scoped solely to the 3-minute payment window and disabled immediately after status resolution, keeping backend infrastructure simple while delivering responsive payment confirmation.'
              }
            ],
            results:
              'Delivered an end-to-end tour booking and automated payment flow: multi-filter tour discovery, dynamic passenger pricing, 5-state booking history, policy-based cancellation estimates with email notifications, dynamic VietQR payments verified via idempotent SePay webhooks, and automatic 3-minute unpaid-booking cleanup.'
          }
        },
        {
          title: 'Tea-Station Store',
          desc: 'A responsive herbal tea e-commerce landing page with optimized loading performance, Tailwind CSS styling, and smooth hover micro-interactions.',
          stack: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
          github: 'https://github.com/quoc-quy/tea-station.git',
          demo: 'https://quoc-quy.github.io/tea-station/',
          image: '/tea_station.png',
          category: 'tailwind'
        },
        {
          title: 'Uppo-Modal Library',
          desc: 'A lightweight, framework-independent modal library built with vanilla JavaScript, optimized for reusability and seamless integration.',
          stack: ['HTML', 'CSS', 'JavaScript'],
          github: 'https://github.com/quoc-quy/Uppo-Modal.git',
          demo: 'https://quoc-quy.github.io/Uppo-Modal/',
          image: '/uppo-modal.png',
          category: 'js'
        },
        {
          title: 'Tabex Tab Library',
          desc: 'A modular tab management library built with vanilla JavaScript, featuring efficient event delegation and smooth panel transitions.',
          stack: ['HTML', 'CSS', 'JavaScript'],
          github: 'https://github.com/quoc-quy/Tabex.git',
          demo: 'https://quoc-quy.github.io/Tabex/',
          image: '/tabex.png',
          category: 'js'
        },
        {
          title: 'Todo-List App',
          desc: 'A clean task manager application with full CRUD operations, local state lifecycle management, and offline synchronization using localStorage.',
          stack: ['HTML', 'CSS', 'JavaScript'],
          github: 'https://github.com/quoc-quy/Todo-List.git',
          demo: 'https://quoc-quy.github.io/Todo-List/',
          image: '/todo_list.png',
          category: 'js'
        },
        {
          title: 'Web Layout Mockup',
          desc: 'A pixel-perfect service-showcase web interface with semantic HTML5 structure and well-organized, maintainable CSS3 styling.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-02.git',
          demo: 'https://quoc-quy.github.io/f8-project-02/',
          image: '/html-01.png',
          category: 'html-css'
        },
        {
          title: 'Studio Landing Page',
          desc: 'A creative studio landing page with smooth hover transitions, optimized for cross-browser compatibility and responsiveness.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-03.git',
          demo: 'https://quoc-quy.github.io/f8-project-03/',
          image: '/html-02.png',
          category: 'html-css'
        },
        {
          title: 'SaaS Platform Landing',
          desc: 'A SaaS product landing page with advanced responsive layouts using Flexbox and CSS Grid for smooth multi-device viewport handling.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-04.git',
          demo: 'https://quoc-quy.github.io/f8-project-04/',
          image: '/html-03.png',
          category: 'html-css'
        },
        {
          title: 'Custom Web Design',
          desc: 'An independent landing page layout with CSS organized under the BEM methodology for modular scaling and long-term maintenance.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-doc-lap-1.git',
          demo: 'https://quoc-quy.github.io/f8-project-doc-lap-1/',
          image: '/html-04.png',
          category: 'html-css'
        },
        {
          title: 'Digital Agency Layout',
          desc: 'A modern digital agency web layout with glassmorphism effects, vibrant gradients, and optimized CSS for fast load times.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-doc-lap-2.git',
          demo: 'https://quoc-quy.github.io/f8-project-doc-lap-2/',
          image: '/html-05.png',
          category: 'html-css'
        },
        {
          title: 'Corporate Web Portal',
          desc: 'A complex corporate web layout with a responsive sidebar, dashboard grid structure, and interactive hover feedback animations.',
          stack: ['HTML', 'CSS'],
          github: 'https://github.com/quoc-quy/f8-project-05.git',
          demo: 'https://quoc-quy.github.io/f8-project-05/',
          image: '/html-06.png',
          category: 'html-css'
        }
      ]
    },
    contact: {
      title: "Let's Build What's Next.",
      subtitle:
        "Looking for a motivated developer or have an interesting project? Let's connect.",
      avatar: '/avatar.png',
      email: 'quocquytnqq@gmail.com',
      phone: '0353 870 787',
      github: 'https://github.com/quoc-quy',
      linkedin: 'https://www.linkedin.com/in/quocquy/',
      location: 'Ho Chi Minh City, Vietnam',
      formTitle: 'Send a Message',
      formName: 'Your Name',
      formEmail: 'Contact Email',
      formMessage: 'Message',
      formSubmit: 'Submit Message',
      formSuccess: 'Thank you! Your message has been received successfully.'
    }
  }
}
