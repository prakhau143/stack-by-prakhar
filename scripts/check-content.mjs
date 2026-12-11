// Content integrity check for the built site (run after `npm run build`).
//   node scripts/check-content.mjs          → content rules only (offline)
//   node scripts/check-content.mjs --links  → also requests every external link
import { readFileSync, existsSync } from 'node:fs'

const file = new URL('../dist/index.html', import.meta.url)
if (!existsSync(file)) {
  console.error('dist/index.html not found — run `npm run build` first.')
  process.exit(1)
}
const html = readFileSync(file, 'utf8')
const failures = []
const check = (ok, msg) => {
  console.log(`${ok ? '✓' : '✗'} ${msg}`)
  if (!ok) failures.push(msg)
}

// 1. no personal details of the template author remain in the page
const banned = /vasu|pareek|itxit|vellore|mumbai|94617|bsky\.app|public\.wodniack\.dev/i
check(!banned.test(html), 'no template-author personal details in the page')

// 2. birth date is never published
check(!/2003-01-01|01\/01\/2003|birthDate/i.test(html), 'birth date not exposed')

// 3. education
check(html.includes('CGPA: 7.54') && !/CGPA[^<]{0,20}7\.6\d/.test(html), 'CGPA shown as 7.54 only')

// 4. locked durations
for (const t of ['Docker', 'LangChain', 'Groq']) {
  const m = html.match(new RegExp(`data-name="${t}"[^>]*data-exp="([^"]+)"`))
  check(m?.[1] === '2 yrs', `${t} shows 2 yrs (found: ${m?.[1] ?? 'missing'})`)
}
check(!/Docker[^<]{0,40}3 (yrs|years)/i.test(html), 'no 3-year Docker value anywhere')

// 5. projects + ownership
const json = html.match(/<script type="application\/json" id="project-data">([\s\S]*?)<\/script>/)
const data = json ? JSON.parse(json[1]) : null
const list = data ? (Array.isArray(data) ? data : Object.values(data)) : []
check(list.length === 22, `22 projects in the modal data (found ${list.length})`)
check(new Set(list.map((p) => p.id)).size === list.length, 'project ids are unique')
const validOwner = (o) =>
  o &&
  ((o.type === 'personal' && o.label === 'Personal Project') ||
    (o.type === 'internship' && o.label === 'Internship Project' && o.org) ||
    (o.type === 'employer' && o.label === 'Kwikster Innovative Optimisations Pvt. Ltd.'))
const badOwner = list.filter((p) => !validOwner(p.ownership)).map((p) => p.id)
check(badOwner.length === 0, `every project has a valid ownership label${badOwner.length ? ' — ' + badOwner : ''}`)
const employer = list.filter((p) => p.ownership?.type === 'employer')
check(employer.every((p) => !p.github), 'employer projects are not linked as personal repositories')
check((html.match(/js-archive-card/g) || []).length >= 16, '16 archive cards rendered')

// 6. external links
if (process.argv.includes('--links')) {
  const urls = [...new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&')))]
  list.forEach((p) => [p.github, p.live].forEach((u) => u && urls.push(u)))
  const unique = [...new Set(urls)].filter((u) => !/stackbyprakhar\.vercel\.app|fonts\.|cdn\.jsdelivr/.test(u))
  // some hosts refuse automated requests even though the link works in a browser
  const botWalled = /linkedin\.com|calendly\.com|drive\.google\.com/
  for (const u of unique) {
    let status = 0
    try {
      const r = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000) })
      status = r.status
    } catch (e) {
      status = 'ERR ' + e.message
    }
    const ok = status === 200 || (botWalled.test(u) && [401, 403, 429, 999].includes(status))
    check(ok, `${status} ${u}`)
  }
}

console.log(failures.length ? `\n${failures.length} check(s) failed.` : '\nAll content checks passed.')
process.exit(failures.length ? 1 : 0)
