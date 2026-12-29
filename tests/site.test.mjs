import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'

const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const data = name => JSON.parse(readFileSync(new URL('../content/' + name + '.json', import.meta.url)))
const projects = data('projects')
const publicPaths = ['/', '/work', '/writing', ...projects.map(p => '/projects/' + p.slug)]

async function read(path) {
  const response = await fetch(new URL(path, base))
  assert.equal(response.status, 200, path)
  return response.text()
}

async function main(path) {
  const html = await read(path)
  return html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1]
}

test('all public pages are rendered with accessible navigation', async () => {
  for (const path of publicPaths) {
    const html = await read(path)
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1)
    assert.match(html, /href="#main-content"/)
    assert.match(html, path.startsWith('/projects/') ? /aria-current="location"/ : /aria-current="page"/)
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(new URL(canonical).href, new URL(path, 'https://jakerandall.bio').href)
    assert.ok(html.includes('href="mailto:jakerandall21@gmail.com"'))
    assert.ok(html.includes('href="https://calendly.com/jakerandall21/30min"'))
  }
})

test('each route has a public share preview in the initial HTML', async () => {
  const origin = 'https://jakerandall.bio'
  const seen = new Set()
  for (const path of publicPaths) {
    const head = (await read(path)).split('</head>')[0]
    const tags = Object.fromEntries([...head.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]+)"/g)]
      .map(([, key, value]) => [key, value]))
    const title = head.match(/<title>([^<]+)<\/title>/)[1]
    assert.match(title, /Jake Randall/)
    assert.equal(new URL(tags['og:url']).href, new URL(path, origin).href)
    assert.equal(tags['twitter:card'], 'summary_large_image')
    assert.match(head, /rel="apple-touch-icon"[^>]+sizes="180x180"/)
    assert.ok(tags.description)
    for (const prefix of ['og:', 'twitter:']) {
      assert.equal(tags[prefix + 'title'], title)
      assert.equal(tags[prefix + 'description'], tags.description)
      assert.ok(tags[prefix + 'image:alt'])
      assert.equal(tags[prefix + 'image'], tags['og:image'])
    }
    const image = new URL(tags['og:image'])
    assert.equal(image.origin, origin)
    assert.equal(tags['og:image:width'], '1200')
    assert.equal(tags['og:image:height'], '630')
    assert.equal(tags['og:image:type'], 'image/jpeg')
    assert.ok(!seen.has(image.pathname))
    seen.add(image.pathname)
    const response = await fetch(new URL(image.pathname, base))
    assert.equal(response.status, 200)
    assert.match(response.headers.get('content-type'), /^image\/jpeg/)
    const bytes = Buffer.from(await response.arrayBuffer())
    assert.equal(bytes.readUInt16BE(0), 0xffd8)
    assert.ok(bytes.length < 300_000)
  }
})

test('the project index is alphabetical and leads to project pages', async () => {
  const home = await main('/')
  const section = home.match(/<section [^>]*id="projects"[^>]*>(.*?)<\/section>/s)[1]
  const rows = section.match(/<li>.*?<\/li>/gs)
  assert.equal(rows.length, projects.length)
  const names = projects.map(p => p.name)
  assert.deepEqual(names, ['Impasta', 'Node', 'Scripture', 'Tacit'])
  projects.forEach(({ name, slug, description }, i) => {
    assert.ok(rows[i].includes('<h3>' + name + '</h3>'))
    assert.ok(rows[i].includes(description))
    assert.ok(rows[i].includes('href="/projects/' + slug + '"'))
  })
  assert.doesNotMatch(section, /<img|target="_blank"/)
})

test('each project has a story, screenshots for both sizes, a way to try it and a next link', async () => {
  for (const [i, project] of projects.entries()) {
    const { slug, story, url, action, alt } = project
    const page = await main('/projects/' + slug)
    assert.ok(page.includes(story))
    assert.ok(page.includes(action))
    assert.ok(page.includes('alt="' + alt + '"'))
    assert.ok(page.includes('href="' + url + '"'))
    assert.ok(page.includes('href="/#projects"'))
    assert.ok(page.includes('href="/projects/' + projects[(i + 1) % projects.length].slug + '"'))
    for (const suffix of ['', '-mobile']) {
      const path = '/assets/projects/' + slug + suffix + '.webp'
      assert.ok(page.includes(path))
      const response = await fetch(new URL(path, base))
      assert.equal(response.status, 200)
      assert.match(response.headers.get('content-type'), /^image\/webp/)
      const bytes = Buffer.from(await response.arrayBuffer())
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
      assert.ok(bytes.length < 450_000)
    }
    if (slug === 'node') {
      assert.equal(url, '/projects/node/demo')
      assert.match(page, /fictional/)
      const demo = await main(url)
      assert.match(demo, /<select/)
      assert.match(demo, /Draft a note/)
      assert.doesNotMatch(demo, /<form|https?:/)
    } else {
      assert.equal(new URL(url).protocol, 'https:')
      assert.match(page, /rel="noopener noreferrer"/)
    }
  }
  const unknown = await fetch(new URL('/projects/unknown', base))
  assert.equal(unknown.status, 404)
})

test('the homepage highlights three recent essays and Writing keeps the complete archive', async () => {
  const saved = data('essays')
  const home = await main('/')
  const writing = await main('/writing')
  const links = html => [...html.matchAll(/href="(https:\/\/jakerandall\.substack\.com\/p\/[^"]+)"/g)].map(match => match[1])
  const archive = links(writing.slice(writing.indexOf('<section')))
  assert.equal(new Set(archive).size, archive.length)
  assert.ok(archive.length >= saved.length)
  assert.deepEqual(links(home), archive.slice(0, 3))
  assert.ok(home.includes('All essays'))
  assert.ok(writing.includes('Why I started Convergence'))
  assert.ok(writing.includes('class="feature" href="' + saved.at(-1).url + '"'))
  for (const essay of saved) {
    assert.ok(archive.includes(essay.url))
    assert.ok(writing.includes(essay.title.replace(/^.+? \d+: /, '')))
    assert.ok(writing.includes(essay.subtitle))
  }
  const structured = html => JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
  assert.equal(structured(home).mainEntity.name, 'Jake Randall')
  assert.deepEqual(structured(writing).mainEntity.itemListElement.map(item => item.url), archive)
})

test('search destinations for work and civic organizations are available', async () => {
  const work = await main('/work')
  const { jobs, civic } = data('experience')
  for (const org of civic) assert.ok(work.includes('href="' + org.url + '"'))
  for (const job of jobs) {
    assert.ok(work.includes(job.name))
    assert.ok(work.includes('id="' + job.id + '"'))
  }
})

test('robots and sitemap point to the production domain', async () => {
  const robots = await read('/robots.txt')
  assert.ok(robots.includes('Sitemap: https://jakerandall.bio/sitemap.xml'))
  const xml = await read('/sitemap.xml')
  for (const path of publicPaths) {
    assert.ok(xml.includes('<loc>https://jakerandall.bio' + path + '</loc>'))
  }
})
