/**
 * Professional experience and education.
 * Source: public_html/index.html (#resume "Mission Log" / "Knowledge Journey").
 * Dates are kept exactly as documented. Kwikster and KreativeTimeBox overlap —
 * Prakhar confirmed both roles ran concurrently; do not adjust.
 */

export type Role = {
  id: string
  start: string
  end: string
  role: string
  company: string
  summary: string
}

export const experience: Role[] = [
  {
    id: 'kwikster',
    start: 'Feb 2025',
    end: 'Present',
    role: 'Python Django Developer',
    company: 'Kwikster Innovative Optimisations Pvt. Ltd.',
    summary:
      'Full-stack developer building scalable Django + React applications — RESTful APIs, automated workflows, and AWS + Docker + CI/CD pipelines for production-ready systems.',
  },
  {
    id: 'kreativetimebox',
    start: 'May 2025',
    end: 'Aug 2025',
    role: 'Python Developer',
    company: 'KreativeTimeBox',
    summary:
      'Backend APIs and automation scripts using Python + Flask — data processing, third-party API integrations and real-time application backends.',
  },
  {
    id: 'sixphrase',
    start: 'Oct 2024',
    end: 'Feb 2025',
    role: 'DSA Trainer & Software Developer',
    company: 'SIX PHRASE',
    summary:
      'Structured training in C, C++, Java and DSA. Mentored students for technical interviews and competitive programming, with a focus on logic building and clean coding practices.',
  },
]

export type School = {
  id: string
  period: string | null
  qualification: string
  institution: string
  detail: string | null
}

export const education: School[] = [
  {
    id: 'vit-bhopal',
    period: '2021 – 2025',
    qualification: 'B.Tech — Computer Science Engineering',
    institution: 'VIT Bhopal',
    detail: 'CGPA: 7.54',
  },
  {
    id: 'higher-secondary',
    period: null,
    qualification: 'Higher Secondary — RBSE, Science Stream',
    institution: 'Laxmi Shiksha Niketan, Bari, Dholpur, Rajasthan',
    detail: null,
  },
  {
    id: 'secondary',
    period: null,
    qualification: 'Secondary — RBSE',
    institution: 'Adarsh Vidya Mandir, Bari, Dholpur, Rajasthan',
    detail: null,
  },
]

export const CGPA = '7.54'
