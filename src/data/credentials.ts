/**
 * Certifications and awards. Source: public_html/index.html (#service carousel).
 * Links verified 2026-12-10: all return HTTP 200 except the Junior Frontend
 * Developer certificate, which is private on Google Drive (HTTP 401) — it is
 * shown without a link until it is shared publicly.
 */

export type Credential = {
  id: string
  year: string
  title: string
  issuerTag: string
  summary: string
  href: string | null
}

export const credentials: Credential[] = [
  {
    id: 'robothon',
    year: '2022',
    title: 'Robothon — 2nd Prize',
    issuerTag: 'Robotics',
    summary:
      'Awarded 2nd Prize at Robothon for designing and simulating robotic race tracks.',
    href: 'https://drive.google.com/file/d/1-99_hzKRaNISBJUcbLuFSGtSWEG8Kzln/view',
  },
  {
    id: 'mern',
    year: '2023',
    title: 'MERN Full Stack Developer',
    issuerTag: '100+ hrs',
    summary: '100+ hour MERN program covering MongoDB, Express.js, React.js and Node.js.',
    href: 'https://drive.google.com/file/d/1BhOS4X1JKX1rwJAdB6f3h0pecUVNK6n9/view',
  },
  {
    id: 'nptel',
    year: '2024',
    title: 'NPTEL Cloud Computing — Elite',
    issuerTag: 'NPTEL',
    summary: 'Elite certification (69%) — 12-week course on IaaS, PaaS, SaaS and cloud architecture.',
    href: 'https://drive.google.com/file/d/13Krgcxh6amf09RGio-ndIu0evz3_lzHd/view',
  },
  {
    id: 'aws',
    year: '2024',
    title: 'AWS Certified Cloud Practitioner',
    issuerTag: 'AWS',
    summary: 'Core AWS services, architectural principles, security, compliance and billing.',
    href: 'https://drive.google.com/file/d/1VabzlHpogAJ9_PF8g5Sfr3trikE7ufBO/view',
  },
  {
    id: 'applied-ml',
    year: '2024',
    title: 'Applied Machine Learning in Python',
    issuerTag: 'AI / ML',
    summary: 'Supervised and unsupervised learning, feature engineering and model evaluation.',
    href: 'https://drive.google.com/file/d/1YECBws1NRuRKC-PEUBVI4GSZJCh7N0YP/view',
  },
  {
    id: 'junior-frontend',
    year: '2025',
    title: 'Junior Frontend Developer',
    issuerTag: 'Frontend',
    summary: 'Responsive UI components with HTML, CSS, JavaScript and React.js.',
    href: null, // Drive file is private (HTTP 401) — share it publicly, then add the link.
  },
]
