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
  title: 'Software Engineer & Full-Stack Developer',
  headline: 'Engineering fault-tolerant backends, scalable APIs, and calm web interfaces.',
  subheadline: 'Computer Science undergraduate at GLA University, Mathura · Class of 2027',
  bio: 'B.Tech Computer Science Engineering undergraduate at GLA University, Mathura (2023–2027), building resilient backend architectures, full-stack web applications, and applied AI tools.',
  cyclingRoles: [
    'Software Engineer',
    'Full-Stack Developer',
    'Problem Solver',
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
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'achievements', label: 'Recognition' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_DATA: AboutData = {
  heading: 'About me.',
  summary:
    'I’m a B.Tech CSE student at GLA University (2023–2027), building full-stack products and fault-tolerant backends.',
  paragraphs: [
    'I focus on REST APIs, Redis queues, MongoDB indexing, and clean React interfaces.',
  ],
  cards: [
    {
      id: 'education',
      title: 'Education',
      subtitle: 'GLA University, Mathura · 2023–2027',
      badge: '7.62 / 10',
      description: 'B.Tech CSE, GLA University (2023–2027) · CGPA 7.62/10.',
      iconName: 'GraduationCap',
    },
    {
      id: 'fullstack-backend',
      title: 'Backend & Full-Stack',
      subtitle: 'Node.js, Express, MongoDB, React & TypeScript',
      badge: 'Systems',
      description: 'Node.js, Express, MongoDB, Redis, React, and TypeScript.',
      iconName: 'Server',
    },
    {
      id: 'dsa-cp',
      title: 'DSA & Contests',
      subtitle: '500+ LeetCode · 1620 Rating',
      badge: 'ICPC Finalist',
      description: '500+ LeetCode solved, 1620 rating, ICPC Regional Finalist.',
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
      'Multi-role EdTech platform with AI tutoring, adaptive quizzes, and Redis/BullMQ queues.',
    category: 'Full-Stack',
    description:
      'Multi-role EdTech platform with AI tutoring, adaptive quizzes, and async queues.',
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
    accentHex: '#9b351e',
  },
  {
    id: 'library-management',
    number: '02',
    slug: 'library-management',
    title: 'AI-Powered Library Management System',
    shortTitle: 'Library Management',
    tagline:
      'TypeScript library system with 3-tier RBAC, PDF viewing, and NLP catalog search.',
    category: 'Full-Stack',
    description:
      'TypeScript library system with RBAC, PDF viewing, and NLP catalog search.',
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
    accentHex: '#1f4e5f',
  },
  {
    id: 'circuit-breaker',
    number: '03',
    slug: 'circuit-breaker',
    title: 'Circuit Breaker Pattern Implementation',
    shortTitle: 'Circuit Breaker',
    tagline:
      'MongoDB-persisted fault-tolerance middleware preventing cascading payment outages.',
    category: 'Backend & Systems',
    description:
      'MongoDB-persisted fault-tolerance middleware preventing cascading payment outages.',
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
    accentHex: '#1c4d3e',
  },
  {
    id: 'ai-careerforge',
    number: '04',
    slug: 'ai-careerforge',
    title: 'AI CareerForge — ATS Scorer & Interview Simulator',
    shortTitle: 'AI CareerForge',
    tagline:
      'Weighted ATS resume analyzer paired with a structured mock-interview simulator.',
    category: 'AI / ML',
    description:
      'Weighted ATS resume analyzer paired with a structured mock-interview simulator.',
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
    accentHex: '#5c4328',
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'icpc-regionalist',
    title: 'ICPC Regional Finalist',
    organization: 'IIIT Gwalior',
    metric: 'Regional Finalist',
    description: 'Competed at IIIT Gwalior on timed algorithmic problems.',
    iconName: 'Trophy',
    url: null,
  },
  {
    id: 'pw-hackathon',
    title: 'PW RIFT Hackathon Finalist',
    organization: 'PhysicsWallah',
    metric: 'National Finalist',
    description: 'Built and pitched an end-to-end prototype in the finals.',
    iconName: 'Award',
    url: null,
  },
  {
    id: 'leetcode-rating',
    title: 'LeetCode Contest Rating',
    organization: 'LeetCode',
    metric: '1620 Rating',
    description: 'Earned across weekly and biweekly rated contests.',
    iconName: 'TrendingUp',
    url: 'https://leetcode.com/u/vansh1450',
  },
  {
    id: 'leetcode-500',
    title: '500+ Problems Solved',
    organization: 'LeetCode',
    metric: '500+ Solved',
    description: 'Trees, graphs, dynamic programming, and greedy problems.',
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
    description: 'LLM workflows and prompt engineering.',
    url: null,
  },
  {
    id: 'hackerrank-ps',
    title: 'Problem Solving (Intermediate)',
    issuer: 'HackerRank',
    date: 'Verified',
    description: 'Intermediate data structures and algorithms.',
    url: 'https://www.hackerrank.com/profile/2315005408',
  },
  {
    id: 'datacamp-mongodb',
    title: 'Introduction to MongoDB',
    issuer: 'DataCamp',
    date: 'Verified',
    description: 'Document modeling and querying.',
    url: null,
  },
];

export const JOURNEY_DATA: JourneyItem[] = [
  {
    id: 'journey-2023',
    period: '2023',
    title: 'CS Foundations',
    institution: 'GLA University, Mathura',
    summary: 'Started B.Tech CSE. Focused on C, Java, OOP, and core data structures.',
    highlights: [],
  },
  {
    id: 'journey-2024-2025',
    period: '2024–2025',
    title: 'DSA & Full-Stack Builds',
    institution: 'MERN & TypeScript',
    summary: 'Solved 500+ LeetCode problems (1620 rating) and built the TypeScript Library system.',
    highlights: [],
  },
  {
    id: 'journey-2025-2026',
    period: '2025–2026',
    title: 'Backend Systems & Finals',
    institution: 'ICPC & Hackathons',
    summary: 'ICPC Regional and PW RIFT finalist. Shipped EduMentor, Circuit Breaker, and AI CareerForge.',
    highlights: [],
  },
  {
    id: 'journey-2026-2027',
    period: '2026–2027',
    title: 'Production & SDE Roles',
    institution: 'Class of 2027',
    summary: 'Deepening system design, Redis, and Docker while seeking SDE and full-stack roles.',
    highlights: [],
  },
];
