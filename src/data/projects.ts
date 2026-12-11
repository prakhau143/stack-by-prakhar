/**
 * All 22 projects — single source of truth for Work (featured), Archive,
 * the project modal, ECHO chatbot and JSON-LD.
 *
 * Evidence rules (verified 2026-12-10):
 *  - `summary` comes from Prakhar's previous portfolio (public_html/index.html)
 *    unless noted; `description`, `tech` and `features` come only from that site or
 *    from the project's own public GitHub README.
 *  - Every `github` / `live` URL returned HTTP 200 when checked. Links that returned
 *    404 (auto-dialer, kwikster285/ems, algorithmic-trading-strategy-backtrader,
 *    on-doc-zeta.vercel.app, web-analyzer-theta.vercel.app) are intentionally null.
 *  - `null` / empty values are hidden in the UI and listed in `gaps` for follow-up.
 */

export type Category =
  | 'AI / ML'
  | 'Full Stack'
  | 'Backend'
  | 'SaaS'
  | 'Automation'
  | 'Web'
  | 'Quant / Fintech'

export const categories: Category[] = [
  'AI / ML',
  'Full Stack',
  'Backend',
  'SaaS',
  'Automation',
  'Quant / Fintech',
  'Web',
]

export type Ownership =
  | { type: 'personal'; label: 'Personal Project'; context?: string }
  | { type: 'employer'; label: string; org: string; context: string }
  | { type: 'internship'; label: 'Internship Project'; org: string; context: string }

export type Project = {
  id: string
  title: string
  summary: string
  description: string | null
  features: string[]
  categories: Category[]
  tech: string[]
  image: { src: string; width: number; height: number; lowRes: boolean; illustrative: boolean }
  github: string | null
  live: string | null
  featured: boolean
  ownership: Ownership
  /** Missing information to collect — never rendered. */
  gaps: string[]
}

const img = (id: string, width = 1280, height = 720, lowRes = false, illustrative = false) => ({
  src: `/assets/projects/${id}.webp`,
  width,
  height,
  lowRes,
  illustrative,
})

const personal: Ownership = { type: 'personal', label: 'Personal Project' }

const CASE_STUDY_GAP = 'Case study (problem, decisions, scale, results)'

