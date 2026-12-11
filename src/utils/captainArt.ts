/**
 * Waist-up captain portraits (front + back of jersey) as inline-SVG markup.
 * viewBox 0 0 120 160 — the card crops at the waist (y = 160).
 * Every captain is assembled from their own hair, face, facial hair, collar,
 * kit pattern, crest and armband, so no two portraits are the same drawing.
 */
import type { Captain } from '../data/skills'

const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16)
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt * 255)))
  const r = c(n >> 16)
  const g = c((n >> 8) & 255)
  const b = c(n & 255)
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)
}

const SHIRT_FRONT =
  'M20 88 Q28 79 47 76 L52 75 Q60 84 68 75 L73 76 Q92 79 100 88 L109 116 L95 120 L93 160 L27 160 L25 120 L11 116 Z'
const SHIRT_BACK =
  'M20 88 Q28 79 47 76 L52 75 Q60 79 68 75 L73 76 Q92 79 100 88 L109 116 L95 120 L93 160 L27 160 L25 120 L11 116 Z'
const ARMS =
  'M12 115 L26 120 L27 160 L9 160 Q8.5 136 12 115 Z M108 115 L94 120 L93 160 L111 160 Q111.5 136 108 115 Z'

function pattern(k: Captain['kit'], id: string) {
  const { c1, c2, c3 } = k
  let s = `<rect width="120" height="160" fill="${c1}"/>`
  switch (k.pattern) {
    case 'stripes': {
      const w = k.stripeW ?? 9
      for (let x = 60 - w / 2 - 2 * w * 4; x < 120; x += w * 2) s += `<rect x="${x}" y="0" width="${w}" height="160" fill="${c2}"/>`
      break
    }
    case 'gradient':
      s += `<linearGradient id="${id}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.45" stop-color="${c2}"/><stop offset="0.72" stop-color="${c1}"/><stop offset="1" stop-color="${c3 || '#fff'}"/></linearGradient><rect width="120" height="160" fill="url(#${id}-g)"/>`
      break
    case 'geo':
      for (let y = 76; y < 164; y += 14)
        for (let x = ((y / 14) % 2) * 7 - 7; x < 124; x += 14)
          s += `<path d="M${x} ${y} l7 -7 l7 7 z" fill="${c2}" opacity=".45"/>`
      break
    case 'lattice':
      for (let x = -160; x < 160; x += 13)
        s += `<path d="M${x} 70 l100 100 M${x + 100} 70 l-100 100" stroke="${c2}" stroke-width="1.1" opacity=".35"/>`
      break
    case 'diamond':
      for (let y = 82; y < 164; y += 10)
        for (let x = ((y / 10) % 2) * 5; x < 124; x += 10)
          s += `<path d="M${x} ${y - 2.2} l2.2 2.2 l-2.2 2.2 l-2.2 -2.2 z" fill="${c2}" opacity=".55"/>`
      break
    case 'sleeves':
      s += `<path d="M0 60 L37 79 L29 126 L0 126 Z M120 60 L83 79 L91 126 L120 126 Z" fill="${c2}"/>`
      break
    case 'band': {
      const bw = k.bandW ?? 20
      s += `<rect x="${60 - bw / 2 - 4}" y="0" width="${bw + 8}" height="160" fill="${c3 || '#fff'}"/><rect x="${60 - bw / 2}" y="0" width="${bw}" height="160" fill="${c2}"/>`
      break
    }
    case 'chevron':
      s += `<path d="M0 98 L60 124 L120 98 L120 111 L60 137 L0 111 Z" fill="${c2}"/>`
      break
    case 'panels':
      s += `<path d="M31 80 L28 160 M89 80 L92 160" stroke="${c2}" stroke-width="2.4" fill="none"/>`
      break
    case 'solid':
      s += `<path d="M38 96 Q60 104 82 96" stroke="${c2}" stroke-width="10" fill="none" opacity=".35"/>`
      break
  }
  if (k.shoulder)
    s += `<path d="M20 89 Q30 80.5 47 77.5 M100 89 Q90 80.5 73 77.5" stroke="${k.shoulder}" stroke-width="2.6" fill="none"/>`
  // volume: darker flanks + soft fold
  s += `<rect width="120" height="160" fill="url(#cap-shade)"/>`
  s += `<path d="M44 118 Q52 132 47 158 M78 120 Q70 134 74 158" stroke="#000" stroke-opacity=".08" stroke-width="2" fill="none"/>`
  return s
}

