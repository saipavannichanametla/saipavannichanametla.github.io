/**
 * ============================================================
 *  PORTFOLIO CONFIGURATION — EDIT THIS FILE TO CUSTOMIZE ALL CONTENT
 * ============================================================
 *  Everything displayed on the website is driven by this single file.
 *  You can even edit it directly on GitHub in your browser:
 *    1. Open this file in your repo
 *    2. Click the pencil (Edit) icon
 *    3. Replace the sample placeholder values with your real details
 *    4. Commit changes — GitHub Pages updates automatically in ~1 minute!
 */

window.PORTFOLIO_CONFIG = {
  // ── Identity & SEO ──────────────────────────────────────────
  name: "Sai Pavan Nichanametla",
  shortName: "Sai Pavan",
  initials: "SP",
  role: "Software Engineer",
  // Rotating focus labels shown beneath the hero headline
  rotatingRoles: [
    "Cloud & Search Systems",
    "Backend & Distributed APIs",
    "C# / .NET Engineering",
    "High-Impact Product Builds"
  ],
  heroEyebrow: "Available for new opportunities",
  heroHeadlineLine1: "Building fast,",
  heroHeadlineAccent: "reliable software",
  heroHeadlineLine2: "that scales with purpose.",
  heroSummary:
    "Passionate software engineer crafting resilient backend systems, search platforms, and modern web experiences. Focused on clean architecture, measurable impact, and shipping products users love.",
  location: "India • Open to Remote / Hybrid",
  timezone: "Asia/Kolkata", // IANA timezone for the live clock pill
  experienceLabel: "Update with your years of exp.",
  availability: {
    status: "Open to Work",
    badgeDetail: "Full-time • Senior / Mid-level Roles",
    workMode: "Remote · Hybrid · Relocation Open",
    noticePeriod: "Immediate / 30 days (edit)",
    targetRoles: ["Software Engineer", "Backend Engineer", "Cloud / Search Engineer", "Full-Stack Developer"]
  },

  // ── Contact & Social Links (REPLACE WITH YOUR REAL LINKS) ───
  email: "your.email@example.com",
  linkedinUrl: "https://www.linkedin.com/in/your-linkedin-handle/",
  githubUrl: "https://github.com/saipavannichanametla",
  resumeUrl: "", // Put "assets/resume.pdf" after uploading your PDF, or a Google Drive link
  websiteUrl: "https://saipavannichanametla.github.io",
  metaDescription:
    "Modern software engineering portfolio showcasing cloud search systems, backend APIs, featured GitHub projects, and hiring details.",

  // ── About / Bento Highlights ────────────────────────────────
  aboutTitle: "Engineering with clarity, speed, and ownership.",
  aboutParagraphs: [
    "Replace this short bio with your story: what kinds of systems you love building, what problems energize you, and what makes you a great teammate for hiring managers to bet on.",
    "I focus on turning complex technical requirements into maintainable, observable, and user-centered solutions—from search indexing and cloud services to intuitive interfaces."
  ],
  // Shown in the impact / stats bento card
  stats: [
    { value: 5, suffix: "+", label: "Public GitHub Repos", note: "Live on GitHub" },
    { value: 99, suffix: ".9%", label: "Reliability Mindset", note: "Target SLA focus" },
    { value: 100, suffix: "%", label: "End-to-End Ownership", note: "Design → Deploy" },
    { value: 24, suffix: "h", label: "Response Time", note: "For recruiters & teams" }
  ],
  currentlyExploring: [
    { title: "AI-Assisted Search & RAG", tag: "Vector + Hybrid" },
    { title: "Cloud-Native Architecture", tag: "Azure & Containers" },
    { title: "System Design Patterns", tag: "Scalability" }
  ],

  // ── What I Bring (3 Capability Pillars) ─────────────────────
  capabilities: [
    {
      icon: "layers",
      title: "Backend & API Systems",
      description:
        "Designing clean, testable services with predictable latency, strong domain modeling, and pragmatic data access patterns."
    },
    {
      icon: "search",
      title: "Search & Cloud Platforms",
      description:
        "Exploring and building discovery experiences with Azure Cognitive Search, Elasticsearch, indexing pipelines, and cloud tooling."
    },
    {
      icon: "sparkles",
      title: "Product-Minded Execution",
      description:
        "Collaborating closely with product and design to ship crisp, accessible experiences with clear metrics and minimal friction."
    }
  ],

  // ── Tech Stack (Marquee + Grouped Bento Card) ───────────────
  marqueeSkills: [
    "C#",
    ".NET",
    "Azure Search",
    "Elasticsearch",
    "REST APIs",
    "SQL",
    "Git & GitHub",
    "System Design",
    "JavaScript",
    "TypeScript",
    "Cloud Architecture",
    "CI/CD",
    "Data Structures",
    "Performance Tuning"
  ],
  skillGroups: [
    {
      name: "Languages & Core",
      items: ["C#", "SQL", "JavaScript", "TypeScript", "HTML / CSS"]
    },
    {
      name: "Search & Cloud",
      items: ["Azure AI Search", "Elasticsearch", "Cloud Services", "RESTful APIs"]
    },
    {
      name: "Tools & Engineering",
      items: ["Git", "GitHub Actions", "Visual Studio", "Unit Testing", "System Design"]
    }
  ],

  // ── Experience Timeline (REPLACE WITH YOUR REAL ROLES) ──────
  experience: [
    {
      period: "20XX — Present",
      role: "Your Current Role (e.g., Senior Software Engineer)",
      company: "Company Name — Edit in config.js",
      location: "City / Remote",
      summary:
        "Highlight the product or platform you own, team scope, and the core engineering challenges you tackle day-to-day.",
      highlights: [
        "Add a quantified outcome — e.g., reduced API latency by 40% or scaled search throughput across millions of records.",
        "Describe a key architectural initiative, migration, or cross-functional project you led from RFC to production.",
        "Mention mentoring, code quality standards, or observability improvements that elevated your team."
      ],
      tags: ["C#", ".NET", "Azure", "System Design"]
    },
    {
      period: "20XX — 20XX",
      role: "Previous Role (e.g., Software Engineer)",
      company: "Previous Company — Edit in config.js",
      location: "City / Hybrid",
      summary:
        "Summarize the products you shipped and technologies you mastered in this role.",
      highlights: [
        "Built and maintained reliable backend services powering customer-facing workflows.",
        "Collaborated with QA, product, and DevOps to streamline CI/CD releases and cut defect rates.",
        "Improved search relevance and query performance for faster user discovery."
      ],
      tags: ["Elasticsearch", "SQL", "REST APIs", "Git"]
    }
  ],

  // ── Featured Projects ───────────────────────────────────────
  // Existing public repos from github.com/saipavannichanametla are pre-linked!
  projects: [
    {
      title: "Azure Search Demo",
      category: "Cloud & Search",
      featured: true,
      accent: "indigo",
      description:
        "Hands-on exploration project demonstrating Azure Search concepts, indexing workflows, and fast full-text query integration for cloud applications.",
      highlights: ["Cloud search integration", "Clean repo structure", "Ready for expansion"],
      stack: ["Azure Search", "Cloud", "Search Indexing"],
      githubUrl: "https://github.com/saipavannichanametla/Azure-Search",
      liveUrl: "",
      status: "GitHub Repo"
    },
    {
      title: "Elasticsearch Lab",
      category: "Cloud & Search",
      featured: false,
      accent: "cyan",
      description:
        "Dedicated repository exploring distributed search engine fundamentals, document indexing, and relevance tuning with Elasticsearch.",
      highlights: ["Full-text discovery", "Query experimentation"],
      stack: ["Elasticsearch", "Search", "Backend"],
      githubUrl: "https://github.com/saipavannichanametla/ElasticSearch",
      liveUrl: "",
      status: "GitHub Repo"
    },
    {
      title: "GitDemo (.NET / C#)",
      category: "Engineering",
      featured: false,
      accent: "emerald",
      description:
        "C# solution built in Visual Studio showcasing structured project organization, .NET tooling, and collaborative Git branching workflows.",
      highlights: ["C# solution layout", "Version control workflow"],
      stack: ["C#", ".NET", "Visual Studio", "Git"],
      githubUrl: "https://github.com/saipavannichanametla/GitDemo",
      liveUrl: "",
      status: "GitHub Repo"
    },
    {
      title: "Algorithmic Problem Solving (HPTest)",
      category: "Algorithms",
      featured: false,
      accent: "violet",
      description:
        "Interview preparation repository showcasing problem-solving approach, code clarity, and core algorithmic thinking.",
      highlights: ["Clean interview solutions", "Core CS fundamentals"],
      stack: ["Algorithms", "Problem Solving", "Git"],
      githubUrl: "https://github.com/saipavannichanametla/HPTest",
      liveUrl: "",
      status: "GitHub Repo"
    },
    {
      title: "Your Flagship Project Slot",
      category: "Full-Stack",
      featured: false,
      accent: "amber",
      description:
        "Swap this slot in config.js with your proudest production system, side project, or open-source contribution with metrics and a live link.",
      highlights: ["Editable in config.js", "Add live demo URL"],
      stack: ["Add Your Stack", "Live Demo", "Case Study"],
      githubUrl: "https://github.com/saipavannichanametla",
      liveUrl: "",
      status: "Template Slot"
    }
  ],

  // ── Education & Certifications (REPLACE WITH YOUR REAL INFO) ─
  education: [
    {
      degree: "Bachelor's / Master's Degree in Computer Science (Edit)",
      institution: "University / Institute Name",
      period: "20XX — 20XX",
      detail: "Add honors, GPA, thesis, or relevant coursework."
    }
  ],
  certifications: [
    {
      title: "Add Certification (e.g., Azure Fundamentals / Developer)",
      issuer: "Issuing Organization",
      year: "20XX"
    },
    {
      title: "Add Another Credential or Award",
      issuer: "Issuing Organization",
      year: "20XX"
    }
  ]
};
