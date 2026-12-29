/**
 * Single source of truth for Vansh Jindal's portfolio.
 * Every claim, project metric, repository URL, skill, and credential is
 * strictly grounded in verified project repositories and resume records.
 */

export interface SocialLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  hackerrank: string;
  email: string;
}

export interface EducationInfo {
  degree: string;
  university: string;
  duration: string;
  cgpa: string;
}

export interface PersonalInfo {
  name: string;
  initials: string;
  title: string;
  headline: string;
  subheadline: string;
  bio: string;
  cyclingRoles: string[];
  education: EducationInfo;
  location: string;
  email: string;
  resumeUrl: string;
  resumeFilename: string;
  socials: SocialLinks;
}

export interface NavLinkItem {
  id: string;
  label: string;
}

export interface AboutCardItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  iconName: 'GraduationCap' | 'Server' | 'Code2';
}

export interface AboutData {
  heading: string;
  summary: string;
  paragraphs: string[];
  cards: AboutCardItem[];
}

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: 'Code2' | 'Layout' | 'Server' | 'Database' | 'Wrench' | 'Cpu';
  items: SkillItem[];
}

export type ProjectCategory = 'Full-Stack' | 'Backend & Systems' | 'AI / ML';

export type ProjectPreviewType =
  | 'edumentor'
  | 'library'
  | 'circuit-breaker'
  | 'careerforge';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: ProjectCategory;
  description: string;
  overview: string;
  problemStatement: string;
  solution: string;
  technicalArchitecture: string[];
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string | null;
  previewType: ProjectPreviewType;
  featured: boolean;
  metrics: ProjectMetric[];
  accentHex: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  metric: string;
  description: string;
  iconName: 'Trophy' | 'Award' | 'TrendingUp' | 'CheckCircle2';
  url: string | null;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  url: string | null;
}

