export interface ProfileLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  resume: string;
  email: string;
}

export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  handle: string;
  domain: string;
  email: string;
  role: string;
  rotatingRoles: string[];
  tagline: string;
  availability: string;
  location: string;
  currentRole: string;
  currentOrg: string;
  education: string;
  githubUsername: string;
  aboutBullets: string[];
  links: ProfileLinks;
}

export interface ProjectItem {
  id: string;
  index: string;
  period: string;
  year: string;
  title: string;
  domain: string;
  summary: string;
  metricBadge: string;
  bullets: string[];
  stack: string[];
  demoUrl: string;
  demoDisplay: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface JourneyItem {
  id: string;
  date: string;
  role: string;
  org: string;
  location: string;
  mode: string;
  current?: boolean;
  impact: string;
  bullets: string[];
  skills: string[];
}

export interface OfferingItem {
  id: string;
  num: string;
  title: string;
  description: string;
}

export type StackFilterKey = 'all' | 'languages' | 'ai' | 'backend' | 'infra';

export interface StackGroup {
  id: string;
  num: string;
  filterKey: Exclude<StackFilterKey, 'all'>;
  label: string;
  items: string[];
}

export interface AmbientTrack {
  title: string;
  shortTitle: string;
  subtitle: string;
  spotifyUrl: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const PROFILE: ProfileData = {
  name: 'Vaishnav Verma',
  firstName: 'Vaishnav',
  lastName: 'Verma',
  initials: 'VV',
  handle: 'vv@folio',
  domain: 'vermavaishnav70.me',
  email: 'vaishnav.v23csai@nst.rishihood.edu.in',
  role: 'AI Systems & Full-Stack Engineer.',
  rotatingRoles: [
    'AI Systems & Full-Stack Engineer.',
    'Low-Latency Voice & Agent Builder.',
    'Ex-SWE Intern @ Zoomcar.',
  ],
  tagline:
    'I engineer low-latency AI systems, resilient backends, and fast web interfaces built to hold up under load.',
  availability: 'Open to SWE & AI Engineer roles',
  location: 'Bengaluru / Delhi NCR, India',
  currentRole: 'Ex-SWE Intern @ Zoomcar',
  currentOrg: 'Zoomcar',
  education: "B.Tech CS & AI '27 · Newton School of Technology",
  githubUsername: 'vermavaishnav70',
  aboutBullets: [
    'Systems & AI engineer focused on sub-second voice pipelines, multi-agent orchestration, and resilient multi-tenant backends.',
    'Previously Software Developer Intern at Zoomcar (Bangalore), shipping real-time availability APIs across 30+ cities and cutting booking load times by 15%.',
    'Ranked Top 500 out of 32,000+ teams in Amazon ML Challenge 2026 (98.3% macro F0.5) and pursuing B.Tech CS & AI (8.43 CGPA).',
  ],
  links: {
    github: 'https://github.com/vermavaishnav70',
    linkedin: 'https://www.linkedin.com/in/vermavaishnav70',
    leetcode: 'https://leetcode.com/u/vermavaishnav70',
    resume: '#contact',
    email: 'mailto:vaishnav.v23csai@nst.rishihood.edu.in',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'voice-gateway',
    index: '01',
    period: '2026',
    year: '2026',
    title: 'Real-Time Voice Gateway & Agent SDK',
    domain: 'WebRTC · Voice AI',
    summary:
      'Model-agnostic cascade & speech-to-speech voice gateway with 74% lower median end-to-end latency.',
    metricBadge: '627.5ms E2E (-74%)',
    bullets: [
      'Cut median end-to-end latency 74% (2,416ms → 627.5ms) via per-stage tracing, TURN relay, and trickle ICE.',
      'Secured multi-tenant APIs with scoped keys, OAuth, PostgreSQL row-level security, and CSRF protection.',
      'Load-tested 10 concurrent sessions completing all 50 conversation turns with zero errors.',
    ],
    stack: ['Python SDK', 'WebRTC', 'Trickle ICE', 'PostgreSQL RLS', 'OpenTelemetry'],
    demoUrl: 'https://voice-gateway-demo.vermavaishnav70.me',
    demoDisplay: 'voice-gateway-demo.vermavaishnav70.me',
    liveUrl: 'https://voice-gateway-demo.vermavaishnav70.me',
    githubUrl: 'https://github.com/vermavaishnav70',
  },
  {
    id: 'interview-platform',
    index: '02',
    period: '2026',
    year: '2026',
    title: 'Multi-Agent Interview Platform',
    domain: 'FastAPI · Multi-Tenant',
    summary:
      'Multi-tenant AI interview platform with voice/text rounds, hybrid rubric scoring, and injection guards.',
    metricBadge: 'Hybrid Scoring',
    bullets: [
      'Built multi-tenant voice and text interview rounds with automated resume-to-JD matching and structured scorecards.',
      'Added hybrid LLM + deterministic rubric scoring and a prompt-injection guard catching manipulative answers.',
      'Scaled FastAPI with PostgreSQL, Alembic, Redis sliding-window rate limits, OpenTelemetry, Docker, and CI.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'Alembic', 'Redis', 'OpenTelemetry', 'Docker'],
    demoUrl: 'https://interview-ai-demo.vermavaishnav70.me',
    demoDisplay: 'interview-ai-demo.vermavaishnav70.me',
    liveUrl: 'https://interview-ai-demo.vermavaishnav70.me',
    githubUrl: 'https://github.com/vermavaishnav70',
  },
  {
    id: 'ghumo-ai',
    index: '03',
    period: '2025',
    year: '2025',
    title: 'Ghumo-AI Travel Planner',
    domain: 'LangGraph · Guardrails',
    summary:
      '10-node LangGraph travel agent with 4-layer safety guardrails and 16/16 offline evals.',
    metricBadge: '96 pytest · 16/16 evals',
    bullets: [
      'Built a 10-node LangGraph agent with tool calling, Gemini → Groq routing, and human-in-the-loop booking approval.',
      'Engineered 4-layer guardrails covering PII redaction, prompt injection, SSRF defense, and deterministic cost checks.',
      'Shipped 31 FastAPI endpoints with PostgreSQL RLS, Redis circuit-breaker caching, 96 pytest tests, and 16/16 offline evals.',
    ],
    stack: ['LangGraph', 'FastAPI', 'PostgreSQL RLS', 'Redis', 'Guardrails', 'pytest'],
    demoUrl: 'https://ghumo-ai-demo.vermavaishnav70.me',
    demoDisplay: 'ghumo-ai-demo.vermavaishnav70.me',
    liveUrl: 'https://ghumo-ai-demo.vermavaishnav70.me',
    githubUrl: 'https://github.com/vermavaishnav70',
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    id: 'zoomcar-swe',
    date: 'Jan 2025 — Jul 2025',
    role: 'Software Developer Intern',
    org: 'Zoomcar',
    location: 'Bangalore, India',
    mode: 'On-site',
    impact:
      'Built real-time vehicle availability APIs across 30+ cities and cut booking page-load time by 15%.',
    bullets: [
      'Designed REST APIs powering real-time vehicle availability flows across 30+ cities.',
      'Shipped 10+ reusable Vue.js Composition API components and cut booking page-load time by 15%.',
      'Built the Host (web & mweb) experiences and SEO-optimized Cabs landing pages.',
    ],
    skills: ['Vue.js', 'REST APIs', 'TypeScript', 'Web Performance', 'SEO'],
  },
  {
    id: 'amazon-ml-2026',
    date: '2026',
    role: 'Top 500 / 32,000+ Teams',
    org: 'Amazon ML Challenge 2026',
    location: 'India',
    mode: 'Competition',
    impact:
      'Achieved a 98.3% macro F0.5 score competing against 32K+ engineering teams nationwide.',
    bullets: [
      'Ranked in the top 1.5% nationwide out of 32,000+ participating teams.',
      'Engineered feature pipelines and precision-weighted ensembles hitting 98.3% macro F0.5.',
    ],
    skills: ['Python', 'Machine Learning', 'Ensembling', 'Evaluation'],
  },
  {
    id: 'deeplearning-rag',
    date: 'Oct 2026',
    role: 'Retrieval Augmented Generation (RAG)',
    org: 'DeepLearning.AI',
    location: 'Online',
    mode: 'Certification',
    impact:
      'Production retrieval architectures, hybrid search, grounding, and automated evaluation loops.',
    bullets: [
      'Covered hybrid dense/sparse retrieval, reranking, citation grounding, and offline eval harnesses.',
    ],
    skills: ['RAG', 'Hybrid Search', 'LLM Evals', 'Vector DBs'],
  },
  {
    id: 'nst-btech',
    date: '2023 — 2027',
    role: 'B.Tech Computer Science & AI',
    org: 'Newton School of Technology',
    location: 'Rishihood University',
    mode: '8.43 CGPA',
    current: true,
    impact:
      'Pursuing B.Tech in CS & AI with active open-source contributions and systems engineering focus.',
    bullets: [
      'Maintaining 8.43 CGPA across systems, algorithms, databases, and applied AI coursework.',
      'Active open-source contributor with multiple merged PRs shipping production features and fixes.',
    ],
    skills: ['CS & AI', 'Systems', 'Open Source', 'Algorithms'],
  },
];

export const OFFERINGS: OfferingItem[] = [
  {
    id: 'ai-voice',
    num: '01',
    title: 'AI Voice & Agent Systems',
    description:
      'Sub-second WebRTC voice pipelines, LangGraph multi-agent orchestration, and safety guardrails.',
  },
  {
    id: 'backend-apis',
    num: '02',
    title: 'Full-Stack Product Engineering',
    description:
      'Multi-tenant FastAPI & Node.js APIs paired with snappy React & Vue interfaces and PostgreSQL RLS.',
  },
  {
    id: 'rag-pipelines',
    num: '03',
    title: 'RAG & LLM Evaluation Pipelines',
    description:
      'Grounded retrieval architectures, Redis circuit-breaking, OpenTelemetry tracing, and offline evals.',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'languages',
    num: '01',
    filterKey: 'languages',
    label: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    id: 'ai-agents',
    num: '02',
    filterKey: 'ai',
    label: 'AI / Agents',
    items: ['LangGraph', 'RAG', 'GenAI', 'Machine Learning', 'OpenCV'],
  },
  {
    id: 'web-backend',
    num: '03',
    filterKey: 'backend',
    label: 'Backend & Realtime',
    items: ['FastAPI', 'Node.js', 'WebRTC', 'PostgreSQL', 'Redis', 'Prisma'],
  },
  {
    id: 'frontend-infra',
    num: '04',
    filterKey: 'infra',
    label: 'Frontend & Infra',
    items: ['React', 'Vue.js', 'AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'OpenTelemetry'],
  },
];

export const AMBIENT_TRACK: AmbientTrack = {
  title: 'Midnight Rain · Calm Study',
  shortTitle: 'Midnight Rain',
  subtitle: 'Ambient Lo-Fi · Spotify',
  spotifyUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX8Uebhn9wzrS',
};