function hairBack(c: Captain, view: 'front' | 'back') {
  const h = c.look.hairColor
  switch (c.look.hair) {
    case 'afro':
      return `<ellipse cx="60" cy="33" rx="23" ry="19" fill="${h}"/>`
    case 'bun':
      return `<circle cx="60" cy="${view === 'front' ? 21 : 24}" r="6.5" fill="${h}"/>`
    case 'twists':
      return `<ellipse cx="60" cy="33" rx="18.5" ry="15" fill="${h}"/>`
    default:
      return ''
  }
}

function hairFront(c: Captain) {
  const h = c.look.hairColor
  const sheen = `<path d="M52 28 Q60 25.5 68 28" stroke="#fff" stroke-opacity=".18" stroke-width="1.4" fill="none"/>`
  switch (c.look.hair) {
    case 'crop':
      return `<path d="M44.5 42 Q44 25 60 24.5 Q76 25 75.5 42 Q74 33 69 31 Q60 34 50 31 Q46 33 44.5 42Z" fill="${h}"/>` + sheen
    case 'buzz':
      return `<path d="M44.6 40 Q44.5 25.5 60 25.2 Q75.5 25.5 75.4 40 Q74 32.5 60 31.8 Q46 32.5 44.6 40Z" fill="${h}" opacity=".75"/>`
    case 'afro':
      return `<path d="M43 42 Q41 24 60 22 Q79 24 77 42 Q74 31 60 31 Q46 31 43 42Z" fill="${h}"/>` +
        [46, 53, 60, 67, 74].map((x) => `<circle cx="${x}" cy="${x === 60 ? 23.5 : 26}" r="4.6" fill="${h}"/>`).join('')
    case 'slick':
      return `<path d="M44.5 40 Q43 24 60 23 Q78 23.5 75.5 40 Q74 31 66 29.5 Q55 28 47 33 Z" fill="${h}"/>` +
        `<path d="M50 29 Q60 25 71 28.5" stroke="#fff" stroke-opacity=".22" stroke-width="1.2" fill="none"/>`
    case 'bun':
      return `<path d="M44.5 42 Q44 25 60 24.5 Q76 25 75.5 42 Q73 31 60 30 Q47 31 44.5 42Z" fill="${h}"/>` +
        `<path d="M51 27.5 L60 25 L69 27.5" stroke="#000" stroke-opacity=".25" stroke-width="1" fill="none"/>`
    case 'headband':
      return `<path d="M44 45 Q42 23.5 60 23 Q78 23.5 76 45 Q75 34 60 33 Q45 34 44 45Z" fill="${h}"/>` +
        `<path d="M44.4 35.6 Q60 30.6 75.6 35.6 L75.8 39.6 Q60 34.6 44.2 39.6Z" fill="#f4f1ea"/>`
    case 'sidepart':
      return `<path d="M44.5 42 Q44 24 58 24 Q77 24 75.5 42 Q75 32 66 29 L55 30.5 Q47 32 44.5 42Z" fill="${h}"/>` +
        `<path d="M55 30.5 L57.5 24.5" stroke="#000" stroke-opacity=".3" stroke-width="1"/>`
    case 'quiff':
      return `<path d="M44.5 41 Q43.5 27 52 24 Q58 17.5 68 20.5 Q77 24 75.5 41 Q74 32 68 30 Q58 31 50 30.5 Q46 33 44.5 41Z" fill="${h}"/>` + sheen
    case 'twists':
      return `<path d="M44.5 42 Q44 25 60 24.5 Q76 25 75.5 42 Q74 33 60 32 Q46 33 44.5 42Z" fill="${h}"/>` +
        [47, 52, 57, 63, 68, 73].map((x) => `<circle cx="${x}" cy="${31.5 + Math.abs(x - 60) * 0.12}" r="2.4" fill="${h}"/>`).join('')
    case 'bald':
      return `<ellipse cx="55" cy="30" rx="6" ry="3" fill="#fff" opacity=".22"/>`
  }
}

function hairFromBehind(c: Captain) {
  const h = c.look.hairColor
  if (c.look.hair === 'bald') return `<ellipse cx="56" cy="32" rx="6" ry="3.2" fill="#fff" opacity=".2"/>`
  const op = c.look.hair === 'buzz' ? ' opacity=".75"' : ''
  let s = `<path d="M44.4 44 Q44 24 60 24.2 Q76 24 75.6 44 Q75 54 69 58 Q60 60.5 51 58 Q45 54 44.4 44Z" fill="${h}"${op}/>`
  if (c.look.hair === 'headband') s += `<path d="M44.4 35.6 Q60 31.6 75.6 35.6 L75.8 39.6 Q60 35.6 44.2 39.6Z" fill="#f4f1ea"/><path d="M58 38 l-3 9 M62 38 l3 9" stroke="#f4f1ea" stroke-width="2.2"/>`
  if (c.look.hair === 'twists') s += [48, 54, 60, 66, 72].map((x) => `<path d="M${x} 54 l${(x - 60) * 0.1} 7" stroke="${h}" stroke-width="3" stroke-linecap="round"/>`).join('')
  return s
}

