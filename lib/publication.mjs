import { SaxesParser } from 'saxes'

const publication = 'https://jakerandall.substack.com'
const dateFormat = new Intl.DateTimeFormat('en-US', {
  year: 'numeric', month: 'short', day: 'numeric', timeZone: 'America/Chicago',
})

function plain(value, maxLength) {
  if (typeof value !== 'string') return ''
  const text = value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
  return text.length > maxLength ? '' : text
}

// Keep only the fields used in the index. Never copy article HTML or tracking links.
function essay(link, title, subtitle, date) {
  if (typeof link !== 'string' || !URL.canParse(link)) return null
  const url = new URL(link)
  if (url.origin !== publication || !/^\/p\/[\w-]+\/?$/.test(url.pathname)) return null
  const published = Date.parse(date)
  const headline = plain(title, 240)
  if (!headline || !Number.isFinite(published) || published > Date.now()) return null
  return {
    url: publication + url.pathname.replace(/\/$/, ''),
    title: headline, subtitle: plain(subtitle, 350), date: dateFormat.format(published),
  }
}

export function parseFeed(xml) {
  const parser = new SaxesParser()
  const posts = []
  const path = []
  let item
  function collect(value) {
    if (item && path.length === 4 && Object.hasOwn(item, path[3])) item[path[3]] += value
  }
  parser.on('doctype', () => { throw Error('Unexpected document type') })
  parser.on('opentag', tag => {
    path.push(tag.name)
    if (path.length === 3 && path.join('/') === 'rss/channel/item') {
      item = { title: '', description: '', link: '', pubDate: '' }
    }
  })
  parser.on('text', collect)
  parser.on('cdata', collect)
  parser.on('closetag', () => {
    if (item && path.length === 3) {
      posts.push(essay(item.link.trim(), item.title, item.description, item.pubDate))
      item = null
    }
    path.pop()
  })
  parser.write(xml).close()
  return posts.filter(Boolean)
}

async function request(path, fetcher) {
  const res = await fetcher(publication + path, {
    signal: AbortSignal.timeout(4000),
    headers: { 'User-Agent': 'JakeRandall.bio/1.0 (public essay index)' },
  })
  if (!res.ok) throw Error('Substack HTTP ' + res.status)
  return res
}

export async function loadPublication(fetcher = fetch) {
  let recent = []
  try {
    const feed = await request('/feed', fetcher)
    recent = parseFeed(await feed.text())
    if (recent.length && recent.length < 20) return { source: 'feed', posts: recent }
  } catch {
    // Try the public archive if the RSS feed is temporarily unavailable.
  }

  // RSS only carries a recent window. Include older posts when that window fills up.
  const posts = [...recent]
  try {
    for (let offset = 0; offset < 500; offset += 20) {
      const response = await request('/api/v1/archive?sort=new&offset=' + offset + '&limit=20', fetcher)
      const page = await response.json()
      if (!Array.isArray(page)) throw Error('Invalid archive')
      for (const row of page) {
        const post = essay(row?.canonical_url, row?.title, row?.subtitle, row?.post_date)
        if (post) posts.push(post)
      }
      if (page.length < 20) break
    }
  } catch (error) {
    if (!recent.length) throw error
    return { source: 'feed', posts: recent }
  }
  if (!posts.length) throw Error('No public posts')
  return { source: 'archive', posts }
}

export function mergeEssays(saved, posts) {
  const index = new Map(saved.map(item => [item.url, item]))
  for (const item of posts) {
    if (!index.has(item.url)) index.set(item.url, item)
  }
  return [...index.values()].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}
