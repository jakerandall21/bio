import assert from 'node:assert/strict'
import test from 'node:test'
import { loadPublication, parseFeed, mergeEssays } from '../lib/publication.mjs'

const site = 'https://jakerandall.substack.com'
const url = site + '/p/the-new-post'
const date = 'Fri, 20 Nov 2026 14:00:00 GMT'
const item = (link = url, pubDate = date) => `<item>
  <title><![CDATA[Public & personal]]></title><link>${link}</link>
  <description>New &amp; old</description><pubDate>${pubDate}</pubDate>
  <content:encoded><![CDATA[<p>Body copy</p>]]></content:encoded>
</item>`
const feed = contents => '<rss><channel>' + contents + '</channel></rss>'

test('the feed publishes plain text and canonical URLs only', async () => {
  const xml = feed(item(url + '/?utm=sample') + item('https://other.example/p/another')
    + item(site + '/subscribe') + item(url, 'invalid') + item(url, '1 Jan 2999'))
  const { source, posts } = await loadPublication(async () => new Response(xml))
  assert.equal(source, 'feed')
  assert.deepEqual(posts, [{ title: 'Public & personal', date: 'Nov 20, 2026', subtitle: 'New & old', url }])
  assert.throws(() => parseFeed('<!DOCTYPE rss>' + xml))
  assert.throws(() => parseFeed('<rss>'))
})

test('new essays appear once in date order and preserve the curated archive', () => {
  const older = { title: 'Earlier', url: site + '/p/earlier', date: 'Jan 4, 2025' }
  const posts = parseFeed(feed(item() + item() + item(older.url)))
  assert.deepEqual(mergeEssays([older], posts), [posts[0], older])
})

test('an unavailable feed falls back to the public archive', async () => {
  const result = await loadPublication(async path => path.endsWith('/feed') ?
    new Response('', { status: 503 }) : Response.json([{ title: 'Example', post_date: date, canonical_url: url }]))
  assert.equal(result.source, 'archive')
  assert.equal(result.posts[0].url, url)
  await assert.rejects(loadPublication(async () => new Response('no posts', { status: 503 })))
})

test('older posts remain available after they leave the RSS window', async () => {
  const result = await loadPublication(async path => path.endsWith('/feed') ?
    new Response(feed(item().repeat(20))) : Response.json([{ title: 'Older', post_date: date, canonical_url: site + '/p/older' }]))
  assert.equal(mergeEssays([], result.posts).length, 2)
})
