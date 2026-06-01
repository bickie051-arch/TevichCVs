/**
 * Tevich Siriwarocha — Personal Profile Website
 * =============================================
 * All Thai / English copy lives in CONTENT below.
 * Edit strings there to update the site without touching HTML.
 */

/* ==========================================================================
   SVG ICONS — line icons matched to each section/topic
   ========================================================================== */
function svgIcon(paths, extraClass = "") {
  const cls = extraClass ? `icon ${extraClass}` : "icon";
  return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

/** Larger, clearer icons for the Contact section */
function contactIcon(name) {
  const paths = {
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-9.97 6.45a2 2 0 0 1-2.06 0L2 7"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    "map-pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  };
  return `<svg class="icon icon--contact" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.mail}</svg>`;
}

const ICONS = {
  strategy: svgIcon('<path d="M3 3v18h18"/><path d="M7 16l4-8 4 5 5-7"/>'),
  users: svgIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  "bar-chart": svgIcon('<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/>'),
  "user-plus": svgIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>'),
  "book-open": svgIcon('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'),
  shield: svgIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
  mail: svgIcon('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
  phone: svgIcon('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'),
  "map-pin": svgIcon('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
  briefcase: svgIcon('<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),
  refresh: svgIcon('<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>'),
  presentation: svgIcon('<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>'),
  buildings: svgIcon('<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>'),
  handshake: svgIcon('<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 7"/><path d="m21 7-3 3"/><path d="M3 21l3-3"/><path d="m6 18 3-3"/>'),
  truck: svgIcon('<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>'),
  cpu: svgIcon('<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>'),
  building: svgIcon('<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/>'),
  home: svgIcon('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'),
  folder: svgIcon('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'),
  "trending-up": svgIcon('<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>'),
  clock: svgIcon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
  "shield-check": svgIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
  sparkles: svgIcon('<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>'),
  "user-check": svgIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>'),
  wallet: svgIcon('<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15"/>'),
  award: svgIcon('<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>'),
  scale: svgIcon('<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>'),
  laptop: svgIcon('<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9"/><path d="M2 17h20"/><path d="M6 21h12"/>'),
  languages: svgIcon('<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>'),
  "graduation-cap": svgIcon('<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
  "check-circle": svgIcon('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'),
};

function icon(name) {
  return ICONS[name] || ICONS["check-circle"];
}

/* ==========================================================================
   BILINGUAL CONTENT — edit EN and TH sections here
   ========================================================================== */
const CONTENT = {
  en: {
    a11y: {
      skip: "Skip to main content",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
    },
    brand: { name: "Tevich Siriwarocha" },
    nav: {
      about: "About",
      expertise: "Expertise",
      experience: "Experience",
      achievements: "Achievements",
      skills: "Skills",
      education: "Education",
      consulting: "Consulting",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Bangkok, Thailand",
      name: "Tevich Siriwarocha",
      title: "Senior HR Manager · Talent & OD · Learning & Development",
      tagline:
        "I partner with executives to align people strategy with business growth—through HR transformation, talent systems, and leadership development.",
      ctaContact: "Get in Touch",
      ctaCv: "Download CV",
      metaExpLabel: "Experience",
      metaExp: "15+ years",
      metaFocusLabel: "Focus",
      metaFocus: "HRBP · OD · L&D",
      metaStatusLabel: "Current",
      metaStatus: "HR Consultant",
      scroll: "Scroll",
      photoAlt: "Tevich Siriwarocha professional profile overview",
    },
    about: {
      label: "About Me",
      title: "Strategic HR & Organization Development Leader",
      p1: "I am a senior HR and Organization Development professional with more than 15 years of experience across logistics, technology, real estate, and consulting. I specialize in translating business goals into people strategies—designing competency frameworks, performance systems, and learning journeys that scale with the organization.",
      p2: "From supporting C-suite leaders as an HR Business Partner to leading full HR transformations in high-growth environments, I bring a balanced mix of strategic thinking, operational excellence, and facilitation skills. Today, I work as an independent HR consultant and corporate trainer, helping SMEs and growing companies build sustainable people capabilities.",
      highlightsTitle: "At a Glance",
      highlights: [
        { icon: "strategy", text: "HR Strategy, HRBP, Talent & Succession Planning" },
        { icon: "bar-chart", text: "Performance Management (KPI / OKR) & HR Analytics" },
        { icon: "book-open", text: "L&D, Coaching, and Leadership Development" },
        { icon: "refresh", text: "Change Management & Organizational Development" },
        { icon: "shield", text: "Thai Labor Law, ISO9001 & PDPA compliance" },
        { icon: "cpu", text: "AI-enabled HR and learning solutions" },
      ],
    },
    expertise: {
      label: "Core Expertise",
      title: "Where I Create Impact",
      desc: "End-to-end HR and OD capabilities that connect strategy, systems, and culture.",
      items: [
        {
          icon: "strategy",
          title: "HR Strategy & HRBP",
          text: "Workforce planning, org design, and executive partnership aligned to business priorities.",
        },
        {
          icon: "users",
          title: "Talent & OD",
          text: "Competency frameworks, career paths, succession planning, and organizational diagnostics.",
        },
        {
          icon: "bar-chart",
          title: "Performance Management",
          text: "KPI and OKR frameworks, C&B alignment, and analytics-driven people decisions.",
        },
        {
          icon: "user-plus",
          title: "Recruitment & Workforce Planning",
          text: "Scalable hiring models, AI-assisted recruitment, and onboarding excellence.",
        },
        {
          icon: "book-open",
          title: "Learning & Development",
          text: "Program design, LMS rollout, facilitation, and leadership pipelines.",
        },
        {
          icon: "shield",
          title: "Employee Relations & Compliance",
          text: "Policies, labor law, ISO9001, PDPA, and culture & engagement initiatives.",
        },
      ],
    },
    experience: {
      label: "Professional Experience",
      title: "Career Journey",
      desc: "A progression from training and project leadership into strategic HR and consulting roles.",
      roles: [
        {
          icon: "handshake",
          period: "Jan 2026 – Present",
          role: "HR Consultant & Corporate Trainer",
          company: "Independent Consultant",
          summary:
            "End-to-end HR consulting, OD solutions, and leadership development for SMEs and growing organizations.",
          bullets: [
            "Advise executives on HR strategy, workforce planning, and people systems.",
            "Facilitate change, competency design, and manager coaching.",
            "Deliver programs in Change Management, Design Thinking, Generative AI, EI, and team building.",
            "Integrate AI and digital tools into HR and learning processes.",
          ],
        },
        {
          icon: "truck",
          period: "Jun 2025 – Jan 2026",
          role: "Senior HR Manager (People & Organization Development)",
          company: "WICE Logistics PCL.",
          summary:
            "Led P&OD for a multi-entity logistics group through HR transformation and governance.",
          bullets: [
            "Launched People & Organization Strategy 2025–2026 and DRIVE Competency Framework.",
            "Revamped performance management with KPI and OKR; built HR analytics dashboards.",
            "Achieved zero major findings in HR-related ISO9001 audits.",
          ],
        },
        {
          icon: "cpu",
          period: "Feb 2023 – May 2025",
          role: "Senior Human Resources Manager",
          company: "Promes Co., Ltd. (AI & Big Data)",
          summary:
            "Owned full HR function for a rapidly scaling tech startup, partnering with C-level leadership.",
          bullets: [
            "Supported 40% headcount growth with workforce and succession planning.",
            "Reduced time-to-hire by 35% through AI-driven recruitment and scalable HR ops.",
            "Tripled training participation via AI-integrated L&D programs.",
          ],
        },
        {
          icon: "building",
          period: "Feb 2022 – Jan 2023",
          role: "Human Resources Manager",
          company: "All Inspire Development PCL.",
          summary: "Led HR operations and transformation as a strategic partner to management.",
          bullets: [
            "Cut hiring turnaround by 25% through revamped recruitment and onboarding.",
            "Digitized payroll and benefits; reduced external hiring costs by 18% via internal L&D.",
            "Updated HR policies and supported hybrid work and succession planning.",
          ],
        },
        {
          icon: "home",
          period: "Oct 2014 – Jan 2022",
          role: "Sales Development · Training · EVP Office",
          company: "Pruksa Real Estate Co., Ltd.",
          summary: "Seven years progressing through sales training, L&D, and executive support in Human Capital.",
          bullets: [
            "Sales Development Supervisor & ASKRUP Project Lead (2018–2022): national sales training and coaching.",
            "Senior Training & Development Officer (2016–2018): onboarding, materials, and workshops.",
            "Senior Secretary to EVP Human Capital (2014–2016): strategic planning and board governance support.",
          ],
        },
        {
          icon: "folder",
          period: "2009 – 2014",
          role: "Project & Account Leadership",
          company: "Amonchet · Fuji Xerox Thailand · Service Professional",
          summary: "Foundation in government training projects, enterprise accounts, and HR consulting coordination.",
          bullets: [
            "Managed government training projects and budgets (Amonchet).",
            "Served government sector accounts with workflow solutions (Fuji Xerox).",
            "Coordinated corporate training and HR consulting projects (Service Professional).",
          ],
        },
      ],
    },
    achievements: {
      label: "Key Achievements",
      title: "Measurable Outcomes",
      stats: [
        { icon: "trending-up", value: "40%", label: "Headcount growth supported at Promes" },
        { icon: "clock", value: "35%", label: "Reduction in time-to-hire" },
        { icon: "book-open", value: "3×", label: "Increase in training participation" },
        { icon: "shield-check", value: "0", label: "Major ISO9001 audit findings (HR)" },
        { icon: "user-check", value: "25%", label: "Faster hiring turnaround" },
        { icon: "wallet", value: "18%", label: "Lower external hiring costs via L&D" },
        { icon: "award", value: "15+", label: "Years of HR & OD experience" },
        { icon: "scale", value: "100%", label: "Commitment to ethical, compliant HR" },
      ],
    },
    skills: {
      label: "Skills",
      title: "Capabilities & Tools",
      groups: [
        {
          icon: "users",
          title: "HR & Leadership",
          tags: [
            "HR Strategy",
            "Talent Management",
            "Succession Planning",
            "OKR / KPI",
            "Employee Relations",
            "Change Management",
            "Coaching & Facilitation",
            "Culture & Engagement",
          ],
        },
        {
          icon: "laptop",
          title: "Digital & Technical",
          tags: [
            "HRIS & HR Analytics",
            "Advanced Excel / PowerPoint",
            "E-Learning & LMS",
            "AI for HR Automation",
            "Digital Workflows",
            "ISO9001 Standards",
          ],
        },
        {
          icon: "languages",
          title: "Languages",
          tags: ["Thai — Native", "English — Intermediate"],
        },
      ],
    },
    education: {
      label: "Education",
      title: "Academic Background",
      items: [
        {
          icon: "graduation-cap",
          degree: "Bachelor of Science, Management Technology",
          school: "King Mongkut's Institute of Technology Ladkrabang",
          period: "2005 – 2008",
          placeholder: false,
        },
      ],
    },
    consulting: {
      label: "Consulting & Training",
      title: "Advisory & Facilitation",
      desc: "Custom engagements for leadership teams, HR functions, and growing businesses.",
      blocks: [
        {
          icon: "briefcase",
          title: "HR Consulting & People Strategy",
          items: [
            "HR strategy, org structure, and workforce planning",
            "Recruitment, performance, competency, and succession systems",
            "HR policies and SOPs aligned with Thai Labor Law",
          ],
        },
        {
          icon: "refresh",
          title: "OD & Change Management",
          items: [
            "Organizational diagnosis and transformation roadmaps",
            "Competency framework design and implementation",
            "Leadership coaching for people managers",
          ],
        },
        {
          icon: "presentation",
          title: "Corporate Training Topics",
          items: [
            "Sales Consulting & Customer Engagement",
            "Change Management & Design Thinking",
            "Generative AI for Business",
            "Emotional Intelligence, Coaching & Feedback",
            "Team Building & Leadership Development",
          ],
        },
        {
          icon: "buildings",
          title: "Industries Served",
          items: [
            "Logistics & supply chain",
            "Technology & AI / data",
            "Real estate & property development",
            "SMEs and professional services",
          ],
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's Connect",
      desc: "Open to senior HR roles, consulting engagements, and corporate training partnerships in Thailand and the region.",
      emailBtn: "Send Email",
      cvBtn: "Download CV",
      items: [
        {
          icon: "mail",
          label: "Email",
          value: "Tevich.siri@gmail.com",
          href: "mailto:Tevich.siri@gmail.com",
        },
        {
          icon: "phone",
          label: "Phone",
          value: "+66 85 155 5899",
          href: "tel:+66851555899",
        },
        {
          icon: "map-pin",
          label: "Location",
          value: "Bangkok, Thailand",
          href: null,
        },
      ],
    },
    footer: {
      copy: "© 2026 Tevich Siriwarocha. All rights reserved.",
      backTop: "Back to top",
    },
  },

  th: {
    a11y: {
      skip: "ข้ามไปยังเนื้อหาหลัก",
      menuOpen: "เปิดเมนูนำทาง",
      menuClose: "ปิดเมนูนำทาง",
    },
    brand: { name: "เตวิช สิริวโรชา" },
    nav: {
      about: "เกี่ยวกับ",
      expertise: "ความเชี่ยวชาญ",
      experience: "ประสบการณ์",
      achievements: "ผลงาน",
      skills: "ทักษะ",
      education: "การศึกษา",
      consulting: "ที่ปรึกษา",
      contact: "ติดต่อ",
    },
    hero: {
      eyebrow: "กรุงเทพฯ ประเทศไทย",
      name: "เตวิช สิริวโรชา",
      title: "ผู้จัดการฝ่ายทรัพยากรบุคคลอาวุโส · กำลังคน & OD · พัฒนาบุคลากร",
      tagline:
        "ผมช่วยองค์กรเชื่อมกลยุทธ์ธุรกิจกับกลยุทธ์ด้านคน ผ่านการเปลี่ยนแปลง HR ระบบกำลังคน และการพัฒนาผู้นำ",
      ctaContact: "ติดต่อ",
      ctaCv: "ดาวน์โหลดเรซูเม่",
      metaExpLabel: "ประสบการณ์",
      metaExp: "15+ ปี",
      metaFocusLabel: "จุดเน้น",
      metaFocus: "HRBP · OD · L&D",
      metaStatusLabel: "ปัจจุบัน",
      metaStatus: "ที่ปรึกษา HR",
      scroll: "เลื่อนลง",
      photoAlt: "ภาพโปรไฟล์มืออาชีพของเตวิช สิริวโรชา",
    },
    about: {
      label: "เกี่ยวกับผม",
      title: "ผู้นำด้าน HR และพัฒนาองค์กรเชิงกลยุทธ์",
      p1: "ผมเป็นผู้เชี่ยวชาญด้านทรัพยากรบุคคลและพัฒนาองค์กรมากกว่า 15 ปี ในอุตสาหกรรมโลจิสติกส์ เทคโนโลยี อสังหาริมทรัพย์ และที่ปรึกษา โดยเน้นการแปลเป้าหมายธุรกิจเป็นกลยุทธ์ด้านคน ออกแบบกรอบสมรรถนะ ระบบประเมินผล และการเรียนรู้ที่เติบโตไปพร้อมองค์กร",
      p2: "ตั้งแต่การเป็น HR Business Partner ระดับผู้บริหาร ไปจนถึงการนำการเปลี่ยนแปลง HR ในองค์กรที่เติบโตเร็ว ผมผสมผสานความคิดเชิงกลยุทธ์ การดำเนินงานที่เป็นระบบ และทักษะการ faciliate ปัจจุบันทำงานเป็นที่ปรึกษา HR และวิทยากรอิสระ ช่วย SME และองค์กรที่กำลังเติบโตสร้างความสามารถด้านคนอย่างยั่งยืน",
      highlightsTitle: "ภาพรวม",
      highlights: [
        { icon: "strategy", text: "กลยุทธ์ HR, HRBP, กำลังคน & สืบทอดตำแหน่ง" },
        { icon: "bar-chart", text: "การจัดการผลงาน (KPI / OKR) & HR Analytics" },
        { icon: "book-open", text: "L&D, โค้ชชิ่ง และพัฒนาผู้นำ" },
        { icon: "refresh", text: "การจัดการการเปลี่ยนแปลง & OD" },
        { icon: "shield", text: "กฎหมายแรงงานไทย, ISO9001 & PDPA" },
        { icon: "cpu", text: "โซลูชัน HR และการเรียนรู้ด้วย AI" },
      ],
    },
    expertise: {
      label: "ความเชี่ยวชาญหลัก",
      title: "จุดที่ผมสร้างคุณค่า",
      desc: "ความสามารถ HR และ OD ครบวงจรที่เชื่อมกลยุทธ์ ระบบ และวัฒนธรรม",
      items: [
        {
          icon: "strategy",
          title: "กลยุทธ์ HR & HRBP",
          text: "วางแผนกำลังคน ออกแบบโครงสร้าง และเป็นพันธมิตรผู้บริหารตามลำดับความสำคัญของธุรกิจ",
        },
        {
          icon: "users",
          title: "กำลังคน & OD",
          text: "กรอบสมรรถนะ เส้นทางอาชีพ การวางแผนสืบทอด และการวินิจฉัยองค์กร",
        },
        {
          icon: "bar-chart",
          title: "การจัดการผลงาน",
          text: "กรอบ KPI และ OKR การจัด C&B และการตัดสินใจด้านคนจากข้อมูล",
        },
        {
          icon: "user-plus",
          title: "สรรหา & วางแผนกำลังคน",
          text: "โมเดลการจ้างที่ขยายได้ การสรรหาด้วย AI และ onboarding ที่มีประสิทธิภาพ",
        },
        {
          icon: "book-open",
          title: "การเรียนรู้และพัฒนา",
          text: "ออกแบบหลักสูตร LMS การ facilitate และพัฒนาผู้นำ",
        },
        {
          icon: "shield",
          title: "สัมพันธ์พนักงาน & กฎหมาย",
          text: "นโยบาย แรงงาน ISO9001 PDPA และความผูกพันของพนักงาน",
        },
      ],
    },
    experience: {
      label: "ประสบการณ์การทำงาน",
      title: "เส้นทางอาชีพ",
      desc: "จากงานฝึกอบรมและโครงการ สู่ HR เชิงกลยุทธ์และที่ปรึกษา",
      roles: [
        {
          icon: "handshake",
          period: "ม.ค. 2569 – ปัจจุบัน",
          role: "ที่ปรึกษา HR & วิทยากรอบรม",
          company: "ที่ปรึกษาอิสระ",
          summary:
            "ให้คำปรึกษา HR ครบวงจร โซลูชัน OD และพัฒนาผู้นำสำหรับ SME และองค์กรที่กำลังเติบโต",
          bullets: [
            "ให้คำปรึกษาผู้บริหารด้านกลยุทธ์ HR วางแผนกำลังคน และระบบด้านคน",
            "Facilitate การเปลี่ยนแปลง ออกแบบสมรรถนะ และโค้ชผู้จัดการ",
            "จัดอบรม Change Management, Design Thinking, Generative AI, EI และ team building",
            "บูรณาการ AI และเครื่องมือดิจิทัลในกระบวนการ HR และการเรียนรู้",
          ],
        },
        {
          icon: "truck",
          period: "มิ.ย. 2568 – ม.ค. 2569",
          role: "ผู้จัดการฝ่ายทรัพยากรบุคคลอาวุโส (People & OD)",
          company: "บริษัท ไวซ์ โลจิสติกส์ จำกัด (มหาชน)",
          summary:
            "นำงาน P&OD ของกลุ่มโลจิสติกส์หลายนิติบุคคล ผ่านการเปลี่ยนแปลง HR และธรรมาภิบาล",
          bullets: [
            "เปิดตัวกลยุทธ์ People & Organization 2568–2569 และกรอบสมรรถนะ DRIVE",
            "ปรับระบบประเมินผลด้วย KPI/OKR และสร้างแดชบอร์ด HR analytics",
            "ผ่านการตรวจ ISO9001 ด้าน HR โดยไม่มีข้อตก Major",
          ],
        },
        {
          icon: "cpu",
          period: "ก.พ. 2566 – พ.ค. 2568",
          role: "ผู้จัดการฝ่ายทรัพยากรบุคคลอาวุโส",
          company: "บริษัท โพเมส จำกัด (AI & Big Data)",
          summary:
            "ดูแล HR ครบวงจรของสตาร์ทอัพเทคโนโลยีที่เติบโตเร็ว ร่วมกับผู้บริหารระดับ C",
          bullets: [
            "รองรับการขยายตัวของจำนวนพนักงาน 40% ด้วยการวางแผนกำลังคนและสืบทอด",
            "ลดเวลาจ้างงาน 35% ด้วยการสรรหาที่ใช้ AI และ HR ops ที่ขยายได้",
            "เพิ่มการมีส่วนร่วมอบรม 3 เท่า ผ่านโปรแกรม L&D ที่บูรณาการ AI",
          ],
        },
        {
          icon: "building",
          period: "ก.พ. 2565 – ม.ค. 2566",
          role: "ผู้จัดการฝ่ายทรัพยากรบุคคล",
          company: "บริษัท ออลอินสไปร์ ดีเวลลอปเมนท์ จำกัด (มหาชน)",
          summary: "นำ HR operations และการเปลี่ยนแปลงองค์กรในฐานะพันธมิตรเชิงกลยุทธ์",
          bullets: [
            "ลดรอบเวลาการจ้าง 25% จากการปรับสรรหาและ onboarding",
            "ดิจิทัลเงินเดือนและสวัสดิการ ลดต้นทุนจ้างภายนอก 18% ผ่าน L&D",
            "ปรับนโยบาย HR และรองรับ hybrid work และ succession",
          ],
        },
        {
          icon: "home",
          period: "ต.ค. 2557 – ม.ค. 2565",
          role: "พัฒนาขาย · ฝึกอบรม · สำนักงาน EVP",
          company: "บริษัท พฤกษา เรียลเอสเตท จำกัด (มหาชน)",
          summary: "7 ปีในฝ่าย Human Capital ตั้งแต่ฝึกอบรมขาย L&D จนถึงสนับสนุนผู้บริหาร EVP",
          bullets: [
            "หัวหน้าพัฒนาขาย & หัวหน้าโครงการ ASKRUP (2561–2565): ฝึกอบรมขายทั่วประเทศ",
            "เจ้าหน้าที่อาวุโสฝึกอบรม (2559–2561): onboarding เนื้อหา และเวิร์กช็อป",
            "เลขานุการอาวุโส EVP Human Capital (2557–2559): วางแผนเชิงกลยุทธ์และบอร์ด",
          ],
        },
        {
          icon: "folder",
          period: "2552 – 2557",
          role: "โครงการ & บัญชีลูกค้า",
          company: "อมรเชษฐ์ · ฟูจิเซอrox ไทย · เซอร์วิส โปรเฟสชันแนล",
          summary: "รากฐานจากโครงการอบรมภาครัฐ บัญชีองค์กร และประสานงานที่ปรึกษา HR",
          bullets: [
            "บริหารโครงการอบรมภาครัฐและงบประมาณ (อมรเชษฐ์)",
            "ดูแลบัญชีภาครัฐและโซลูชัน workflow (ฟูจิเซอrox)",
            "ประสานงานอบรมองค์กรและที่ปรึกษา HR (เซอร์วิส โปรเฟสชันแนล)",
          ],
        },
      ],
    },
    achievements: {
      label: "ผลงานสำคัญ",
      title: "ผลลัพธ์ที่วัดได้",
      stats: [
        { icon: "trending-up", value: "40%", label: "รองรับการขยายจำนวนพนักงานที่ Promes" },
        { icon: "clock", value: "35%", label: "ลดเวลา time-to-hire" },
        { icon: "book-open", value: "3×", label: "เพิ่มการมีส่วนร่วมอบรม" },
        { icon: "shield-check", value: "0", label: "ข้อตก Major การตรวจ ISO9001 (HR)" },
        { icon: "user-check", value: "25%", label: "จ้างงานเร็วขึ้น" },
        { icon: "wallet", value: "18%", label: "ลดต้นทุนจ้างภายนอกผ่าน L&D" },
        { icon: "award", value: "15+", label: "ปีประสบการณ์ HR & OD" },
        { icon: "scale", value: "100%", label: "มุ่งมั่น HR ที่ถูกต้องตามกฎหมาย" },
      ],
    },
    skills: {
      label: "ทักษะ",
      title: "ความสามารถและเครื่องมือ",
      groups: [
        {
          icon: "users",
          title: "HR & ภาวะผู้นำ",
          tags: [
            "กลยุทธ์ HR",
            "การจัดการกำลังคน",
            "การวางแผนสืบทอด",
            "OKR / KPI",
            "สัมพันธ์พนักงาน",
            "การจัดการการเปลี่ยนแปลง",
            "โค้ชชิ่ง & Facilitation",
            "วัฒนธรรม & Engagement",
          ],
        },
        {
          icon: "laptop",
          title: "ดิจิทัลและเทคนิค",
          tags: [
            "HRIS & HR Analytics",
            "Excel / PowerPoint ขั้นสูง",
            "E-Learning & LMS",
            "AI สำหรับ HR",
            "Digital Workflow",
            "มาตรฐาน ISO9001",
          ],
        },
        {
          icon: "languages",
          title: "ภาษา",
          tags: ["ไทย — ภาษาแม่", "อังกฤษ — ปานกลาง"],
        },
      ],
    },
    education: {
      label: "การศึกษา",
      title: "ประวัติการศึกษา",
      items: [
        {
          icon: "graduation-cap",
          degree: "วิทยาศาสตรบัณฑิต สาขาเทคโนโลยีการจัดการ",
          school: "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง",
          period: "2548 – 2551",
          placeholder: false,
        },
      ],
    },
    consulting: {
      label: "ที่ปรึกษาและอบรม",
      title: "บริการให้คำปรึกษาและวิทยากร",
      desc: "โครงการเฉพาะทางสำหรับทีมผู้นำ ฟังก์ชัน HR และธุรกิจที่กำลังเติบโต",
      blocks: [
        {
          icon: "briefcase",
          title: "ที่ปรึกษา HR & กลยุทธ์ด้านคน",
          items: [
            "กลยุทธ์ HR โครงสร้างองค์กร และวางแผนกำลังคน",
            "ระบบสรรหา ประเมินผล สมรรถนะ และสืบทอดตำแหน่ง",
            "นโยบายและ SOP สอดคล้องกฎหมายแรงงานไทย",
          ],
        },
        {
          icon: "refresh",
          title: "OD & การจัดการการเปลี่ยนแปลง",
          items: [
            "วินิจฉัยองค์กรและ roadmap การเปลี่ยนแปลง",
            "ออกแบบและลงมือกรอบสมรรถนะ",
            "โค้ชผู้นำทีมด้าน people management",
          ],
        },
        {
          icon: "presentation",
          title: "หัวข้ออบรมองค์กร",
          items: [
            "ที่ปรึกษาการขายและการสร้างความสัมพันธ์ลูกค้า",
            "Change Management & Design Thinking",
            "Generative AI for Business",
            "ความฉลาดทางอารมณ์ โค้ชชิ่ง & Feedback",
            "Team Building & Leadership",
          ],
        },
        {
          icon: "buildings",
          title: "อุตสาหกรรมที่ให้บริการ",
          items: [
            "โลจิสติกส์และซัพพลายเชน",
            "เทคโนโลยี AI / ข้อมูล",
            "อสังหาริมทรัพย์และพัฒนาโครงการ",
            "SME และบริการวิชาชีพ",
          ],
        },
      ],
    },
    contact: {
      label: "ติดต่อ",
      title: "พูดคุยกับผม",
      desc: "เปิดรับตำแหน่ง HR อาวุโส งานที่ปรึกษา และพันธมิตรอบรมองค์กรในไทยและภูมิภาค",
      emailBtn: "ส่งอีเมล",
      cvBtn: "ดาวน์โหลดเรซูเม่",
      items: [
        {
          icon: "mail",
          label: "อีเมล",
          value: "Tevich.siri@gmail.com",
          href: "mailto:Tevich.siri@gmail.com",
        },
        {
          icon: "phone",
          label: "โทรศัพท์",
          value: "+66 85 155 5899",
          href: "tel:+66851555899",
        },
        {
          icon: "map-pin",
          label: "ที่ตั้ง",
          value: "กรุงเทพฯ ประเทศไทย",
          href: null,
        },
      ],
    },
    footer: {
      copy: "© 2569 เตวิช สิริวโรชา สงวนลิขสิทธิ์",
      backTop: "กลับด้านบน",
    },
  },
};

/* ==========================================================================
   STATE & DOM HELPERS
   ========================================================================== */
let currentLang = localStorage.getItem("site-lang") || "en";

/** Resolve dot-notation key from content object */
function t(lang, key) {
  return key.split(".").reduce((obj, k) => (obj ? obj[k] : undefined), CONTENT[lang]);
}

/** Apply plain text to all [data-i18n] elements */
function applyStaticTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = t(lang, key);
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    const value = t(lang, key);
    if (value !== undefined) el.setAttribute("alt", value);
  });

  document.documentElement.lang = lang === "th" ? "th" : "en";
}

/* ==========================================================================
   DYNAMIC SECTION RENDERERS
   ========================================================================== */
function renderAboutHighlights(lang) {
  const list = document.getElementById("about-highlights");
  const items = CONTENT[lang].about.highlights;
  list.innerHTML = items
    .map(
      (item) => `
    <li>
      <span class="highlight-icon">${icon(item.icon)}</span>
      <span>${item.text}</span>
    </li>
  `
    )
    .join("");
}

function renderExpertise(lang) {
  const grid = document.getElementById("expertise-grid");
  const items = CONTENT[lang].expertise.items;
  grid.innerHTML = items
    .map(
      (item) => `
    <article class="expertise-card reveal">
      <div class="expertise-icon" aria-hidden="true">${icon(item.icon)}</div>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `
    )
    .join("");
}

function renderExperience(lang) {
  const timeline = document.getElementById("experience-timeline");
  const roles = CONTENT[lang].experience.roles;

  timeline.innerHTML = roles
    .map(
      (job) => `
    <article class="timeline-item reveal" role="listitem">
      <div class="timeline-head">
        <span class="timeline-icon">${icon(job.icon)}</span>
        <div>
          <p class="timeline-period">${job.period}</p>
          <h3 class="timeline-role">${job.role}</h3>
          <p class="timeline-company">${job.company}</p>
        </div>
      </div>
      <p class="timeline-summary">${job.summary}</p>
      <ul class="timeline-bullets">
        ${job.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    </article>
  `
    )
    .join("");
}

function renderAchievements(lang) {
  const grid = document.getElementById("stats-grid");
  const stats = CONTENT[lang].achievements.stats;
  grid.innerHTML = stats
    .map(
      (stat) => `
    <div class="stat-card reveal">
      <span class="stat-icon">${icon(stat.icon)}</span>
      <p class="stat-value">${stat.value}</p>
      <p class="stat-label">${stat.label}</p>
    </div>
  `
    )
    .join("");
}

function renderSkills(lang) {
  const grid = document.getElementById("skills-grid");
  const groups = CONTENT[lang].skills.groups;
  grid.innerHTML = groups
    .map(
      (group) => `
    <div class="skill-block reveal">
      <h3 class="skill-block-title">
        <span class="skill-block-icon">${icon(group.icon)}</span>
        ${group.title}
      </h3>
      <div class="skill-tags">
        ${group.tags.map((tag) => `<span class="skill-tag">${tag}</span>`).join("")}
      </div>
    </div>
  `
    )
    .join("");
}

function renderEducation(lang) {
  const grid = document.getElementById("edu-grid");
  const items = CONTENT[lang].education.items;
  grid.innerHTML = items
    .map(
      (edu) => `
    <article class="edu-card ${edu.placeholder ? "is-placeholder" : ""} reveal">
      <div class="edu-card-head">
        <span class="edu-icon">${icon(edu.icon)}</span>
        <div>
          <h3 class="edu-degree">${edu.degree}</h3>
          <p class="edu-school">${edu.school}</p>
        </div>
      </div>
      <p class="edu-period">${edu.period}</p>
      ${edu.placeholder ? `<span class="edu-badge">${lang === "th" ? "แก้ไขได้" : "Editable"}</span>` : ""}
    </article>
  `
    )
    .join("");
}

function renderConsulting(lang) {
  const grid = document.getElementById("consulting-grid");
  const blocks = CONTENT[lang].consulting.blocks;
  grid.innerHTML = blocks
    .map(
      (block) => `
    <article class="consulting-card reveal">
      <h3 class="consulting-card-title">
        <span class="consulting-icon">${icon(block.icon)}</span>
        ${block.title}
      </h3>
      <ul>
        ${block.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </article>
  `
    )
    .join("");
}

function renderContact(lang) {
  const list = document.getElementById("contact-list");
  const items = CONTENT[lang].contact.items;
  list.innerHTML = items
    .map((item) => {
      const inner = item.href
        ? `<a href="${item.href}">${item.value}</a>`
        : `<span>${item.value}</span>`;
      return `
      <li class="contact-item">
        <span class="contact-icon contact-icon--${item.icon}" aria-hidden="true">${contactIcon(item.icon)}</span>
        <div>
          <strong>${item.label}</strong>
          ${inner}
        </div>
      </li>
    `;
    })
    .join("");
}

/** Full content refresh for language switch */
function setLanguage(lang) {
  if (!CONTENT[lang]) return;
  currentLang = lang;
  localStorage.setItem("site-lang", lang);

  applyStaticTranslations(lang);
  renderAboutHighlights(lang);
  renderExpertise(lang);
  renderExperience(lang);
  renderAchievements(lang);
  renderSkills(lang);
  renderEducation(lang);
  renderConsulting(lang);
  renderContact(lang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  initScrollReveal();
}

/* ==========================================================================
   UI INTERACTIONS
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const navLinks = document.querySelectorAll(".site-nav a");

  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  });

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    const next = !expanded;
    toggle.setAttribute("aria-expanded", String(next));
    nav.classList.toggle("is-open", next);
    const key = next ? "a11y.menuClose" : "a11y.menuOpen";
    toggle.setAttribute("aria-label", t(currentLang, key));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-label", t(currentLang, "a11y.menuOpen"));
    });
  });
}

function initLanguageSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
}

/** Intersection Observer for scroll reveal animations */
let revealObserver;

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => {
    el.classList.remove("is-visible");
    revealObserver.observe(el);
  });
}

/* ==========================================================================
   INIT
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initLanguageSwitcher();
  setLanguage(currentLang);
});