export interface JourneyItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  summary: string;
  highlights: string[];
}

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Vansh Jindal',
  initials: 'VJ.',
  title: 'Computer Science Engineer | Full Stack Developer | Problem Solver',
  headline: 'I BUILD DIGITAL EXPERIENCES & ENGINEER REAL-WORLD SOLUTIONS.',
  subheadline: 'Computer Science Engineer | Full Stack Developer | Problem Solver',
  bio: 'B.Tech Computer Science Engineering undergraduate at GLA University, Mathura (2023–2027), building resilient backend architectures, high-craft web interfaces, and applied AI systems.',
  cyclingRoles: [
    'Software Engineer',
    'Full Stack Developer',
    'Problem Solver',
    'Creative Technologist',
  ],
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    university: 'GLA University, Mathura',
    duration: '2023–2027',
    cgpa: '7.62/10',
  },
  location: 'Uttar Pradesh, India',
  email: 'vanshjindal1450@gmail.com',
  resumeUrl: '/Vansh_Jindal_Resume.pdf',
  resumeFilename: 'Vansh_Jindal_Resume.pdf',
  socials: {
    github: 'https://github.com/Vansh5408',
    linkedin: 'https://www.linkedin.com/in/vansh-jindal-b7705b28b',
    leetcode: 'https://leetcode.com/u/vansh1450',
    hackerrank: 'https://www.hackerrank.com/profile/2315005408',
    email: 'mailto:vanshjindal1450@gmail.com',
  },
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_DATA: AboutData = {
  heading: 'Beyond the Code.',
  summary:
    'I am a B.Tech Computer Science and Engineering undergraduate (2023–2027) at GLA University, Mathura (CGPA 7.62/10), targeting Software Engineering and Full-Stack roles. Grounded in Data Structures & Algorithms, OOP, and DBMS, I design scalable REST APIs, role-based access systems, fault-tolerant backend patterns, and precision React applications.',
  paragraphs: [
    'Across my academic engineering journey, I have evolved from algorithmic problem solving into shipping complete systems end-to-end—implementing persistent Circuit Breaker state machines, multi-role EdTech architecture powered by Redis and BullMQ, algorithmic ATS scoring pipelines, and FAISS-backed vector retrieval services.',
    'Whether optimizing Mongoose compound indexes in Express, orchestrating asynchronous job queues, or sculpting responsive Three.js and GSAP-driven web interfaces, I prioritize architectural clarity, resilience under load, and authentic craftsmanship.',
  ],
  cards: [
    {
      id: 'education',
      title: 'Education',
      subtitle: 'GLA University, Mathura · 2023–2027',
      badge: 'CGPA 7.62 / 10',
      description:
        'B.Tech in Computer Science and Engineering with core coursework across Data Structures, Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks.',
      iconName: 'GraduationCap',
    },
    {
      id: 'fullstack-backend',
      title: 'Full-Stack & Scalable Backend',
      subtitle: 'Node.js, Express, MongoDB, React & TypeScript',
      badge: 'Systems Architecture',
      description:
        'Architecting modular REST APIs, JWT + httpOnly refresh cookie auth with RBAC, Redis-backed queues, fault-tolerant state machines, and modern TypeScript interfaces.',
      iconName: 'Server',
    },
    {
      id: 'dsa-cp',
      title: 'Competitive Programming & DSA',
      subtitle: 'LeetCode 1620 Rating · 500+ Problems Solved',
      badge: 'ICPC Regionalist',
      description:
        'Consistent algorithmic problem solving across trees, graphs, dynamic programming, and greedy optimization—reaching the ICPC Regional Contest at IIIT Gwalior and PW RIFT Hackathon finals.',
      iconName: 'Code2',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description:
      'Core languages used across systems design, web backends, ML pipelines, and competitive programming.',
    iconName: 'Code2',
    items: [
      { name: 'Java', note: 'DSA & OOP' },
      { name: 'JavaScript', note: 'ES2023+ Full-Stack' },
      { name: 'Python', note: 'FastAPI & AI Pipelines' },
      { name: 'C', note: 'Systems & Memory Basics' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'Interactive component architecture, deterministic state management, and motion-first interfaces.',
    iconName: 'Layout',
    items: [
      { name: 'HTML', note: 'Semantic & Accessible' },
      { name: 'CSS', note: 'Grid, Flexbox & Motion' },
      { name: 'React.js', note: 'Hooks, Router & Redux' },
      { name: 'Tailwind CSS', note: 'Design Systems' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description:
      'Modular server architecture, hardened session lifecycles, and resilient API design.',
    iconName: 'Server',
    items: [
      { name: 'Node.js', note: 'Async Runtime' },
      { name: 'Express.js', note: 'Middleware & Routing' },
      { name: 'REST APIs', note: 'Validation & Rate Limits' },
      { name: 'JWT & RBAC', note: 'httpOnly & Role Guards' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description:
      'Schema modeling, relational integrity, document indexing, and query latency tuning.',
    iconName: 'Database',
    items: [
      { name: 'MongoDB', note: 'Document Store' },
      { name: 'MySQL', note: 'Relational Modeling' },
      { name: 'Mongoose ODM', note: 'Schemas & Hooks' },
      { name: 'Query Optimization', note: 'Compound Indexes' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description:
      'Version control, API verification, cloud deployment primitives, and containerization.',
    iconName: 'Wrench',
    items: [
      { name: 'Git', note: 'Branching & Rebasing' },
      { name: 'GitHub', note: 'Collaboration & Repos' },
      { name: 'Postman', note: 'API Contract Testing' },
      { name: 'AWS', note: 'Cloud Fundamentals' },
      { name: 'Docker', note: 'Containerized Services' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    description:
      'Theoretical and architectural foundations powering scalable engineering decisions.',
    iconName: 'Cpu',
    items: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'DBMS' },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
      { name: 'System Design' },
    ],
  },
];

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Full-Stack',
  'Backend & Systems',
  'AI / ML',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'edumentor',
    number: '01',
    slug: 'edumentor',
    title: 'EduMentor — Confidence-Based EdTech Platform',
    shortTitle: 'EduMentor',
    tagline:
      'Multi-role learning & assessment ecosystem with Groq AI tutoring, adaptive quizzes, Redis/BullMQ queues, and real-time analytics.',
    category: 'Full-Stack',
    description:
      'Full-stack personalized education platform supporting Students, Teachers, Admins, and Parents across Classes 6–12 with 362 API route handlers, dynamic assessment engines, and asynchronous AI workflows.',
    overview:
      'EduMentor is an end-to-end learning and institutional management platform built to support multi-role academic workflows (Student, Teacher, Admin, Parent) across Classes 6–12. The backend exposes 362 Express 5 route handlers under /api/v1 backed by MongoDB with compound indexing, Redis caching, BullMQ background queues, Socket.io real-time events, and Groq AI (llama3-70b-8192) integration.',
    problemStatement:
      'Conventional educational portals treat students, teachers, admins, and parents as disconnected tools while struggling with rigid assessments and blocking synchronous AI tutor requests under concurrent usage.',
    solution:
      'Engineered a unified 4-role RBAC platform around a hierarchical curriculum graph (Course -> Chapter -> Topic -> Lesson), offloading heavy AI and notification workloads onto Redis + BullMQ queues while streaming live events via Socket.io.',
    technicalArchitecture: [
      'Modular Express 5 routers exposing 362 /api/v1 handlers protected by JWT + httpOnly refresh cookies and 4-role RBAC guards.',
      'Hierarchical Quiz & Exam engine linking courseRef, chapterRef, topicRef, and lessonRef with randomized questions, shuffled options, and negative marking.',
      'Containerized backend and frontend services via Dockerfiles and docker-compose alongside Prometheus monitoring (monitoring/prometheus.yml), Swagger docs, Winston logs, Sentry, and Jest/Vitest suites.',
    ],
    highlights: [
      '362 Express 5 route handlers under /api/v1 with JWT + httpOnly refresh cookies and 4-role RBAC (Student, Teacher, Admin, Parent).',
      'Hierarchical Quiz & Exam engine supporting randomized questions, shuffled options, and configurable negative marking.',
      'Redis + BullMQ background queues, Socket.io real-time updates, Groq AI (llama3-70b-8192) copilot with fallback, and Recharts analytics dashboards.',
    ],
    techStack: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Express 5',
      'Node.js',
      'MongoDB',
      'Mongoose',
      'Redis',
      'BullMQ',
      'Socket.io',
      'Groq AI',
      'Recharts',
      'Docker',
    ],
    githubUrl: 'https://github.com/Vansh5408/Edu-Mentor',
    liveUrl: null,
    previewType: 'edumentor',
    featured: true,
    metrics: [
      { label: 'API Handlers', value: '362 routes' },
      { label: 'RBAC Roles', value: '4 roles' },
      { label: 'AI Model', value: 'Llama 3 70B' },
    ],
    accentHex: '#4f6eff',
  },
  {
    id: 'library-management',
    number: '02',
    slug: 'library-management',
    title: 'AI-Powered Library Management System',
    shortTitle: 'Library Management',
    tagline:
      'TypeScript full-stack library system with 3-tier RBAC, circulation alerts, Google Books & Open Library integration, and NLP search.',
    category: 'Full-Stack',
    description:
      'Type-safe React 19 and Express platform supporting Admin, Librarian, and User workflows with digital PDF reading, circulation alerts, external catalog enrichment, and custom NLP query handling.',
    overview:
      'Designed as a type-safe full-stack library operations platform, this system manages catalog discovery, borrowing/return lifecycles, overdue tracking, reservations, and PDF document viewing. A custom aiService.ts layer powers natural-language catalog search, personalized book recommendations, and an interactive library assistant.',
    problemStatement:
      'Legacy library software lacks strict role separation, seamless external metadata lookup, digital PDF reading, and natural-language book discovery across large catalogs.',
    solution:
      'Built an end-to-end TypeScript React 19 + Express system featuring 3-tier RBAC, automated borrow/return/overdue/reservation state tracking, Google Books & Open Library API enrichment, integrated PDF viewing, and a custom aiService.ts NLP engine.',
    technicalArchitecture: [
      'End-to-end TypeScript codebase connecting a React 19 + Vite client and an Express API server with Multer file ingestion.',
      'Partitioned JSON storage layer isolating books, users, borrow records, and digital resources with JWT + bcrypt security.',
      'Custom aiService.ts layer implementing natural-language search matching, recommendation scoring, and an interactive assistant alongside Google Books & Open Library lookups.',
    ],
    highlights: [
      'Role-based access control (Admin, Librarian, User) backed by JWT + bcrypt authentication and partitioned JSON persistence.',
      'Complete circulation lifecycle with borrow/return tracking, overdue calculation, reservation queues, and Google Books & Open Library search.',
      'Custom TypeScript aiService.ts enabling smart NLP query matching, recommendation ranking, chatbot assistance, and PDF upload/viewer.',
    ],
    techStack: [
      'TypeScript',
      'React 19',
      'Vite',
      'Node.js',
      'Express',
      'Partitioned JSON Storage',
      'JWT',
      'bcrypt',
      'Multer',
    ],
    githubUrl: 'https://github.com/Vansh5408/Library-Management',
    liveUrl: null,
    previewType: 'library',
    featured: true,
    metrics: [
      { label: 'Type Safety', value: 'Full TS' },
      { label: 'RBAC Roles', value: '3 tiers' },
      { label: 'Catalog APIs', value: '2 sources' },
    ],
    accentHex: '#38bdf8',
  },
  {
    id: 'circuit-breaker',
    number: '03',
    slug: 'circuit-breaker',
    title: 'Circuit Breaker Pattern Implementation',
    shortTitle: 'Circuit Breaker',
    tagline:
      'Resilient distributed fault-tolerance middleware with MongoDB-persisted CLOSED / OPEN / HALF_OPEN state transitions and live telemetry.',
    category: 'Backend & Systems',
    description:
      'Production-inspired fault-tolerance implementation protecting downstream payment requests through a persistent three-state state machine, sliding-window failure tracking, and a real-time monitoring SPA.',
    overview:
      'Built to prevent cascading failures when external downstream dependencies degrade, this project implements a persistent Circuit Breaker pattern in Node.js and Express 5 backed by MongoDB. Circuit state survives process restarts and exposes administrative threshold controls, Prometheus-compatible metrics, and an interactive monitoring dashboard.',
    problemStatement:
      'When downstream payment or external HTTP dependencies stall or fail repeatedly, naive retries exhaust server threads/sockets and cause cascading outages across upstream services.',
    solution:
      'Implemented a MongoDB-persisted three-state Circuit Breaker (CLOSED, OPEN, HALF_OPEN) middleware around outbound Axios payment calls with sliding-window tracking, runtime threshold APIs, and Prometheus observability.',
    technicalArchitecture: [
      'Intercepts outbound Axios /payment requests and short-circuits immediately when OPEN to shed load during downstream outages.',
      'Configurable trip rules (5 consecutive failures or 50% failure rate in a 60s window), 30s open cooldown recovery, and 3 half-open probe requests before closing.',
      '12 REST & operational endpoints (/payment, /health/detailed, /admin/threshold, /metrics Prometheus) verified by 15/15 mongodb-memory-server tests.',
    ],
    highlights: [
      'Persistent CLOSED -> OPEN -> HALF_OPEN state machine stored in MongoDB with sliding-window (60s) failure tracking.',
      'Configurable trip thresholds (5 consecutive failures / 50% rate), 30s cooldown, and 3 half-open recovery probes.',
      '12 operational endpoints including Prometheus /metrics and runtime /admin controls verified by 15/15 passing tests.',
    ],
    techStack: [
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose',
      'Axios',
      'Prometheus Metrics',
      'JavaScript SPA',
    ],
    githubUrl: 'https://github.com/Vansh5408/Circuit_Breaker_Project',
    liveUrl: null,
    previewType: 'circuit-breaker',
    featured: true,
    metrics: [
      { label: 'State Machine', value: '3 states' },
      { label: 'Cooldown / Probes', value: '30s / 3' },
      { label: 'Test Suite', value: '15/15 passing' },
    ],
    accentHex: '#10b981',
  },
  {
    id: 'ai-careerforge',
    number: '04',
    slug: 'ai-careerforge',
    title: 'AI CareerForge — ATS Scorer & Interview Simulator',
    shortTitle: 'AI CareerForge',
    tagline:
      'Hybrid algorithmic ATS resume analyzer and AI-powered mock interview simulator with multi-dimensional scoring and analytics.',
    category: 'AI / ML',
    description:
      'Full-stack career readiness platform combining deterministic PDF parsing and weighted ATS scoring with OpenAI (gpt-4o-mini) structured feedback and an interactive interview evaluation engine.',
    overview:
      'AI CareerForge combines deterministic algorithmic analysis with LLM-guided coaching across 15 REST endpoints. Uploaded PDF resumes are parsed via Multer and pdf-parse, evaluated by a custom multi-factor ATS scorer, enriched with OpenAI gpt-4o-mini suggestions, and paired with role-based mock interviews tracked via Chart.js analytics.',
    problemStatement:
      'Pure LLM resume reviewers produce inconsistent, unexplainable scores and fail to measure candidate interview readiness across structured engineering dimensions.',
    solution:
      'Separated transparent weighted algorithmic ATS scoring (utils/atsScorer.js) from OpenAI gpt-4o-mini qualitative coaching, pairing resume diagnostics with a 5-metric mock interview simulator and Chart.js progress analytics.',
    technicalArchitecture: [
      'Weighted algorithmic ATS scorer (atsScorer.js): keyword match (40%), section structure (20%), action verbs (15%), formatting (15%), and density (10%).',
      '15 REST endpoints across /api/auth, /api/resume, and /api/interview secured with JWT, bcryptjs, helmet, and express-rate-limit.',
      'AI Interview Simulator evaluating responses across 5 dimensions (accuracy, clarity, confidence, completeness, depth) with Chart.js analytics.',
    ],
    highlights: [
      'Weighted algorithmic ATS scorer (40% keyword match, 20% structure, 15% action verbs, 15% formatting, 10% density).',
      'AI Interview Simulator evaluating accuracy, clarity, confidence, completeness, and depth with trend analytics.',
      '15 REST endpoints secured with JWT, bcryptjs, helmet, and express-rate-limit paired with React + Chart.js dashboards.',
    ],
    techStack: [
      'React 18',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'OpenAI API',
      'Multer',
      'pdf-parse',
      'JWT',
      'Chart.js',
    ],
    githubUrl: 'https://github.com/Vansh5408/AI_Resume_Analyser',
    liveUrl: null,
    previewType: 'careerforge',
    featured: false,
    metrics: [
      { label: 'REST Endpoints', value: '15 routes' },
      { label: 'ATS Weights', value: '5 factors' },
      { label: 'Interview Rubric', value: '5 metrics' },
    ],
    accentHex: '#6366f1',
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'icpc-regionalist',
    title: 'ICPC Regional Contest Finalist – IIIT Gwalior',
    organization: 'ICPC Regional Contest · IIIT Gwalior',
    metric: 'Regional Finalist',
    description:
      'Qualified and competed as a finalist at the ICPC Regional Contest hosted at IIIT Gwalior, solving complex algorithmic problems under strict time and memory constraints.',
    iconName: 'Trophy',
    url: null,
  },
  {
    id: 'pw-hackathon',
    title: 'PW National Hackathon Finalist',
    organization: 'RIFT Hackathon (PhysicsWallah)',
    metric: 'National Finalist',
    description:
      'Selected as a finalist at the RIFT National Hackathon by PhysicsWallah after rapid end-to-end engineering, architecture design, and live product pitching.',
    iconName: 'Award',
    url: null,
  },
  {
    id: 'leetcode-rating',
    title: 'LeetCode Contest Rating – 1620',
    organization: 'LeetCode Competitive Contests',
    metric: '1620 Rating',
    description:
      'Achieved a 1620 contest rating through consistent participation in weekly and biweekly timed algorithmic coding contests.',
    iconName: 'TrendingUp',
    url: 'https://leetcode.com/u/vansh1450',
  },
  {
    id: 'leetcode-500',
    title: '500+ Coding Problems Solved',
    organization: 'LeetCode',
    metric: '500+ Solved',
    description:
      'Surpassed the 300+ milestone and solved 500+ Easy, Medium, and Hard coding problems on LeetCode spanning Data Structures, Trees, Graphs, and Dynamic Programming.',
    iconName: 'CheckCircle2',
    url: 'https://leetcode.com/u/vansh1450',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'genai-cb-glau',
    title: 'Generative AI Training',
    issuer: 'Coding Blocks & GLA University',
    date: 'Jun–Jul 2025',
    description:
      'Intensive program covering Generative AI foundations, prompt engineering, and LLM application workflows.',
    url: null,
  },
  {
    id: 'hackerrank-ps',
    title: 'Problem Solving (Intermediate)',
    issuer: 'HackerRank',
    date: 'Verified Credential',
    description:
      'Certification validating intermediate algorithmic efficiency across data structures and problem-solving patterns.',
    url: 'https://www.hackerrank.com/profile/2315005408',
  },
  {
    id: 'datacamp-mongodb',
    title: 'Introduction to MongoDB',
    issuer: 'DataCamp',
    date: 'Verified Credential',
    description:
      'Document data modeling, aggregation pipelines, and querying MongoDB databases in Python.',
    url: null,
  },
];

export const JOURNEY_DATA: JourneyItem[] = [
  {
    id: 'journey-2023',
    period: '2023',
    title: 'Computer Science Foundations & B.Tech Entry',
    institution: 'GLA University, Mathura',
    summary:
      'Began B.Tech in Computer Science and Engineering. Built strong fundamentals in C, Java, Object-Oriented Programming, and core data structures.',
    highlights: [
      'Mastered memory basics, complexity analysis, and foundational linear/non-linear structures.',
      'Started structured coding practice across university coursework and online judges.',
    ],
  },
  {
    id: 'journey-2024-2025',
    period: '2024–2025',
    title: 'DSA Mastery, Competitive Contests & Full-Stack Engineering',
    institution: 'Competitive Programming & MERN Stack',
    summary:
      'Scaled algorithmic depth across trees, graphs, and dynamic programming while shipping full-stack MERN and TypeScript web applications.',
    highlights: [
      'Crossed 500+ LeetCode problems solved, earned a 1620 contest rating, and completed HackerRank Problem Solving (Intermediate).',
      'Engineered AI-Powered Library Management System (TypeScript + 3-tier RBAC + custom NLP search) and modular full-stack REST applications.',
    ],
  },
  {
    id: 'journey-2025-2026',
    period: '2025–2026',
    title: 'Resilient Backend Systems, Applied AI & National Finals',
    institution: 'Systems Architecture, Hackathons & ICPC',
    summary:
      'Focused on fault-tolerant backend architecture, vector retrieval pipelines, asynchronous queues, and competitive engineering stages.',
    highlights: [
      'Competed as ICPC Regional Contest Finalist (IIIT Gwalior) and PW National RIFT Hackathon Finalist.',
      'Completed Coding Blocks & GLA University Generative AI course; built EduMentor (362 routes, Redis/BullMQ), Circuit Breaker Pattern Implementation, and AI CareerForge.',
    ],
  },
  {
    id: 'journey-2026-2027',
    period: '2026–2027',
    title: 'Production Readiness & Software Engineering Roles',
    institution: 'System Design & Graduation Class of 2027',
    summary:
      'Refining distributed systems design, observability, containerization, and clean architecture ahead of full-time Software Engineering opportunities.',
    highlights: [
      'Deepening practical knowledge of System Design, Redis caching, Dockerized deployments, and automated test reliability.',
      'Actively seeking Software Development Engineer (SDE) and Full-Stack Engineering internships and new-grad roles.',
    ],
  },
];
