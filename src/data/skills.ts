/**
 * Skills and technology experience.
 * Sources: public_html/index.html — devicon grid (#tech-skills), Technology Matrix,
 * Skill Evolution Timeline and the arena arrays BD=[...] / FD=[...].
 * Docker, LangChain and Groq durations are explicitly confirmed by Prakhar (2 yrs each)
 * and override the older conflicting Docker value.
 * `exp: null` means no duration is documented — the UI shows it without a number.
 */

export type Skill = { name: string; exp: string | null }

/** Documented durations — the only place years are defined. */
export const years: Record<string, string> = {
  Python: '5 yrs',
  Django: '3 yrs',
  FastAPI: '2 yrs',
  PostgreSQL: '3 yrs',
  Redis: '2 yrs',
  Docker: '2 yrs', // confirmed
  Linux: '4 yrs',
  AWS: '2 yrs',
  Nginx: '2 yrs',
  Git: '5 yrs',
  'CI/CD': '2 yrs',
  React: '3 yrs',
  'Next.js': '2 yrs',
  TypeScript: '3 yrs',
  Redux: '2 yrs',
  'Tailwind CSS': '3 yrs',
  'Three.js': '1 yr',
  GraphQL: '1 yr',
  Vite: '2 yrs',
  HTML: '5 yrs',
  CSS: '5 yrs',
  LangChain: '2 yrs', // confirmed
  Groq: '2 yrs', // confirmed
}

const exp = (name: string) => years[name] ?? null

/**
 * "The Stack" pitch — a 9-a-side match between two kit-inspired tech squads.
 * Formation 1-3-3-2 for both sides (1 GK · 3 DEF · 3 MID · 2 ST = 9).
 * Home attacks left → right, away mirrors it. Every one of the 38 skills that
 * used to live on the pitch + bench is placed exactly once: 18 starters,
 * 10 substitutes (5 per side, numbered 10–14) and the rest in the toolkit.
 */
export type Role = 'GK' | 'DEF' | 'MID' | 'ST' | 'SUB'
export type Player = { n: number; t: string; role: Role; note: string; exp: string | null }
export type Team = {
  id: 'home' | 'away'
  name: string
  short: string
  kit: string
  starters: Player[]
  subs: Player[]
}

const p = (n: number, t: string, role: Role, note: string): Player => ({ n, t, role, note, exp: exp(t) })

export const teams: Team[] = [
  {
    id: 'home',
    name: 'Python Whites',
    short: 'PYW',
    kit: 'White shirt · navy shorts · gold trim',
    starters: [
      p(1, 'Python', 'GK', 'last line of defence — the language everything else stands on'),
      p(2, 'Django', 'DEF', 'production SaaS — DRF, JWT, ORM, state machines'),
      p(3, 'FastAPI', 'DEF', 'async REST — Pydantic, SQLAlchemy'),
      p(4, 'PostgreSQL', 'DEF', 'relational anchor'),
      p(5, 'Redis', 'MID', 'caching & queues'),
      p(6, 'Docker', 'MID', 'holding mid — ships anywhere'),
      p(7, 'AWS', 'MID', 'cloud infrastructure'),
      p(8, 'LangChain', 'ST', 'AI striker — agents, RAG, LLM pipelines'),
      p(9, 'Groq', 'ST', 'instant inference'),
    ],
    subs: [
      p(10, 'OpenAI', 'SUB', 'LLM APIs'),
      p(11, 'PyTorch', 'SUB', 'deep learning'),
      p(12, 'TensorFlow', 'SUB', 'machine learning models'),
      p(13, 'Flask', 'SUB', 'lightweight Python APIs'),
      p(14, 'MongoDB', 'SUB', 'document database'),
    ],
  },
  {
    id: 'away',
    name: 'Stack Stripes',
    short: 'STK',
    kit: 'Blue & red stripes · navy shorts',
    starters: [
      p(1, 'Linux', 'GK', 'servers, shells & deployments'),
      p(2, 'Nginx', 'DEF', 'reverse proxy & serving'),
      p(3, 'CI/CD', 'DEF', 'automated build & deploy pipelines'),
      p(4, 'Git', 'DEF', 'version control on every project'),
      p(5, 'Redux', 'MID', 'state management'),
      p(6, 'Tailwind CSS', 'MID', 'rapid styling'),
      p(7, 'TypeScript', 'MID', 'type-safe front line'),
      p(8, 'React', 'ST', 'primary weapon on the front'),
      p(9, 'Next.js', 'ST', 'the playmaker up top'),
    ],
    subs: [
      p(10, 'Three.js', 'SUB', 'WebGL & 3D'),
      p(11, 'GraphQL', 'SUB', 'typed API queries'),
      p(12, 'Vite', 'SUB', 'frontend build tooling'),
      p(13, 'Node.js', 'SUB', 'JavaScript on the server'),
      p(14, 'Kubernetes', 'SUB', 'container orchestration'),
    ],
  },
]