export const projects: Project[] = [
  // ───────────── Featured (Work fly-through) ─────────────
  {
    id: 'spendwise-ai',
    title: 'SpendWise AI',
    summary:
      'AI CFO assistant that audits company AI subscriptions and identifies unnecessary spending.',
    description:
      "A free CFO-style audit tool that reviews a company's AI subscriptions and shows where money is leaking. Built in 7 days (May 21–27, 2026). Lighthouse score 95.",
    features: [],
    categories: ['AI / ML', 'SaaS'],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'Groq', 'Resend', 'GitHub Actions', 'Vercel'],
    image: img('spendwise-ai'),
    github: 'https://github.com/prakhau143/ai_native',
    live: 'https://spendwise-ai-dun.vercel.app/',
    featured: true,
    ownership: {
      type: 'internship',
      label: 'Internship Project',
      org: 'Credex',
      context: 'Built for the Credex Web Development Intern Challenge (per the repository README).',
    },
    gaps: [CASE_STUDY_GAP],
  },
  {
    id: 'inventoryflow-pro',
    title: 'InventoryFlow Pro',
    summary:
      'Production SaaS with analytics dashboards, JWT auth, audit logs, CSV exports, Docker deployment and a FastAPI backend.',
    description: null,
    features: ['Analytics dashboards', 'JWT authentication', 'Audit logs', 'CSV exports', 'Docker deployment'],
    categories: ['SaaS', 'Backend', 'Full Stack'],
    tech: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'PostgreSQL', 'Alembic', 'React', 'Vite', 'Recharts', 'JWT', 'Docker', 'GitHub Actions'],
    image: img('inventoryflow-pro'),
    github: 'https://github.com/prakhau143/InventoryFlow-Pro',
    live: 'https://inventory-flow-pro.vercel.app/dashboard',
    featured: true,
    ownership: personal,
    gaps: [CASE_STUDY_GAP],
  },
  {
    id: 'ai-news-platform',
    title: 'AI News Platform',
    summary:
      'AI-powered news aggregation platform that collects, filters and presents trending technology updates with automated content workflows.',
    description: null,
    features: [],
    categories: ['AI / ML', 'Automation'],
    tech: [],
    image: img('ai-news-platform'),
    github: null,
    live: null,
    featured: true,
    ownership: personal,
    gaps: [
      CASE_STUDY_GAP,
      'Tech stack',
      'GitHub URL — previous site linked only the profile; candidate repos Ai_news / Ai_news_task are unconfirmed',
    ],
  },
  {
    id: 'binance-futures-bot',
    title: 'Binance Futures Bot',
    summary:
      'Production-grade Python CLI for placing and managing orders on Binance Futures Testnet (USDT-M).',
    description: null,
    features: [
      'Bracket orders',
      'Risk management',
      'SQLite order history',
      'Structured JSON logging with correlation IDs',
      '32 unit tests (validators, risk manager, order service)',
    ],
    categories: ['Automation', 'Backend', 'Quant / Fintech'],
    tech: ['Python', 'python-binance', 'Typer', 'SQLite', 'pytest'],
    image: img('binance-futures-bot', 1280, 720, false, true),
    github: 'https://github.com/prakhau143/Trading-bot-',
    live: null,
    featured: true,
    ownership: { type: 'personal', label: 'Personal Project', context: 'Built for a technical assignment (organisation not named in the repository).' },
    gaps: [CASE_STUDY_GAP, 'Real screenshot (current image is a stock photo)'],
  },
  {
    id: 'ai-auto-dialer',
    title: 'AI Auto Dialer',
    summary: 'AI-powered automated calling system with smart lead routing and voice interaction.',
    description: null,
    features: [],
    categories: ['AI / ML', 'Automation'],
    tech: [],
    image: img('ai-auto-dialer', 1280, 720, false, true),
    github: null,
    live: null,
    featured: true,
    ownership: personal,
    gaps: [CASE_STUDY_GAP, 'Tech stack', 'GitHub URL (github.com/prakhau143/auto-dialer returns 404)'],
  },
  {
    id: 'algorithmic-trading',
    title: 'Algorithmic Trading Strategy',
    summary:
      'EMA + RSI based AAPL strategy with walk-forward validation — Robustness 75.9 · 5.6% Return · 4.6% Max Drawdown.',
    description: null,
    features: ['EMA + RSI signals', 'Walk-forward validation'],
    categories: ['Quant / Fintech'],
    tech: ['Backtrader'],
    image: img('algorithmic-trading', 1280, 720, false, true),
    github: null,
    live: null,
    featured: true,
    ownership: personal,
    gaps: [
      CASE_STUDY_GAP,
      'GitHub URL (github.com/prakhau143/algorithmic-trading-strategy-backtrader returns 404)',
      'Real screenshot (current image is a stock photo)',
    ],
  },

  // ───────────── Archive ─────────────
  {
    id: 'kyc-verification',
    title: 'KYC Verification Platform',
    summary:
      'Production-ready KYC onboarding with reviewer queues, SLA monitoring, document verification workflows and strict state machine architecture.',
    description: null,
    features: ['Reviewer queues', 'SLA monitoring', 'Document verification workflows', 'State machine architecture'],
    categories: ['Backend', 'SaaS'],
    tech: [],
    image: img('kyc-verification', 275, 183, true, true),
    github: null,
    live: null,
    featured: false,
    ownership: personal,
    gaps: [CASE_STUDY_GAP, 'Tech stack', 'GitHub URL', 'High-resolution screenshot (current: 275×183 illustration)'],
  },
  {
    id: 'food-yum-yum',
    title: 'Food-YUm-YUm',
    summary:
      'Food delivery platform to streamline restaurant operations and enhance customer experience, built with React + Django.',
    description: null,
    features: [],
    categories: ['Full Stack'],
    tech: ['React', 'Django'],
    image: img('food-yum-yum', 796, 448),
    github: 'https://github.com/prakhau143/food-yum-yum',
    live: null,
    featured: false,
    ownership: personal,
    gaps: [],
  },
  {
    id: 'ai-kwikhire-test',
    title: 'AI KwikHire Test',
    summary: 'AI-based technical assessment platform with auto-evaluation and performance analytics.',
    description:
      'Django-based aptitude test management system with separate admin and candidate panels — test and question management (multiple choice, text and code questions), timed test taking and results analysis.',
    features: ['Admin & candidate panels', 'MCQ, text and code questions', 'Timed tests', 'Results analysis'],
    categories: ['Full Stack', 'AI / ML'],
    tech: ['Django'],
    image: img('ai-kwikhire-test'),
    github: 'https://github.com/prakhau143/aptitude-project',
    live: null,
    featured: false,
    ownership: personal, // verified: README shows no Kwikster association
    gaps: ['AI auto-evaluation is described on the previous site but not in the README — confirm'],
  },
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    summary: 'Full-stack system to manage employees, payroll, attendance and HR workflows.',
    description: null,
    features: ['Employee records', 'Payroll', 'Attendance', 'HR workflows'],
    categories: ['Full Stack'],
    tech: [],
    image: img('employee-management-system', 300, 168, true),
    github: null,
    live: null,
    featured: false,
    ownership: {
      type: 'employer',
      label: 'Kwikster Innovative Optimisations Pvt. Ltd.',
      org: 'Kwikster Innovative Optimisations Pvt. Ltd.',
      context:
        "Employer project built at Kwikster. The code lives in the company's repository (kwikster285/ems), which is not publicly accessible.",
    },
    gaps: ['Individual contribution', 'Tech stack', 'High-resolution screenshot (current: 300×168)'],
  },
  {
    id: 'ai-language-detection',
    title: 'AI Smart Language Detection',
    summary:
      'LangSense AI — detects English, Hindi and Hinglish text with a rule-based, multi-signal scoring engine, REST API and analytics dashboard.',
    description:
      'Uses a weighted scoring approach (Devanagari Unicode ratio, token-based English detection and Hinglish heuristics) instead of heavy ML models, so results stay fast and explainable. Includes detection history and an admin panel for managing Hinglish vocabulary. The README reports 92–95% accuracy.',
    features: ['English / Hindi / Hinglish detection', 'Confidence scoring', 'REST API', 'Analytics dashboard', 'Detection history', 'Admin-managed vocabulary'],
    categories: ['AI / ML', 'Backend'],
    tech: ['Django', 'Django REST Framework'],
    image: img('ai-language-detection', 224, 225, true, true),
    github: 'https://github.com/prakhau143/ashwam-be-ml-intern-Prakhar-Mittal',
    live: null,
    featured: false,
    ownership: {
      type: 'internship',
      label: 'Internship Project',
      org: 'Ashwam',
      context: 'Internship assignment for Ashwam (organisation name taken from the repository name).',
    },
    gaps: ['High-resolution screenshot (current: 224×225 illustration)'],
  },
  {
    id: 'ai-email-marketing',
    title: 'AI Email Marketing',
    summary: 'AI-driven email automation for personalised campaigns and smart analytics.',
    description: null,
    features: [],
    categories: ['AI / ML', 'Automation'],
    tech: ['Django', 'Jinja2', 'Bootstrap', 'ApexCharts', 'SQLite'],
    image: img('ai-email-marketing', 1002, 564),
    github: 'https://github.com/prakhau143/bulk-email',
    live: null,
    featured: false,
    ownership: personal,
    gaps: [],
  },
  {
    id: 'whatsapp-bulk-sender',
    title: 'WhatsApp Bulk Sender',
    summary: 'Automation tool to send personalised bulk WhatsApp messages efficiently at scale.',
    description: 'Sends WhatsApp messages from a CSV of contact numbers without saving the contacts first.',
    features: [],
    categories: ['Automation'],
    tech: ['Python', 'Selenium', 'pandas'],
    image: img('whatsapp-bulk-sender', 340, 191, true, true),
    github: 'https://github.com/prakhau143/whatsapp-message-bot',
    live: null,
    featured: false,
    ownership: personal,
    gaps: ['High-resolution screenshot (current: 340×191 promotional banner)'],
  },
  {
    id: 'website-analyzer',
    title: 'Website Analyzer',
    summary: 'Evaluates performance, SEO, structure and usability of any website from a single URL.',
    description: null,
    features: [],
    categories: ['Automation', 'Web'],
    tech: [],
    image: img('website-analyzer'),
    github: 'https://github.com/prakhau143/web-analyzer/tree/master/opinion_mining_app',
    live: null,
    featured: false,
    ownership: personal,
    gaps: ['Tech stack', 'Live URL (web-analyzer-theta.vercel.app returns 404)'],
  },
  {
    id: 'ecommerce-website',
    title: 'Ecommerce Website',
    summary: 'Full-featured e-commerce with product catalog, cart and secure checkout.',
    description: null,
    features: ['Product catalog', 'Cart', 'Checkout'],
    categories: ['Web'],
    tech: [],
    image: img('ecommerce-website'),
    github: 'https://github.com/prakhau143/Ecommerce-website-main',
    live: 'https://ecommerce-website-main-steel.vercel.app/',
    featured: false,
    ownership: personal,
    gaps: ['Tech stack'],
  },
  {
    id: 'jewellery-ecommerce',
    title: 'Jewellery Ecommerce Platform',
    summary: 'Premium jewellery store with cart, payment integration and admin dashboard.',
    description: null,
    features: ['Cart', 'Payment integration', 'Admin dashboard'],
    categories: ['Full Stack', 'Web'],
    tech: [],
    image: img('jewellery-ecommerce', 768, 459, false, true),
    github: 'https://github.com/prakhau143/Princesss',
    live: null,
    featured: false,
    ownership: personal,
    gaps: ['Tech stack', 'Real screenshot (current image is a promotional banner)'],
  },
  {
    id: 'on-doc',
    title: 'On-doc',
    summary:
      'Healthcare appointment system built with React.js, shadcn/ui and Tailwind CSS for seamless scheduling.',
    description: null,
    features: [],
    categories: ['Web'],
    tech: ['React', 'shadcn/ui', 'Tailwind CSS'],
    image: img('on-doc'),
    github: 'https://github.com/prakhau143/on-doc',
    live: null,
    featured: false,
    ownership: personal,
    gaps: ['Live URL (on-doc-zeta.vercel.app returns 404)'],
  },
  {
    id: 'spotify-podcast',
    title: 'Spotify Podcast',
    summary: 'Personalised podcast recommendations, trending shows, episode player and smart search.',
    description: 'Pixel-perfect implementation of a Figma design.',
    features: [],
    categories: ['Web'],
    tech: ['React', 'Vite', 'Styled Components'],
    image: img('spotify-podcast'),
    github: 'https://github.com/prakhau143/Spotify_podcast',
    live: 'https://prakhau143.github.io/Spotify_podcast/',
    featured: false,
    ownership: { type: 'personal', label: 'Personal Project', context: 'Built as a design assignment (per the repository README).' },
    gaps: [],
  },
  {
    id: 'four-in-a-row',
    title: '4 in a Row Game',
    summary: 'Interactive Connect-4 style browser game with dynamic win detection and animations.',
    description:
      'A 3D Connect-4 inspired strategy game (Three.js board) with a Go WebSocket backend running a depth-4 Minimax AI with alpha-beta pruning.',
    features: ['3D board', 'Minimax AI opponent (alpha-beta pruning)', 'WebSocket backend'],
    categories: ['Web', 'Full Stack'],
    tech: ['React', 'Vite', 'Three.js', 'Go', 'WebSocket'],
    image: img('four-in-a-row', 526, 296, true),
    github: 'https://github.com/prakhau143/4_in_row',
    live: 'https://4-in-row.vercel.app/',
    featured: false,
    ownership: personal,
    gaps: ['High-resolution screenshot (current: 526×296)'],
  },
  {
    id: 'corvo-coffee',
    title: 'Corvo Coffee Shop',
    summary: 'Responsive coffee shop site with smooth animations in HTML, CSS and JS.',
    description: null,
    features: [],
    categories: ['Web'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: img('corvo-coffee'),
    github: 'https://github.com/prakhau143/Corvo_coffee_house_website',
    live: 'https://coffee-website-main.vercel.app/',
    featured: false,
    ownership: personal,
    gaps: [],
  },
  {
    id: 'peds-play',
    title: 'PEds Play – Indoor Games',
    summary: 'Modern responsive website for an indoor playground center with interactive sports features.',
    description: null,
    features: [],
    categories: ['Web'],
    tech: ['HTML', 'CSS', 'JavaScript', 'AOS', 'Google Maps API'],
    image: img('peds-play'),
    github: 'https://github.com/prakhau143/indoor-games',
    live: 'https://indoor-games.vercel.app/',
    featured: false,
    ownership: personal,
    gaps: [],
  },
  {
    id: 'yoga-meditation',
    title: 'Yoga & Meditation Website',
    summary: 'Wellness platform with yoga guides, meditation practices and class scheduling.',
    description: null,
    features: [],
    categories: ['Web'],
    tech: ['React', 'Vite', 'Bootstrap', 'Sass'],
    image: img('yoga-meditation'),
    github: 'https://github.com/prakhau143/yoga-project',
    live: 'https://yoga-project-mu.vercel.app/',
    featured: false,
    ownership: personal,
    gaps: [],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const archiveProjects = projects.filter((p) => !p.featured)

// Build-time integrity checks — fail the build rather than ship bad data.
{
  const ids = new Set<string>()
  for (const p of projects) {
    if (ids.has(p.id)) throw new Error(`Duplicate project id: ${p.id}`)
    ids.add(p.id)
    if (!p.ownership?.label) throw new Error(`Missing ownership for ${p.id}`)
  }
  if (projects.length !== 22) throw new Error(`Expected 22 projects, found ${projects.length}`)
  if (featuredProjects.length !== 6) throw new Error(`Expected 6 featured projects, found ${featuredProjects.length}`)
}
