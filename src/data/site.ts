/**
 * Site-wide identity and contact data — single source of truth.
 * Every value here comes from Prakhar's existing portfolio (public_html/index.html)
 * or from decisions he explicitly confirmed. Do not add unverified facts.
 */

// Production URL. The domain currently resolves to Prakhar's existing Vercel
// deployment; the new site is configured for it but not yet deployed there.
export const SITE_URL = 'https://stackbyprakhar.vercel.app'

export const site = {
  brand: 'Stack by Prakhar',
  name: 'Prakhar Mittal',
  initials: 'PM',
  title: 'Python AI/ML Engineer',
  positioning: 'Python AI/ML Engineer for production software',
  focus: ['SaaS', 'AI Applications', 'APIs', 'Automation', 'Cloud Infrastructure'],
  location: {
    city: 'Jaipur',
    region: 'Rajasthan',
    country: 'India',
    countryCode: 'IN',
    timezone: 'IST',
    lat: '26.91° N',
    lng: '75.79° E',
  },
  availability: ['Freelance', 'Remote', 'Full Time'],
  openTo: 'AI Engineer · Backend SWE',
  description:
    'Prakhar Mittal is a Python AI/ML Engineer for production software — SaaS, AI Applications, APIs, Automation and Cloud Infrastructure. Portfolio of AI systems, Django and FastAPI backends, React apps and cloud infrastructure projects.',
  shortDescription:
    'Python AI/ML Engineer for production software — SaaS, AI Applications, APIs, Automation, Cloud Infrastructure.',
} as const

export const contact = {
  email: 'mittalprakhar504@gmail.com',
  phone: '+91 6377398830',
  phoneHref: 'tel:+916377398830',
  calendly: 'https://calendly.com/mittalprakhar504/contact-with-me',
  resume: 'https://drive.google.com/file/d/1tPOkux79gDPGOhhVVQeGY3wZRTFC-iyx/view',
} as const

export const socials = {
  github: 'https://github.com/prakhau143',
  linkedin: 'https://www.linkedin.com/in/its-prakhar-mittal',
} as const

// EmailJS — public client-side keys by design (EmailJS "public key").
// Template fields expected by Prakhar's template: user_name, user_email, message.
export const emailjs = {
  publicKey: '3ux0C3jTyyegAe8ix',
  serviceId: 'service_23863tn',
  templateId: 'template_x2323um',
} as const

// Approved About story (verbatim — confirmed by Prakhar).
export const story = [
  "I'm Prakhar Mittal, a Jaipur-based software engineer passionate about building technology that solves real-world problems.",
  'From scalable backend systems and full-stack applications to AI-powered automation, I enjoy turning complex ideas into reliable, practical products.',
  "I believe in clean architecture, continuous learning, and building software that doesn't just work — it makes a difference.",
] as const

// Engineering philosophy (from public_html/index.html #philosophy).
export const philosophy = [
  'Build maintainable software.',
  'Prefer simplicity over complexity.',
  'Optimize after measuring.',
  'Design for scale.',
  'Automate repetitive work.',
] as const