function face(c: Captain) {
  const skinDark = shade(c.look.skin, -0.16)
  const h = c.look.hairColor
  let s =
    // cheek shading + jaw shadow
    `<path d="M45 47 Q47 61 60 62 Q73 61 75 47 Q74 58 60 60.5 Q46 58 45 47Z" fill="${skinDark}" opacity=".45"/>` +
    // eyes
    `<ellipse cx="54.5" cy="45" rx="1.8" ry="2" fill="#1d1412"/><ellipse cx="65.5" cy="45" rx="1.8" ry="2" fill="#1d1412"/>` +
    `<circle cx="55.1" cy="44.3" r=".55" fill="#fff"/><circle cx="66.1" cy="44.3" r=".55" fill="#fff"/>` +
    // brows
    `<path d="M50.8 40.8 Q54.5 38.6 58 40.4 M62 40.4 Q65.5 38.6 69.2 40.8" stroke="${shade(h, 0.05)}" stroke-width="1.7" stroke-linecap="round" fill="none"/>` +
    // nose
    `<path d="M60 46 L58.4 52 Q60 53.4 61.8 52.3" stroke="${skinDark}" stroke-width="1.1" stroke-linecap="round" fill="none"/>`

  const mouth = `<path d="M55.5 56.2 Q60 58.6 64.5 56.2" stroke="${shade(c.look.skin, -0.32)}" stroke-width="1.4" stroke-linecap="round" fill="none"/>`
  switch (c.look.facial) {
    case 'stubble':
      s += `<path d="M45.5 48 Q47 63 60 63.5 Q73 63 74.5 48 Q72 59 60 60 Q48 59 45.5 48Z M54 55 Q60 52.8 66 55 Q60 56.2 54 55Z" fill="${h}" opacity=".32"/>` + mouth
      break
    case 'beard':
      s += `<path d="M44.8 45 Q45.5 67 60 68 Q74.5 67 75.2 45 Q73.5 55 66.5 55.2 Q60 53.4 53.5 55.2 Q46.5 55 44.8 45Z" fill="${h}"/>` +
        `<path d="M55.5 57 Q60 59.4 64.5 57" stroke="${shade(c.look.skin, -0.25)}" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
      break
    case 'moustache':
      s += mouth + `<path d="M54 54.8 Q57 52.6 60 53.8 Q63 52.6 66 54.8 Q63 55.8 60 55 Q57 55.8 54 54.8Z" fill="${h}"/>`
      break
    case 'goatee':
      s += mouth + `<path d="M55 54.8 Q60 52.8 65 54.8 Q60 55.6 55 54.8Z M56.5 58.6 Q60 65 63.5 58.6 Q60 61 56.5 58.6Z" fill="${h}"/>`
      break
    default:
      s += mouth
  }
  return s
}

function collar(c: Captain, view: 'front' | 'back') {
  const t = c.kit.collarColor ?? c.kit.trim
  if (view === 'back') return `<path d="M47 76 Q60 81.5 73 76" stroke="${t}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
  switch (c.kit.collar) {
    case 'v':
      return `<path d="M50 76 L60 91 L70 76 Z" fill="${c.look.skin}"/><path d="M60 91 L60 86" stroke="${shade(c.look.skin, -0.2)}" stroke-width="1"/>` +
        `<path d="M48 75.5 L60 92 L72 75.5" stroke="${t}" stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
    case 'polo':
      return `<path d="M47 76 Q60 87 73 76" stroke="${t}" stroke-width="3" fill="none"/>` +
        `<path d="M46.5 75 L55 89 L60 81 Z M73.5 75 L65 89 L60 81 Z" fill="${t}"/>` +
        `<path d="M60 84 L60 98" stroke="${shade(c.kit.c1, -0.25)}" stroke-width="1.2"/><circle cx="60" cy="90" r=".9" fill="${t}"/><circle cx="60" cy="95" r=".9" fill="${t}"/>`
    default:
      return `<path d="M47 76 Q60 88 73 76" stroke="${t}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`
  }
}

const armband = (side: 'left' | 'right') =>
  side === 'right'
    ? `<path d="M95.5 98.5 L107 102.6 L105 110.4 L93.6 106.4 Z" fill="#ffd447"/><text x="100.2" y="107.2" font-size="6" text-anchor="middle" transform="rotate(19 100.2 104.5)" fill="#1b1206" font-weight="700" font-family="'Bigger Display', sans-serif">C</text>`
    : `<path d="M24.5 98.5 L13 102.6 L15 110.4 L26.4 106.4 Z" fill="#ffd447"/>`

const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 170
}

