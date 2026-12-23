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

async function main(path) {
  const html = await read(path)
  return html.match(/<main\b[^>]*>(.*?)<\/main>/s)[1]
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

test('the project index is alphabetical and only public projects have links', async () => {
  const home = await main('/')
  const projects = data('projects')
  const section = home.match(/<section [^>]*id="projects"[^>]*>(.*?)<\/section>/s)[1]
  const rows = section.match(/<li>.*?<\/li>/gs)
  assert.equal(rows.length, projects.length)
  const names = projects.map(p => p.name)
  assert.equal(new Set(names).size, projects.length)
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b, 'en')))
  for (const name of ['Atlas', 'Impasta', 'Node', 'Scripture', 'Tacit']) assert.ok(names.includes(name))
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

test('all seven essays are linked in order from both the homepage and writing page', async () => {
  const essays = data('essays')
  assert.ok(essays.length >= 7)
  const urls = essays.map(e => e.url)
  assert.equal(new Set(urls).size, urls.length)
  for (const path of ['/', '/writing']) {
    const html = await main(path)
    const links = [...html.matchAll(/href="(https:\/\/jakerandall\.substack\.com\/p\/[^"]+)"/g)]
    assert.deepEqual(links.map(match => match[1]), urls)
    for (const essay of essays) {
      assert.ok(html.includes(essay.title))
      assert.ok(html.includes(essay.date))
      if (path === '/writing') assert.ok(html.includes(essay.subtitle))
    }
  }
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
  for (const path of ['/', '/work', '/writing']) {
    assert.ok(xml.includes('<loc>https://jakerandall.bio' + path + '</loc>'))
  }
})