/** Remaining skills — preserved in the toolkit row under the pitch. */
export const toolkit: Skill[] = [
  'Express', 'Java', 'Spring Boot', 'MySQL', 'SQLite', 'Firebase', 'HTML', 'CSS', 'Angular', 'Figma',
].map((name) => ({ name, exp: exp(name) }))

/**
 * The captain collection — every toolkit skill gets one captain (01–10), derived
 * from `toolkit` so the two can never drift apart.
 *
 * Fan-tribute artwork: ten of the most successful Champions League clubs, drawn in
 * their 2026–27 home-kit colours/patterns with a stylised portrait of each club's
 * 2026–27 captain. Crests are simple monogram shields (no official crests, sponsor
 * or kit-maker logos). Not affiliated with or endorsed by UEFA, any club or player.
 * Captains and kit details were checked against press reports in Dec 2026.
 */
export type Hair = 'crop' | 'buzz' | 'afro' | 'slick' | 'bun' | 'headband' | 'sidepart' | 'quiff' | 'twists' | 'bald'
export type Facial = 'none' | 'stubble' | 'beard' | 'moustache' | 'goatee'
export type KitPattern = 'solid' | 'stripes' | 'sleeves' | 'band' | 'chevron' | 'panels' | 'gradient' | 'geo' | 'lattice' | 'diamond'
export type Collar = 'crew' | 'v' | 'polo'
export type Captain = {
  n: number
  t: string
  exp: string | null
  note: string
  club: { name: string; short: string; captain: string; known: string }
  kit: {
    pattern: KitPattern
    c1: string
    c2: string
    c3?: string
    trim: string
    ink: string
    inkStroke?: string
    collar: Collar
    collarColor?: string
    stripeW?: number
    bandW?: number
    shoulder?: string
  }
  look: { skin: string; hair: Hair; hairColor: string; facial: Facial }
}

