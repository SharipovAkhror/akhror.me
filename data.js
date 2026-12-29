/* ==========================================================================
 * akhror.me — Single Source of Truth (file:// and http:// compatible)
 * Edit this file to update profile, dates, builds, experience, or certs.
 * Plain Russian guide: HOW-TO-UPDATE.md
 * ========================================================================== */
window.SITE_DATA = {
  profile: {
    name: "Akhror Sharipov",
    role: "Harness Engineer at INEXBRAND AI. B.S. AI & Business at AUT (ASU Partner). Building multi-agent orchestration workflows and practical business automation.",
    location: "Tashkent, UZ",
    birthDate: "2009-03-06", // Exact calendar-day age formula (17 now, 18 on 2027-03-06)
    languagesLabel: "EN / RU / UZ",
    email: "hi@akhror.me",
    domain: "https://akhror.me/",
    socials: [
      { id: "github",   label: "GitHub",   url: "https://github.com/SharipovAkhror",   iconOnly: false },
      { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/sharipovakhror", iconOnly: false },
      { id: "x",        label: "X",        url: "https://x.com/SharipovAkhror",        iconOnly: true, ariaLabel: "X (@SharipovAkhror)" },
      { id: "telegram", label: "Telegram", url: "https://t.me/SharipovAkhror",         iconOnly: false }
    ]
  },

  focus: {
    work: {
      org: "INEXBRAND AI",
      role: "AI Solutions & Automation Specialist",
      period: "2026 – Present · Tashkent, UZ",
      summary: "Active team member focused on INEXBRAND AI — designing and implementing AI agents and workflow automation integrated with CRM (Bitrix24, amoCRM), 1C, Odoo, Telegram, and WhatsApp, alongside corporate knowledge bases, AI audits, and team training.",
      url: "https://ai.inexbrand.uz",
      linkLabel: "ai.inexbrand.uz",
      icon: "assets/inexbrand.svg",
      shortValue: "INEXBRAND AI · Agents & ERP"
    },
    education: {
      org: "American University of Technology (AUT)",
      degree: "B.S. in Artificial Intelligence & Business · ASU Joint Program",
      startDate: "2026-09-01",
      endDate: "2030-06-30",
      periodLabel: "Sep 2026 – Jun 2030",
      summary: "Full-time English instruction in Tashkent in partnership with Arizona State University. Fall 2026 coursework: AIL 101, CIS 105, COM 225, MAT 210, PHI 105. Offline classes Mon–Thu; full availability Fri–Sun.",
      autUrl: "https://aut-edu.uz/",
      asuUrl: "https://www.asu.edu/",
      academicEmail: "a.sharipov@st.aut-edu.uz",
      shortValue: "AUT × ASU · B.S. AI & Business"
    }
  },

  systems: [
    {
      id: "agentic-os",
      title: "agentic-os",
      badge: "R&D Prototype · Private",
      active: true,
      iconType: "img",
      iconSrc: "assets/agentic-os.svg",
      summary: "Multi-agent orchestration control plane coordinating Claude, Codex, and Gemini across isolated subagent worktrees.",
      detail: "Automated verification and review gates, secret and layout checks, and compact session handoff protocols. Private repository.",
      linkLabel: "github.com/SharipovAkhror",
      linkPrefix: "Private repo · profile:",
      linkUrl: "https://github.com/SharipovAkhror"
    },
    {
      id: "aut-study-os",
      title: "AUT Study OS",
      badge: "Active Workflow",
      active: true,
      iconType: "svg",
      iconId: "calendar-sync",
      summary: "Google Apps Script workflow syncing Canvas LMS assignments, schedules, and deadlines across Google Workspace.",
      detail: "Connects Canvas LMS with Google Drive, Calendar, Tasks, and Gmail (study-os / Canvas-AUT-Sync). Personal active automation.",
      linkLabel: "",
      linkPrefix: "",
      linkUrl: ""
    },
    {
      id: "chicken-fit-cafe",
      title: "chicken-fit-cafe",
      badge: "Active Commercial Prototype · Public",
      active: true,
      iconType: "svg",
      iconId: "store",
      summary: "Operations knowledge base and POS/ERP modernization prototype for a family fast-casual cafe in Samarkand.",
      detail: "Fiscalization workflow planning in progress. Early active prototype under ongoing iteration.",
      linkLabel: "github.com/SharipovAkhror/chicken-fit-cafe",
      linkPrefix: "",
      linkUrl: "https://github.com/SharipovAkhror/chicken-fit-cafe"
    }
  ],

  experience: {
    lead: "Hands-on business software workflows, onboarding, and team training across 4 SMBs in Uzbekistan (12–15 employees across operations, sales, and management).",
    rolloutStatLabel: "4 SMB rollouts",
    rolloutStatSub: "12–15 staff trained",
    rows: [
      { sector: "Furniture & woodworking",            scope: "ERP onboarding & access setup",        count: "6–7 staff", icon: "armchair" },
      { sector: "Trading & exchange",                 scope: "Workflow audit & live walkthrough",    count: "3–4 staff", icon: "arrow-left-right" },
      { sector: "Medical distribution",               scope: "Inventory & sales onboarding",         count: "2 staff",   icon: "cross" },
      { sector: "Leather manufacturing · Samarkand",  scope: "Production rollout & training",        count: "1–2 staff", icon: "scissors" }
    ],
    pipeline: ["Discovery", "Data Readiness", "Setup & Import", "UAT", "Training & Go-Live", "Hypercare"],
    odooNote: "Standard Odoo modules, QWeb PDF reports, tier-1 diagnostics, and internal Odoo coursework (no external Odoo certification claimed).",
    footnote: "Focused on practical day-to-day adoption: clean data entry, clear permissions, and simple operating guides."
  },

  certificates: [
    // Earned (5)
    {
      id: "claude-101",
      category: "ai",
      status: "earned",
      style: "claude-terracotta",
      title: "Claude 101",
      issuer: "Anthropic · Claude Academy",
      date: "December 22, 2026",
      score: "Certificate of Completion",
      coverValue: "101",
      coverTag: "AI",
      coverNote: "Foundations · Dec 2026",
      credentialId: "d15aea82df646bdbbd881579e040ba2d",
      verifyUrl: "https://academy.claude.com/verify/d15aea82df646bdbbd881579e040ba2d",
      verifyLabel: "Verify certificate",
      pdfUrl: "assets/certs/2026-12-22_anthropic_claude-101.pdf",
      secondaryUrl: "",
      secondaryLabel: "",
      image: "",
      note: ""
    },
    {
      id: "claude-code-in-action",
      category: "ai",
      status: "earned",
      style: "claude-sage",
      title: "Claude Code in action",
      issuer: "Anthropic · Claude Academy",
      date: "December 22, 2026",
      score: "Certificate of Completion",
      coverValue: "</>",
      coverTag: "AI",
      coverNote: "Workflows · Dec 2026",
      credentialId: "f9d9a18eca03de2e0389f7804884e823",
      verifyUrl: "https://academy.claude.com/verify/f9d9a18eca03de2e0389f7804884e823",
      verifyLabel: "Verify certificate",
      pdfUrl: "assets/certs/2026-12-22_anthropic_claude-code-in-action.pdf",
      secondaryUrl: "",
      secondaryLabel: "",
      image: "",
      note: ""
    },
    {
      id: "claude-code-101",
      category: "ai",
      status: "earned",
      style: "claude-code-101",
      title: "Claude Code 101",
      issuer: "Anthropic · Claude Academy",
      date: "December 18, 2026",
      score: "Certificate of Completion",
      coverValue: "CLI",
      coverTag: "AI",
      coverNote: "Agentic Coding · Dec 2026",
      credentialId: "ae50392faa9745d7c93bb539668ca803",
      verifyUrl: "https://academy.claude.com/verify/ae50392faa9745d7c93bb539668ca803",
      verifyLabel: "Verify certificate",
      pdfUrl: "assets/certs/2026-12-18_anthropic_claude-code-101.pdf",
      secondaryUrl: "",
      secondaryLabel: "",
      image: "",
      note: ""
    },
    {
      id: "englishscore-core-c1",
      category: "languages",
      status: "earned",
      style: "bc-core",
      title: "EnglishScore — Core Skills",
      issuer: "British Council · AUT-endorsed",
      date: "Valid 22 Sep 2026",
      score: "519 · CEFR C1 (Advanced)",
      breakdown: "Grammar 517 · Vocabulary 517 · Reading 562 · Listening 479",
      coverValue: "519",
      coverTag: "C1",
      coverNote: "Core Skills · Sep 2026",
      shieldColor: "#009A82",
      credentialId: "2ea1af9771e6",
      verifyUrl: "https://www.englishscore.com/verify/",
      verifyLabel: "Verify",
      copyCode: true,
      pdfUrl: "",
      secondaryUrl: "",
      secondaryLabel: "",
      image: "",
      note: "Enter certificate code on EnglishScore to verify. Private Page-2 webcam ID page excluded."
    },
    {
      id: "englishscore-speaking-b2",
      category: "languages",
      status: "earned",
      style: "bc-speaking",
      title: "EnglishScore — Speaking",
      issuer: "British Council · AUT-endorsed",
      date: "Valid 17 Sep 2026",
      score: "411 · CEFR B2 (Upper Intermediate)",
      breakdown: "Communication 270 · Fluency 466 · Pronunciation 499",
      coverValue: "411",
      coverTag: "B2",
      coverNote: "Speaking · Sep 2026",
      shieldColor: "#9B4DFF",
      credentialId: "54f3909b2e02",
      verifyUrl: "https://www.englishscore.com/verify/",
      verifyLabel: "Verify",
      copyCode: true,
      pdfUrl: "",
      secondaryUrl: "",
      secondaryLabel: "",
      image: "",
      note: "Enter certificate code on EnglishScore to verify. Private Page-2 webcam ID page excluded."
    },

    // Upcoming / In Progress (2)
    {
      id: "github-foundations",
      category: "dev",
      status: "upcoming",
      style: "github",
      title: "GitHub Foundations",
      issuer: "GitHub · Microsoft Learn",
      date: "Preparing",
      score: "Exam GH-900",
      coverValue: "GH-900",
      coverTag: "Preparing",
      coverNote: "In progress · Microsoft Learn",
      credentialId: "",
      verifyUrl: "https://learn.microsoft.com/en-us/credentials/certifications/github-foundations/",
      verifyLabel: "Certification page",
      secondaryUrl: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900",
      secondaryLabel: "GH-900 study guide",
      badgeImage: "assets/certs/upcoming_github_foundations-gh900.png",
      pdfUrl: "",
      image: "",
      note: "In preparation — not yet earned"
    },
    {
      id: "swift-student-challenge-2027",
      category: "dev",
      status: "upcoming",
      style: "swift",
      title: "Apple Swift Student Challenge 2027",
      issuer: "Apple Developer",
      date: "2027",
      score: "Registered · 2027",
      coverValue: "Swift",
      coverTag: "Registered · 2027",
      coverNote: "Developer Challenge · In progress",
      credentialId: "",
      verifyUrl: "https://developer.apple.com/swift-student-challenge/",
      verifyLabel: "Program page",
      pdfUrl: "",
      secondaryUrl: "",
      secondaryLabel: "",
      image: "",
      note: "Registered for the 2027 cycle — in progress"
    }
  ],

  background: {
    languages: "Uzbek (Native) · Russian (Native / Fluent) · English (Full-time university instruction)",
    principles: [
      "01 · Verify mechanically before reporting done.",
      "02 · Honest prototype labels over inflated claims.",
      "03 · Proportion, grid, and restraint carry the interface."
    ],
    note: "Attended business forums across Tashkent, Samarkand, Kazakhstan, and Dubai."
  }
};