// simple monogram shield in club colours — deliberately NOT the official crest
const crest = (c: Captain) => {
  const inner = isLight(c.kit.c1) ? '#14161c' : shade(c.kit.c1, -0.16)
  const fs = c.club.short.length > 3 ? 3.1 : c.club.short.length > 2 ? 3.8 : 5
  return (
    `<path d="M75 92 L86 92 L86 99 Q86 105 80.5 107.5 Q75 105 75 99 Z" fill="${c.kit.trim}"/>` +
    `<path d="M76.6 93.4 L84.4 93.4 L84.4 99 Q84.4 103.6 80.5 105.6 Q76.6 103.6 76.6 99 Z" fill="${inner}"/>` +
    `<text x="80.5" y="101.4" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#fff" font-family="'Bigger Display', sans-serif">${c.club.short}</text>`
  )
}

function common(c: Captain, id: string, shirt: string) {
  const skin = c.look.skin
  return (
    `<clipPath id="${id}"><path d="${shirt}"/></clipPath>` +
    // arms (behind shirt)
    `<path d="${ARMS}" fill="${skin}"/>` +
    `<path d="M12 128 Q15 145 13 160 M108 128 Q105 145 107 160" stroke="${shade(skin, -0.14)}" stroke-width="2" fill="none" opacity=".6"/>` +
    // shirt + pattern
    `<g clip-path="url(#${id})">${pattern(c.kit, id)}</g>` +
    `<path d="${shirt}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".8"/>` +
    `<path d="M11 116 L25 120 M109 116 L95 120" stroke="${c.kit.trim}" stroke-width="3" stroke-linecap="round"/>`
  )
}

export function captainFront(c: Captain) {
  const skin = c.look.skin
  const id = `cap-f-${c.n}`
  return (
    common(c, id, SHIRT_FRONT) +
    collar(c, 'front') +
    crest(c) +
    armband('right') +
    // neck + head
    `<path d="M51 58 L69 58 L70 79 Q60 86 50 79 Z" fill="${skin}"/>` +
    `<path d="M51 63 Q60 70 69 63 L69 68 Q60 73 51 68Z" fill="${shade(skin, -0.18)}" opacity=".55"/>` +
    hairBack(c, 'front') +
    `<ellipse cx="44.6" cy="46" rx="3.1" ry="4.6" fill="${shade(skin, -0.06)}"/><ellipse cx="75.4" cy="46" rx="3.1" ry="4.6" fill="${shade(skin, -0.06)}"/>` +
    `<ellipse cx="60" cy="43" rx="15.5" ry="18.5" fill="${skin}"/>` +
    face(c) +
    hairFront(c)
  )
}

export function captainBack(c: Captain) {
  const skin = c.look.skin
  const id = `cap-b-${c.n}`
  const label = c.t.toUpperCase()
  const fs = Math.min(15, 62 / (label.length * 0.43))
  const fit = label.length * 0.43 * 15 > 62
  const stroke = c.kit.inkStroke
    ? ` stroke="${c.kit.inkStroke}" stroke-width="2.2" paint-order="stroke" stroke-linejoin="round"`
    : ''
  const num = String(c.n).padStart(2, '0')
  return (
    common(c, id, SHIRT_BACK) +
    collar(c, 'back') +
    armband('left') +
    `<path d="M51 60 L69 60 L69.5 78 Q60 81 50.5 78 Z" fill="${skin}"/>` +
    `<path d="M51 70 Q60 74 69 70 L69.4 77 Q60 80 50.6 77Z" fill="${shade(skin, -0.12)}" opacity=".5"/>` +
    hairBack(c, 'back') +
    `<ellipse cx="44.6" cy="46" rx="3.1" ry="4.6" fill="${shade(skin, -0.06)}"/><ellipse cx="75.4" cy="46" rx="3.1" ry="4.6" fill="${shade(skin, -0.06)}"/>` +
    `<ellipse cx="60" cy="43" rx="15.5" ry="18.5" fill="${skin}"/>` +
    hairFromBehind(c) +
    `<text x="60" y="103" text-anchor="middle" font-size="${fs.toFixed(2)}" ${fit ? 'textLength="62" lengthAdjust="spacingAndGlyphs"' : ''} fill="${c.kit.ink}"${stroke} font-weight="700" font-family="'Bigger Display', sans-serif" letter-spacing=".5">${label}</text>` +
    `<text x="60" y="147" text-anchor="middle" font-size="44" fill="${c.kit.ink}"${stroke} font-weight="700" font-family="'Bigger Display', sans-serif">${num}</text>`
  )
}