const CAPTAIN_STYLE: Omit<Captain, 'n' | 't' | 'exp'>[] = [
  // white, dark-green collar & cuffs, pink shoulder accents, crown-diamond tonal pattern
  { note: 'Node.js web framework', club: { name: 'Real Madrid', short: 'RM', captain: 'Federico Valverde', known: 'Valverde' },
    kit: { pattern: 'diamond', c1: '#f7f6f1', c2: '#e6e2d6', trim: '#0f5a3c', ink: '#0f5a3c', collar: 'crew', shoulder: '#e86a9c' },
    look: { skin: '#e8b48f', hair: 'sidepart', hairColor: '#3b2a1e', facial: 'stubble' } },
  // blaugrana stripes, dark-blue accents
  { note: 'typed JVM language', club: { name: 'FC Barcelona', short: 'FCB', captain: 'Raphinha', known: 'Raphinha' },
    kit: { pattern: 'stripes', c1: '#1d4ca0', c2: '#a3123a', stripeW: 10, trim: '#0b1f4a', ink: '#f5c242', inkStroke: '#0b1f4a', collar: 'crew' },
    look: { skin: '#c99068', hair: 'crop', hairColor: '#1d1512', facial: 'goatee' } },
  // red body, white sleeves
  { note: 'Java service framework', club: { name: 'Arsenal', short: 'AFC', captain: 'Martin Ødegaard', known: 'Ødegaard' },
    kit: { pattern: 'sleeves', c1: '#db0007', c2: '#ffffff', trim: '#ffffff', ink: '#ffffff', inkStroke: '#7d0005', collar: 'crew' },
    look: { skin: '#f0c9a8', hair: 'slick', hairColor: '#7a5636', facial: 'none' } },
  // sky-blue gradient, darker at the shoulders, fading to white at the hem
  { note: 'relational database', club: { name: 'Manchester City', short: 'MCFC', captain: 'Rúben Dias', known: 'Rúben Dias' },
    kit: { pattern: 'gradient', c1: '#9fd0f1', c2: '#5fa8dc', c3: '#f1f8fd', trim: '#1c2c5b', ink: '#1c2c5b', collar: 'crew' },
    look: { skin: '#d9a682', hair: 'crop', hairColor: '#1a120d', facial: 'beard' } },
  // deep red, geometric all-over graphic, white details
  { note: 'embedded SQL database', club: { name: 'Liverpool', short: 'LFC', captain: 'Virgil van Dijk', known: 'Van Dijk' },
    kit: { pattern: 'geo', c1: '#c8102e', c2: '#a50c25', trim: '#ffffff', ink: '#ffffff', inkStroke: '#6e0817', collar: 'crew' },
    look: { skin: '#6e4630', hair: 'buzz', hairColor: '#120c0a', facial: 'beard' } },
  // black-and-white stripes, white fold-over polo collar, gold detailing
  { note: 'backend-as-a-service', club: { name: 'Juventus', short: 'JUV', captain: 'Manuel Locatelli', known: 'Locatelli' },
    kit: { pattern: 'stripes', c1: '#f6f6f4', c2: '#121212', stripeW: 10, trim: '#c9a227', collarColor: '#f6f6f4', ink: '#d6b24a', inkStroke: '#121212', collar: 'polo' },
    look: { skin: '#e0ae86', hair: 'quiff', hairColor: '#2a1c14', facial: 'beard' } },
  // thick red-and-black stripes
  { note: 'semantic markup', club: { name: 'AC Milan', short: 'ACM', captain: 'Mike Maignan', known: 'Maignan' },
    kit: { pattern: 'stripes', c1: '#d4001f', c2: '#111111', stripeW: 13, trim: '#111111', ink: '#ffffff', inkStroke: '#111111', collar: 'crew' },
    look: { skin: '#4a2e21', hair: 'buzz', hairColor: '#0e0a08', facial: 'beard' } },
  // yellow with a tonal steel-lattice pattern, black trim
  { note: 'layout & styling', club: { name: 'Borussia Dortmund', short: 'BVB', captain: 'Emre Can', known: 'Emre Can' },
    kit: { pattern: 'lattice', c1: '#fde100', c2: '#c9a800', trim: '#111111', ink: '#111111', collar: 'crew' },
    look: { skin: '#d8a47e', hair: 'slick', hairColor: '#1d1410', facial: 'beard' } },
  // black-and-blue stripes, collar, gold detailing
  { note: 'TypeScript web framework', club: { name: 'Inter', short: 'INT', captain: 'Lautaro Martínez', known: 'Lautaro' },
    kit: { pattern: 'stripes', c1: '#0a49c1', c2: '#0c0c0c', stripeW: 10, trim: '#c9a227', collarColor: '#0c0c0c', ink: '#ffffff', inkStroke: '#0c0c0c', collar: 'polo' },
    look: { skin: '#d29f78', hair: 'sidepart', hairColor: '#1a120d', facial: 'beard' } },
  // navy, widened central red stripe edged in white (front and back)
  { note: 'interface design', club: { name: 'Paris Saint-Germain', short: 'PSG', captain: 'Marquinhos', known: 'Marquinhos' },
    kit: { pattern: 'band', c1: '#0e1a3d', c2: '#da291c', c3: '#ffffff', bandW: 28, trim: '#ffffff', ink: '#ffffff', inkStroke: '#0e1a3d', collar: 'crew' },
    look: { skin: '#c8946c', hair: 'crop', hairColor: '#1a120d', facial: 'stubble' } },
]

export const captains: Captain[] = toolkit.map((s, i) => ({ n: i + 1, t: s.name, exp: s.exp, ...CAPTAIN_STYLE[i] }))

/** Grouped capability rows for the About section. */
export const capabilities = [
  { k: 'Languages', v: ['Python', 'JavaScript', 'TypeScript', 'Java'] },
  { k: 'Backend', v: ['Django', 'DRF', 'FastAPI', 'Flask', 'Node.js', 'Express'] },
  { k: 'APIs & Auth', v: ['REST', 'GraphQL', 'JWT'] },
  { k: 'Frontend', v: ['React', 'Next.js', 'Redux', 'Tailwind CSS', 'Three.js'] },
  { k: 'Data', v: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'SQLite'] },
  { k: 'Cloud & DevOps', v: ['Docker', 'AWS', 'Nginx', 'Kubernetes', 'GitHub Actions', 'Linux'] },
  { k: 'AI / ML', v: ['LangChain', 'OpenAI', 'Groq', 'RAG', 'Agents', 'TensorFlow', 'PyTorch', 'scikit-learn'] },
]

export const UNDOCUMENTED_EXP_LABEL = 'In the toolkit'
