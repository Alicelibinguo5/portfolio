// Server-side reader for the Substack RSS feed.
// The feed is simple RSS 2.0, so a small tag reader is enough (no XML dependency).

export const SUBSTACK_URL = 'https://aliceguo.substack.com'
const FEED_URL = `${SUBSTACK_URL}/feed`

export type SubstackPost = {
  title: string
  subtitle: string
  url: string
  date: string // ISO 8601
  image: string | null
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
}

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : match
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match
  })
}

// Text of the first <tag>...</tag>, with CDATA unwrapped and entities decoded.
function readTag(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`))
  if (!m) return ''
  const raw = m[1].trim()
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/)
  return decodeEntities(cdata ? cdata[1] : raw).trim()
}

function readAttr(xml: string, tag: string, attr: string): string | null {
  const el = xml.match(new RegExp(`<${tag}\\s[^>]*>`))
  const m = el?.[0].match(new RegExp(`\\s${attr}="([^"]*)"`))
  return m ? decodeEntities(m[1]) : null
}

function safeHttpUrl(value: string | null): string | null {
  if (!value) return null
  try {
    const u = new URL(value)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null
  } catch {
    return null
  }
}

export function parseFeed(xml: string): SubstackPost[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? []
  const posts: SubstackPost[] = []
  for (const item of items) {
    const url = safeHttpUrl(readTag(item, 'link'))
    const title = readTag(item, 'title')
    if (!url || !title) continue
    const pub = new Date(readTag(item, 'pubDate'))
    posts.push({
      title,
      subtitle: readTag(item, 'description'),
      url,
      date: Number.isNaN(pub.getTime()) ? '' : pub.toISOString(),
      image: safeHttpUrl(readAttr(item, 'enclosure', 'url')),
    })
  }
  return posts
}

// Never throws: a Substack outage must not break the build or the page.
export async function getSubstackPosts(): Promise<SubstackPost[]> {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
      headers: { Accept: 'application/rss+xml, application/xml' },
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return parseFeed(await res.text())
  } catch (err) {
    console.error('[substack] feed fetch failed:', err)
    return []
  }
}
