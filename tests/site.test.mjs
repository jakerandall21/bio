import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'

const base = process.env.SITE_URL || 'http://127.0.0.1:3000'
const data = name => JSON.parse(readFileSync(new URL('../content/' + name + '.json', import.meta.url)))
async function read(path) {
  const response = await fetch(new URL(path, base))
  assert.equal(response.status, 200, path)
  return response.text()
}

test('all public pages are rendered with accessible navigation', async () => {
  for (const path of ['/', '/work', '/writing']) {
    const html = await read(path)
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1)
    assert.match(html, /href="#main-content"/)
    assert.match(html, /aria-current="page"/)
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(new URL(canonical).href, new URL(path, 'https://jakerandall.bio').href)
    assert.ok(html.includes('href="mailto:jakerandall21@gmail.com"'))
    assert.ok(html.includes('href="https://calendly.com/jakerandall21/30min"'))
  }
})

test('published projects are links and private projects have no outbound link', async () => {
  const home = await read('/')
  const projects = data('projects')
  const rows = home.match(/<li>.*?<\/li>/gs)
  assert.equal(rows.length, projects.length)
  assert.equal(new Set(projects.map(p => p.name)).size, projects.length)
  projects.forEach(({ name, url, description, action, private: isPrivate }, i) => {
    assert.ok(rows[i].includes('<h3>' + name + '</h3>'))
    assert.ok(description && rows[i].includes(description))
    if (isPrivate) {
      assert.equal(url, null)
      assert.ok(rows[i].includes('Private'))
    }
    if (url) {
      assert.equal(new URL(url).protocol, 'https:')
      assert.ok(description && action)
      assert.ok(rows[i].includes('href="' + url + '"'))
    } else {
      assert.doesNotMatch(rows[i], /<a /)
    }
  })
})

test('all five essays and civic organizations remain reachable', async () => {
  const writing = await read('/writing')
  const essays = data('essays')
  assert.ok(essays.length >= 5)
  for (const essay of essays) assert.ok(writing.includes('href="' + essay.url + '"'))
  const work = await read('/work')
  const { jobs, civic } = data('experience')
  for (const org of civic) assert.ok(work.includes('href="' + org.url + '"'))
  for (const job of jobs) assert.ok(work.includes(job.name))
})

test('robots and sitemap point to the production domain', async () => {
  const robots = await read('/robots.txt')
  assert.ok(robots.includes('Sitemap: https://jakerandall.bio/sitemap.xml'))
  const xml = await read('/sitemap.xml')
  for (const path of ['/', '/work', '/writing']) {
    assert.ok(xml.includes('<loc>https://jakerandall.bio' + path + '</loc>'))
  }
})
