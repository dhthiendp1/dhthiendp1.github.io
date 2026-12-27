/**
 * Space Calibration Lab — Centralized Portfolio Data (VI / EN)
 * ------------------------------------------------------------------
 * Chỉnh sửa file này để cập nhật nội dung cá nhân, kinh nghiệm, dự án,
 * chứng chỉ và hình ảnh thực tế mà không cần sửa HTML/CSS.
 *
 * LƯU Ý BẢO MẬT & TRUNG THỰC:
 * - Không tự thêm chức danh, chứng chỉ, thành tích hoặc số liệu chưa xác thực.
 * - Chỉ đưa ảnh và số liệu công việc đã được công ty cho phép công khai.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandName: "Hữu Thiên",
    brandTag: "SPACE CALIBRATION LAB",
    fullName: "Đỗ Hữu Thiên",
    shortName: "Hữu Thiên",
    avatar: "assets/avatar.jpg",
    cvUrl: "", // Điền đường dẫn file PDF CV, ví dụ: "assets/Do-Huu-Thien-CV.pdf"
    location: {
      vi: "TP. Hồ Chí Minh, Việt Nam",
      en: "Ho Chi Minh City, Vietnam",
    },
    email: "dhthiendp1@gmail.com",
    phoneDisplay: "0373959***",
    linkedin: "https://www.linkedin.com/in/dhthiendp1/",
    github: "https://github.com/dhthiendp1",
    role: {
      vi: "Kỹ thuật Cơ Điện Tử · Tự động hóa & Hiệu chuẩn",
      en: "Mechatronics Engineering · Automation & Calibration",
    },
    heroIntro: {
      vi: "Sinh viên ngành Kỹ thuật Cơ Điện Tử tại UTC2, tập trung vào tối ưu hóa quy trình, thiết kế cơ khí chính xác, lập trình nhúng và ứng dụng AI/Robotics vào môi trường hiệu chuẩn và sản xuất.",
      en: "Mechatronics Engineering student at UTC2 focusing on process optimization, precision mechanical design, embedded systems, and applied AI/Robotics for calibration and manufacturing environments.",
    },
    currentFocus: {
      vi: "Micro Precision Calibration · Calibration Manager",
      en: "Micro Precision Calibration · Calibration Manager",
    },
    statusLabel: {
      vi: "Đang cập nhật hồ sơ từ LinkedIn",
      en: "Profile ready for LinkedIn sync",
    },
  },

  ui: {
    vi: {
      nav: {
        about: "Giới thiệu",
        solutions: "Giải pháp",
        projects: "Dự án",
        experience: "Kinh nghiệm",
        skills: "Kỹ năng",
        certifications: "Chứng chỉ",
        contact: "Liên hệ",
      },
      hero: {
        eyebrow: "SECTOR 01 · SPACE CALIBRATION LAB",
        greeting: "Xin chào, tôi là",
        ctaProjects: "Xem dự án",
        ctaCv: "Tải CV",
        cvAlert: "File CV đang được cập nhật. Bạn có thể liên hệ qua email hoặc LinkedIn để nhận bản mới nhất.",
        pauseMotion: "Tạm dừng chuyển động",
        resumeMotion: "Tiếp tục chuyển động",
        telemetryRole: "Trọng tâm hiện tại",
        planetCaption: "ORBITAL CALIBRATION RIG · V1.0",
      },
      signalLab: {
        title: "Calibrate Signal",
        subtitle: "Tương tác tùy chọn — kéo thanh tinh chỉnh để đưa tín hiệu vào vùng chuẩn.",
        sliderLabel: "Độ lệch pha tín hiệu (Offset)",
        locked: "LOCKED · TRONG VÙNG CHUẨN",
        calibrating: "ADJUSTING · ĐANG HIỆU CHUẨN",
        drifting: "DRIFT · LỆCH CHUẨN",
        reset: "Đặt lại",
        snap: "Căn chuẩn",
        hint: "Không khóa nội dung — bạn có thể cuộn xem hồ sơ bất kỳ lúc nào.",
        nominal: "Vùng chuẩn: ±0.08",
      },
      about: {
        kicker: "01 · MISSION BRIEF",
        title: "Giới thiệu & Định hướng",
        subtitle: "Kết hợp tư duy cơ khí chính xác, tự động hóa và tối ưu vận hành (Operational Excellence).",
        shortTermTitle: "Ngắn hạn (4–6 tháng)",
        shortTermBody:
          "Áp dụng kiến thức cơ khí, tự động hóa vào thực tế. Tập trung vào quy trình thiết kế sản phẩm, bóc tách khối lượng, quản lý vật tư và học hỏi quy trình công nghiệp chuẩn xác.",
        longTermTitle: "Dài hạn (1–5 năm)",
        longTermBody:
          "Phát triển chuyên sâu về thiết kế, phân tích sản phẩm cơ khí và tự động hóa. Hướng tới vai trò Kỹ sư OE (Operational Excellence) chuyên tối ưu quy trình, nâng cao hiệu suất, giảm lãng phí và tạo giá trị bền vững.",
      },
      solutions: {
        kicker: "02 · MICRO PRECISION CALIBRATION",
        title: "Calibration Manager & Giải pháp tối ưu",
        subtitle:
          "Tóm tắt theo cấu trúc Vấn đề → Giải pháp → Kết quả. Chỉ đăng tải thông tin và số liệu đã được công ty cho phép công khai.",
        privacyNote:
          "Lưu ý: Các mục dưới đây là khung nội dung sẵn sàng cập nhật từ dữ liệu thực tế và LinkedIn — không tự bịa số liệu hay chức danh.",
        labelProblem: "Vấn đề",
        labelSolution: "Giải pháp",
        labelResult: "Kết quả",
        expandLabel: "Xem chi tiết kỹ thuật",
        collapseLabel: "Thu gọn",
      },
      projects: {
        kicker: "03 · ENGINEERING ARCHIVE",
        title: "Dự án tiêu biểu",
        subtitle: "Các dự án thực tế, cuộc thi kỹ thuật và nghiên cứu khoa học.",
        labelTasks: "Đóng góp & triển khai chính",
        labelViewLarger: "Xem ảnh lớn",
        prevSlide: "Ảnh trước",
        nextSlide: "Ảnh sau",
      },
      experience: {
        kicker: "04 · FLIGHT LOG",
        title: "Kinh nghiệm & Học vấn",
        subtitle: "Lộ trình thực tế và nền tảng đào tạo kỹ thuật.",
        expHeading: "Kinh nghiệm làm việc",
        eduHeading: "Học vấn",
      },
      skills: {
        kicker: "05 · INSTRUMENTATION",
        title: "Kỹ năng chuyên môn",
        subtitle: "Giao thoa giữa Thiết kế cơ khí, Lập trình nhúng và AI/Robotics.",
      },
      certifications: {
        kicker: "06 · VERIFIED RECORDS",
        title: "Chứng chỉ & Giải thưởng",
        subtitle: "Nhấn vào ảnh để xem phóng to với chú thích.",
        awardsHeading: "Giải thưởng & Thành tích",
        certsHeading: "Chứng chỉ",
        galleryHeading: "Gallery ảnh làm việc & chứng chỉ thực tế",
        galleryNote:
          "Sẵn sàng bổ sung ảnh thực tế sau. Chỉ công khai hình ảnh được công ty cho phép.",
        zoomHint: "Xem lớn",
        pendingImage: "Sẵn sàng bổ sung ảnh",
      },
      contact: {
        kicker: "07 · COMMS LINK",
        title: "Liên hệ",
        subtitle: "Kết nối trao đổi về cơ hội hợp tác, kỹ thuật cơ điện tử, tự động hóa hoặc tối ưu quy trình.",
        emailLabel: "Email",
        phoneLabel: "Điện thoại",
        locationLabel: "Địa điểm",
        linkedinLabel: "LinkedIn",
        githubLabel: "GitHub",
        copyright: "© 2026 Đỗ Hữu Thiên · Space Calibration Lab",
      },
      lightbox: {
        close: "Đóng",
        prev: "Ảnh trước",
        next: "Ảnh sau",
      },
    },
    en: {
      nav: {
        about: "About",
        solutions: "Solutions",
        projects: "Projects",
        experience: "Experience",
        skills: "Skills",
        certifications: "Certifications",
        contact: "Contact",
      },
      hero: {
        eyebrow: "SECTOR 01 · SPACE CALIBRATION LAB",
        greeting: "Hello, I'm",
        ctaProjects: "View Projects",
        ctaCv: "Download CV",
        cvAlert: "The CV file is being updated. Please reach out via email or LinkedIn for the latest version.",
        pauseMotion: "Pause motion",
        resumeMotion: "Resume motion",
        telemetryRole: "Current focus",
        planetCaption: "ORBITAL CALIBRATION RIG · V1.0",
      },
      signalLab: {
        title: "Calibrate Signal",
        subtitle: "Optional micro-interaction — tune the offset to bring the waveform into tolerance.",
        sliderLabel: "Signal phase offset",
        locked: "LOCKED · NOMINAL RANGE",
        calibrating: "ADJUSTING · TUNING",
        drifting: "DRIFT · OUT OF RANGE",
        reset: "Reset",
        snap: "Auto-Align",
        hint: "Nothing is locked — scroll freely through the portfolio anytime.",
        nominal: "Tolerance: ±0.08",
      },
      about: {
        kicker: "01 · MISSION BRIEF",
        title: "Overview & Career Direction",
        subtitle: "Combining precision mechanical thinking, automation, and Operational Excellence.",
        shortTermTitle: "Short-Term (4–6 months)",
        shortTermBody:
          "Apply mechanical and automation knowledge in real production environments, focusing on product design workflows, bill-of-materials management, and industrial standards.",
        longTermTitle: "Long-Term (1–5 years)",
        longTermBody:
          "Grow deeply in mechanical product design, analysis, and automation toward an Operational Excellence (OE) Engineer role focused on process optimization, efficiency, and waste reduction.",
      },
      solutions: {
        kicker: "02 · MICRO PRECISION CALIBRATION",
        title: "Calibration Manager & Optimization Solutions",
        subtitle:
          "Structured as Problem → Solution → Result. Only details and metrics approved for public sharing are published here.",
        privacyNote:
          "Note: Entries below are structured templates ready for your verified details and LinkedIn info — no titles or metrics are fabricated.",
        labelProblem: "Problem",
        labelSolution: "Solution",
        labelResult: "Result",
        expandLabel: "View technical details",
        collapseLabel: "Hide details",
      },
      projects: {
        kicker: "03 · ENGINEERING ARCHIVE",
        title: "Featured Projects",
        subtitle: "Real-world engineering builds, competitions, and scientific research.",
        labelTasks: "Key contributions",
        labelViewLarger: "View full image",
        prevSlide: "Previous image",
        nextSlide: "Next image",
      },
      experience: {
        kicker: "04 · FLIGHT LOG",
        title: "Experience & Education",
        subtitle: "Practical background and academic foundation in engineering.",
        expHeading: "Work Experience",
        eduHeading: "Education",
      },
      skills: {
        kicker: "05 · INSTRUMENTATION",
        title: "Technical Skills",
        subtitle: "At the intersection of Mechanical Design, Embedded Programming, and AI/Robotics.",
      },
      certifications: {
        kicker: "06 · VERIFIED RECORDS",
        title: "Certifications & Awards",
        subtitle: "Select any visual card to open the full-resolution lightbox with captions.",
        awardsHeading: "Awards & Achievements",
        certsHeading: "Certifications",
        galleryHeading: "Workspace & Real Certification Gallery",
        galleryNote:
          "Prepared for your real photos later. Only publish images approved by the company.",
        zoomHint: "Expand",
        pendingImage: "Photo slot ready",
      },
      contact: {
        kicker: "07 · COMMS LINK",
        title: "Contact",
        subtitle: "Let's connect regarding mechatronics, automation, calibration workflows, or process optimization.",
        emailLabel: "Email",
        phoneLabel: "Phone",
        locationLabel: "Location",
        linkedinLabel: "LinkedIn",
        githubLabel: "GitHub",
        copyright: "© 2026 Do Huu Thien · Space Calibration Lab",
      },
      lightbox: {
        close: "Close",
        prev: "Previous",
        next: "Next",
      },
    },
  },

  /**
   * Giải pháp tối ưu tại Micro Precision Calibration / Calibration Manager
   * Cấu trúc: Vấn đề -> Giải pháp -> Kết quả + chi tiết mở rộng.
   * Không tự bịa số liệu hay chức danh: bạn chỉnh sửa trực tiếp khi sẵn sàng công khai.
   */
  solutions: [
    {
      id: "sol-calibration-manager",
      code: "LAB-01",
      tag: {
        vi: "Micro Precision Calibration · Trọng tâm",
        en: "Micro Precision Calibration · Core Focus",
      },
      title: {
        vi: "Calibration Manager — Quản lý & Chuẩn hóa quy trình hiệu chuẩn",
        en: "Calibration Manager — Workflow Standardization & Tracking",
      },
      problem: {
        vi: "[Cập nhật vấn đề thực tế đã được công ty cho phép chia sẻ, ví dụ: các bước theo dõi trạng thái thiết bị, hồ sơ hiệu chuẩn hoặc phân phối tác vụ cần chuẩn hóa.]",
        en: "[Update with company-approved problem statement, e.g., equipment status tracking, calibration record workflows, or task coordination bottlenecks.]",
      },
      solution: {
        vi: "[Mô tả giải pháp bạn đã triển khai trên Calibration Manager: cấu trúc dữ liệu, tự động hóa bước lặp lại hoặc chuẩn hóa biểu mẫu kiểm soát.]",
        en: "[Describe the solution implemented within Calibration Manager: data structuring, workflow automation, or standardized inspection checklists.]",
      },
      result: {
        vi: "[Bổ sung kết quả thực tế (định tính hoặc số liệu được phép công khai). Không tự điền số liệu chưa kiểm chứng.]",
        en: "[Add verified qualitative outcomes or company-approved metrics. Do not publish unverified numbers.]",
      },
      details: {
        vi: [
          "Phạm vi áp dụng: điền phòng ban / quy trình cụ thể được phép công khai.",
          "Công cụ sử dụng: điền công nghệ, phần mềm hoặc framework thực tế.",
          "Ghi chú bảo mật: ẩn mã khách hàng, thông số nội bộ và dữ liệu nhạy cảm trước khi xuất bản ảnh.",
        ],
        en: [
          "Scope: add specific lab/workflow areas approved for public disclosure.",
          "Stack & tools: list actual software, hardware, or frameworks used.",
          "Confidentiality note: redact customer IDs and proprietary tolerances before publishing photos.",
        ],
      },
      stack: ["Calibration Workflow", "Process Optimization", "Data Structuring"],
    },
    {
      id: "sol-workflow-automation",
      code: "LAB-02",
      tag: {
        vi: "Micro Precision Calibration · Tối ưu vận hành",
        en: "Micro Precision Calibration · Process Optimization",
      },
      title: {
        vi: "Tối ưu thao tác lặp lại & kiểm soát sai sót",
        en: "Reducing Repetitive Work & Error Prevention",
      },
      problem: {
        vi: "[Điền nút thắt trong thao tác thủ công, đối chiếu dữ liệu hoặc lập báo cáo hiệu chuẩn.]",
        en: "[Insert the actual bottleneck in manual checks, data reconciliation, or calibration reporting.]",
      },
      solution: {
        vi: "[Mô tả cách thiết kế công cụ hỗ trợ, checklist kiểm tra hoặc luồng xử lý giảm thao tác thừa.]",
        en: "[Describe the helper tooling, validation checklist, or streamlined process designed to reduce manual steps.]",
      },
      result: {
        vi: "[Cập nhật tác động thực tế sau khi áp dụng (chỉ dùng kết quả đã đo lường/xác nhận).]",
        en: "[Update with verified impact after rollout using confirmed observations or approved metrics.]",
      },
      details: {
        vi: [
          "Tư duy Operational Excellence: loại bỏ bước thừa và làm rõ tiêu chuẩn hoàn thành.",
          "Bổ sung sơ đồ khối hoặc ảnh chụp giao diện đã làm mờ thông tin nhạy cảm vào mục Gallery bên dưới.",
        ],
        en: [
          "Operational Excellence mindset: eliminate redundant steps and clarify acceptance criteria.",
          "Add redacted screenshots or workflow diagrams to the Gallery section below once approved.",
        ],
      },
      stack: ["Operational Excellence", "QA/QC", "Automation"],
    },
    {
      id: "sol-visibility-reporting",
      code: "LAB-03",
      tag: {
        vi: "Micro Precision Calibration · Tài liệu & Chất lượng",
        en: "Micro Precision Calibration · Documentation & Quality",
      },
      title: {
        vi: "Chuẩn hóa dữ liệu & khả năng truy xuất hồ sơ",
        en: "Structured Documentation & Traceability",
      },
      problem: {
        vi: "[Cập nhật khó khăn khi tra cứu lịch sử thiết bị, tài liệu hướng dẫn hoặc trạng thái công việc.]",
        en: "[Update with challenges around retrieving device history, SOP guidance, or task status.]",
      },
      solution: {
        vi: "[Mô tả cách tổ chức thông tin rõ ràng, dễ tra cứu và đồng bộ giữa các thành viên kỹ thuật.]",
        en: "[Describe how information was organized for fast lookup and consistent handoffs across the team.]",
      },
      result: {
        vi: "[Điền kết quả thực tế được phép công khai hoặc bỏ qua/ẩn thẻ này nếu chưa cần hiển thị.]",
        en: "[Insert approved outcome or hide/remove this entry in data/portfolio-data.js if not needed yet.]",
      },
      details: {
        vi: [
          "Thiết kế hướng tới sự thuận tiện của người vận hành và người kiểm duyệt.",
          "Có thể thêm/xóa thẻ giải pháp bất cứ lúc nào trong file data/portfolio-data.js.",
        ],
        en: [
          "Designed for clarity and speed for both technicians and reviewers.",
          "Easily add or remove solution cards anytime inside data/portfolio-data.js.",
        ],
      },
      stack: ["Documentation", "Traceability", "Continuous Improvement"],
    },
  ],

  /**
   * Dự án hiện có (giữ nguyên toàn bộ nội dung gốc và dùng ảnh có sẵn trong assets/)
   */
  projects: [
    {
      id: "mta-challenge",
      code: "PRJ-01",
      featured: true,
      badge: {
        vi: "Á Quân · 07/2024",
        en: "Runner-Up · 07/2024",
      },
      title: {
        vi: "MTA Challenge | Smart Factory Solution",
        en: "MTA Challenge | Smart Factory Solution",
      },
      subtitle: {
        vi: "Cuộc thi MTA Challenge — Informa Markets",
        en: "MTA Challenge Competition — Informa Markets",
      },
      description: {
        vi: "Giải pháp nhà máy thông minh ứng dụng AI và Cobot để phân loại, kiểm tra lỗi sản phẩm cơ khí tự động trên dây chuyền.",
        en: "Smart factory solution integrating AI and collaborative robotics to automate mechanical part sorting and defect inspection on the production line.",
      },
      tasks: {
        vi: [
          "Lập trình điều khiển Techman AI Cobot, tích hợp xử lý ảnh trên TM Flow.",
          "Thiết lập logic an toàn giữa người và máy.",
          "Kiểm soát chất lượng sản phẩm bằng Master Vision.",
          "Ứng dụng SmartLabel/SmartBin Cloud trong quản lý kho bãi thông minh.",
        ],
        en: [
          "Programmed Techman AI Cobot control and integrated vision workflows on TM Flow.",
          "Configured human-robot collaboration safety logic.",
          "Performed product quality inspection using Master Vision.",
          "Applied SmartLabel/SmartBin Cloud concepts for smart warehouse logistics.",
        ],
      },
      tags: ["AI Cobot", "Computer Vision", "TM Flow", "Smart-Factory-Logistics", "LLM Last-Mile Management"],
      images: [
        {
          src: "assets/project1_1.jpg",
          caption: {
            vi: "MTA Challenge — Hệ thống Smart Factory tích hợp AI Cobot (Ảnh 1)",
            en: "MTA Challenge — Smart Factory AI Cobot setup (Photo 1)",
          },
        },
        {
          src: "assets/project1_2.jpg",
          caption: {
            vi: "MTA Challenge — Triển khai thực tế và kiểm tra giải pháp (Ảnh 2)",
            en: "MTA Challenge — Live demonstration and inspection (Photo 2)",
          },
        },
      ],
    },
    {
      id: "robot-4dof",
      code: "PRJ-02",
      featured: false,
      badge: {
        vi: "Giải Khuyến Khích",
        en: "Consolation Prize",
      },
      title: {
        vi: "Nghiên cứu khoa học: Cánh tay robot 4 bậc tự do",
        en: "Scientific Research: 4-DOF Robotic Arm",
      },
      subtitle: {
        vi: "Mô hình cánh tay robot cho môi trường hàn kim loại",
        en: "Robotic arm model designed for metal welding environments",
      },
      description: {
        vi: "Thiết kế và chế tạo mô hình cánh tay robot hoạt động trong môi trường metal welding, tối ưu hóa chi phí nhưng vẫn đảm bảo độ chính xác động học.",
        en: "Designed and fabricated a 4-DOF robotic arm prototype for metal welding environments, balancing cost efficiency with kinematic accuracy.",
      },
      tasks: {
        vi: [
          "Thiết kế 3D toàn bộ hệ thống trên Inventor.",
          "Tính toán động học và lựa chọn động cơ tối ưu.",
          "Mô phỏng chuyển động thực tế bằng Matlab/Simulink.",
        ],
        en: [
          "Completed full 3D mechanical assembly design in Autodesk Inventor.",
          "Calculated kinematics and selected suitable actuators.",
          "Simulated motion trajectories in MATLAB/Simulink.",
        ],
      },
      tags: ["Inventor", "MATLAB/Simulink", "Robot Kinematics"],
      images: [
        {
          src: "assets/project2_1.jpg",
          caption: {
            vi: "Cánh tay robot 4 bậc tự do — Thiết kế & mô hình (Ảnh 1)",
            en: "4-DOF Robotic Arm — Design & prototype (Photo 1)",
          },
        },
        {
          src: "assets/project2_2.jpg",
          caption: {
            vi: "Cánh tay robot 4 bậc tự do — Chi tiết cơ cấu (Ảnh 2)",
            en: "4-DOF Robotic Arm — Mechanism detail (Photo 2)",
          },
        },
      ],
    },
    {
      id: "mep-3d-models",
      code: "PRJ-03",
      featured: false,
      badge: {
        vi: "CAD / BIM · Archive",
        en: "CAD / BIM · Archive",
      },
      title: {
        vi: "Mô hình kỹ thuật 3D & Bản vẽ chi tiết hệ thống MEP/HVAC",
        en: "3D Technical Modeling & MEP/HVAC Detail Drawings",
      },
      subtitle: {
        vi: "Tư liệu thiết kế kỹ thuật có sẵn trong kho dự án",
        en: "Existing engineering CAD/BIM assets from the repository",
      },
      description: {
        vi: "Tập hợp các hình ảnh mô hình 3D không gian và bản vẽ bố trí kỹ thuật hệ thống đường ống/điều hòa được lưu trữ sẵn trong repository (có thể cập nhật lại tên dự án và vai trò cụ thể).",
        en: "Collection of 3D spatial coordination models and technical layout drawings stored in the repository (ready for specific project titles and role descriptions).",
      },
      tasks: {
        vi: [
          "Hiển thị trực quan các hình ảnh thiết kế 3D có sẵn trong thư mục assets/.",
          "Hỗ trợ xem phóng to chi tiết bản vẽ trong lightbox.",
        ],
        en: [
          "Showcases real CAD/BIM design assets stored in assets/.",
          "Supports full-resolution lightbox inspection for drawing details.",
        ],
      },
      tags: ["3D Modeling", "CAD", "Technical Drawing"],
      images: [
        {
          src: "assets/project3_1.png",
          caption: {
            vi: "Mô hình 3D hệ thống đường ống kỹ thuật — Chú thích sẵn sàng cập nhật",
            en: "3D mechanical ducting & piping model — caption ready for update",
          },
        },
        {
          src: "assets/project4_1.png",
          caption: {
            vi: "Phối cảnh 3D đa tầng hệ thống MEP/HVAC — Chú thích sẵn sàng cập nhật",
            en: "Multi-level 3D MEP/HVAC isometric view — caption ready for update",
          },
        },
        {
          src: "assets/project4_2.png",
          caption: {
            vi: "Bản vẽ chi tiết bố trí ống gas, nước ngưng & gió tươi tầng 3",
            en: "Level 3 detailed piping, condensate & fresh air layout sheet",
          },
        },
      ],
    },
  ],

  /**
   * Kinh nghiệm làm việc
   * Chức danh & mốc thời gian để dạng khung trung thực vì chưa truy cập được LinkedIn công khai.
   */
  experience: [
    {
      period: {
        vi: "Cập nhật từ LinkedIn",
        en: "Sync from LinkedIn",
      },
      role: {
        vi: "Micro Precision Calibration",
        en: "Micro Precision Calibration",
      },
      org: {
        vi: "Chức danh chính xác sẽ được cập nhật trực tiếp từ LinkedIn",
        en: "Exact title & tenure ready to be updated from LinkedIn",
      },
      description: {
        vi: "Tham gia công việc liên quan đến Calibration Manager và các giải pháp tối ưu quy trình hiệu chuẩn. Chỉ công khai nội dung và số liệu được công ty cho phép.",
        en: "Working with Calibration Manager and calibration process optimization initiatives. Only company-approved details and outcomes are displayed publicly.",
      },
      highlights: {
        vi: ["Calibration Manager", "Process Optimization", "Quality & Documentation"],
        en: ["Calibration Manager", "Process Optimization", "Quality & Documentation"],
      },
    },
  ],

  education: [
    {
      period: "2021 – 2026",
      degree: {
        vi: "Kỹ sư Kỹ thuật Cơ Điện Tử",
        en: "B.Eng. in Mechatronics Engineering",
      },
      org: {
        vi: "Trường ĐH Giao Thông Vận Tải — Phân hiệu TP.HCM (UTC2)",
        en: "University of Transport and Communications — HCMC Campus (UTC2)",
      },
      meta: "GPA: 3.2 / 4.0",
      description: {
        vi: "Tập trung nghiên cứu về Tự động hóa, Thiết kế máy và Lập trình nhúng.",
        en: "Focused on Automation, Mechanical Design, and Embedded Systems.",
      },
    },
  ],

  skills: [
    {
      id: "cad-cam",
      icon: "fa-drafting-compass",
      title: {
        vi: "Thiết kế & Gia công",
        en: "Design & Manufacturing",
      },
      meters: [
        { name: "Inventor / SolidWorks", level: "Good", percent: 80 },
        { name: "AutoCAD", level: "Good", percent: 80 },
        { name: "Mastercam / InventorCAM", level: "Good", percent: 80 },
      ],
      summary: {
        vi: "Thiết kế 3D các sản phẩm Sheet Metal. Lập trình NC, đồ gá trên Mastercam. Quản lý BOM vật tư.",
        en: "3D Sheet Metal product design, NC programming and fixtures in Mastercam, and BOM material management.",
      },
    },
    {
      id: "programming",
      icon: "fa-code",
      title: {
        vi: "Lập trình & Điều khiển",
        en: "Programming & Control",
      },
      chips: ["Python", "C/C++", "STM32", "PLC Siemens", "OpenCV", "YOLO", "PyTorch"],
      summary: {
        vi: "Kinh nghiệm làm việc với vi điều khiển STM32-H750VBT6, TMSF28335 và lập trình PLC S7-1200/1500 (TIA Portal).",
        en: "Hands-on experience with STM32-H750VBT6, TMSF28335 microcontrollers, and Siemens PLC S7-1200/1500 (TIA Portal).",
      },
    },
    {
      id: "ai-robotics",
      icon: "fa-microchip",
      title: {
        vi: "AI, Robotics & Ngôn ngữ",
        en: "AI, Robotics & Languages",
      },
      bullets: {
        vi: [
          "Ứng dụng AI tối ưu hóa quy trình sản xuất & vật liệu.",
          "TM Flow (Cobot TEMAS) tích hợp xử lý ảnh.",
          "RobotStudio ABB (Lập trình quỹ đạo).",
          "Tiếng Anh B2 (Đọc hiểu tài liệu kỹ thuật).",
          "Lập trình và đào tạo mô hình Machine Learning / Deep Learning.",
        ],
        en: [
          "Applied AI for production and material optimization.",
          "TM Flow (TEMAS Cobot) with integrated machine vision.",
          "ABB RobotStudio (trajectory programming).",
          "English B2 (technical documentation reading).",
          "Training and building Machine Learning / Deep Learning workflows.",
        ],
      },
    },
  ],

  awards: [
    {
      src: "assets/award1.jpg",
      badge: { vi: "Huy chương Bạc", en: "Silver Medal" },
      date: "04/2025",
      title: {
        vi: "Giải Nhì Olympic Cơ Học Toàn Quốc",
        en: "Second Prize — National Mechanics Olympiad",
      },
      detail: {
        vi: "Môn: Ứng dụng tin học trong chi tiết máy",
        en: "Category: Informatics Applied in Machine Elements",
      },
    },
    {
      src: "assets/award2.jpg",
      badge: { vi: "Giải Nhì", en: "2nd Prize" },
      date: "07/2024",
      title: {
        vi: "Giải Nhì cuộc thi MTA Challenge",
        en: "Second Prize — MTA Challenge",
      },
      detail: {
        vi: "Informa Markets — Smart Factory Solution",
        en: "Informa Markets — Smart Factory Solution",
      },
    },
    {
      src: "assets/award3.jpg",
      badge: { vi: "Giải Nhì", en: "2nd Prize" },
      date: "04/2024",
      title: {
        vi: 'Giải Nhì "Ứng Dụng Tin Học Trong Chi Tiết Máy"',
        en: 'Second Prize — "Informatics in Machine Elements"',
      },
      detail: {
        vi: "Cuộc thi chuyên môn cơ khí",
        en: "Mechanical engineering competition",
      },
    },
    {
      src: "assets/award4.jpg",
      badge: { vi: "Giải Nhất", en: "1st Prize" },
      date: "10/2023",
      title: {
        vi: "Giải Nhất Thiết kế 3D Truyền Động Cơ Khí",
        en: "First Prize — 3D Mechanical Transmission Design",
      },
      detail: {
        vi: "Thiết kế truyền động cơ khí 3D",
        en: "3D mechanical transmission design",
      },
    },
  ],

  certifications: [
    {
      icon: "fab fa-google",
      title: "Gemini Certified Student",
      issuer: "Google",
      date: "12/2025",
      image: "", // Bổ sung đường dẫn ảnh chứng chỉ thực tế khi sẵn sàng
      caption: {
        vi: "Gemini Certified Student — Google (12/2025)",
        en: "Gemini Certified Student — Google (12/2025)",
      },
    },
    {
      icon: "fab fa-google",
      title: "Gemini Certified Educator",
      issuer: "Google",
      date: "12/2025",
      image: "",
      caption: {
        vi: "Gemini Certified Educator — Google (12/2025)",
        en: "Gemini Certified Educator — Google (12/2025)",
      },
    },
    {
      icon: "fas fa-file-powerpoint",
      title: "Ultimate PowerPoint",
      issuer: "Gitiho",
      date: "03/2023",
      image: "",
      caption: {
        vi: "Ultimate PowerPoint — Gitiho (03/2023)",
        en: "Ultimate PowerPoint — Gitiho (03/2023)",
      },
    },
    {
      icon: "fas fa-layer-group",
      title: "AutoCad Designing",
      issuer: "UTC2",
      date: "04/2022",
      image: "",
      caption: {
        vi: "AutoCad Designing — UTC2 (04/2022)",
        en: "AutoCad Designing — UTC2 (04/2022)",
      },
    },
  ],

  /**
   * Gallery ảnh làm việc & chứng chỉ thực tế (người dùng sẽ bổ sung sau)
   * Chỉ điền ảnh đã được công ty cho phép công khai.
   */
  labGallery: [
    {
      src: "",
      slot: "SLOT 01",
      title: {
        vi: "Không gian làm việc / Hiệu chuẩn thực tế",
        en: "Workspace / Calibration Lab Photo",
      },
      caption: {
        vi: "Đặt ảnh thực tế được công ty cho phép công khai (ví dụ: assets/lab_01.jpg).",
        en: "Add an approved real photo here (e.g., assets/lab_01.jpg).",
      },
    },
    {
      src: "",
      slot: "SLOT 02",
      title: {
        vi: "Giao diện / Quy trình Calibration Manager",
        en: "Calibration Manager Workflow Capture",
      },
      caption: {
        vi: "Ảnh đã làm mờ thông tin nhạy cảm / dữ liệu khách hàng trước khi đăng.",
        en: "Redact any sensitive customer or internal data before publishing.",
      },
    },
    {
      src: "",
      slot: "SLOT 03",
      title: {
        vi: "Chứng chỉ & Hoạt động chuyên môn",
        en: "Certificates & Technical Activities",
      },
      caption: {
        vi: "Sẵn sàng gắn ảnh chứng chỉ độ phân giải cao để xem phóng to trong lightbox.",
        en: "Ready for high-resolution certificate photos with lightbox zoom.",
      },
    },
  ],
};
