import test from 'node:test'
import assert from 'node:assert/strict'
const l = await import('../lib/career/links.ts')
const { readLink, readLinks, linkName, savedLinks } = l.default || l
const r = await import('../lib/career/site-reader.ts')
const { parseSiteHtml, isPrivateIp } = r.default || r
const b = await import('../lib/career/business.ts')
const { parseBusinessInput, parseProfileFields } = b.default || b

test('pasted links are sorted by platform from the address alone', () => {
  assert.deepEqual(readLink('instagram.com/wilsonlawn'), { platform: 'instagram', url: 'https://instagram.com/wilsonlawn' })
  assert.deepEqual(readLink('https://www.facebook.com/WilsonLawn/?fbclid=abc'), { platform: 'facebook', url: 'https://www.facebook.com/WilsonLawn' })
  assert.equal(readLink('http://wilsonlawn.com').platform, 'website')
  assert.equal(readLink('https://www.google.com/maps/place/Wilson+Lawn').platform, 'google')
  assert.equal(readLink('https://g.page/r/abc').platform, 'google')
  assert.equal(readLink('https://www.linkedin.com/in/jane-doe').platform, 'linkedin')
  assert.equal(readLink('twitter.com/wilson').platform, 'x')
})

test('junk, tricks and bare platform home pages are refused', () => {
  for (const bad of ['', '@wilson', 'javascript:alert(1)', 'https://user:pw@site.com', 'https://localhost/x', 'https://10.0.0.1/', 'https://site.com:8080/', 'instagram.com', 'ftp://site.com', 'a'.repeat(400)]) {
    assert.equal(readLink(bad), null, bad)
  }
  // A look-alike host is just a website, never Instagram
  assert.equal(readLink('https://instagram.com.evil.example/x').platform, 'website')
})

test('a pasted block keeps one link per platform, three websites, twelve in all', () => {
  const { links, skipped } = readLinks('instagram.com/a\ninstagram.com/b, facebook.com/a  a.com b.com c.com d.com nonsense')
  assert.deepEqual(links.map((x) => x.platform), ['instagram', 'facebook', 'website', 'website', 'website'])
  assert.equal(skipped, 2)
  assert.deepEqual(savedLinks([{ platform: 'instagram', url: 'https://instagram.com/a' }, { url: 'javascript:x' }]).length, 1)
  assert.deepEqual(savedLinks(null), [])
})

test('link names read like handles', () => {
  assert.equal(linkName({ platform: 'instagram', url: 'https://instagram.com/wilsonlawn' }), '@wilsonlawn')
  assert.equal(linkName({ platform: 'linkedin', url: 'https://linkedin.com/in/jane-doe' }), '@jane-doe')
  assert.equal(linkName({ platform: 'youtube', url: 'https://youtube.com/@wilson' }), '@wilson')
  assert.equal(linkName({ platform: 'website', url: 'https://www.wilsonlawn.com/about' }), 'wilsonlawn.com')
})

const PAGE = `<!doctype html><html><head>
<title>Home | Wilson Lawn &amp; Garden</title>
<meta property="og:site_name" content="Wilson Lawn &amp; Garden">
<meta name="description" content="Lawn care, mulch and stone walls in Rochester.">
<link rel="icon" href="/favicon.ico">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"LandscapingBusiness","name":"Wilson Lawn & Garden","logo":{"@type":"ImageObject","url":"https://wilsonlawn.com/logo.png"},"address":{"addressLocality":"Rochester","addressRegion":"NY"},"sameAs":["https://www.instagram.com/wilsonlawn","https://facebook.com/wilsonlawn"]}</script>
</head><body>
<a href="https://www.facebook.com/sharer/sharer.php?u=x">Share</a>
<a href="https://www.tiktok.com/@wilsonlawn">TikTok</a>
</body></html>`

test('a website describes itself: name, description, logo, area and socials', () => {
  const info = parseSiteHtml(PAGE, 'https://wilsonlawn.com/')
  assert.equal(info.name, 'Wilson Lawn & Garden')
  assert.equal(info.description, 'Lawn care, mulch and stone walls in Rochester.')
  assert.equal(info.logo, 'https://wilsonlawn.com/logo.png')
  assert.equal(info.area, 'Rochester, NY')
  assert.deepEqual(info.links.map((x) => x.platform), ['instagram', 'facebook', 'tiktok'])
})

test('a plain page still gives a name and the biggest icon', () => {
  const info = parseSiteHtml('<title>Jane Doe Carpentry - Custom Stairs</title><link rel="apple-touch-icon" href="/t.png"><link rel="icon" type="image/svg+xml" href="/i.svg">', 'https://janedoe.com')
  assert.equal(info.name, 'Jane Doe Carpentry')
  assert.equal(info.logo, 'https://janedoe.com/t.png')
  assert.equal(info.area, null)
})

test('internal network addresses are never fetched', () => {
  for (const ip of ['127.0.0.1', '10.1.2.3', '172.20.0.1', '192.168.1.1', '169.254.169.254', '100.64.0.1', '::1', 'fd00::1', '::ffff:10.0.0.1', '0.0.0.0']) assert.ok(isPrivateIp(ip), ip)
  for (const ip of ['8.8.8.8', '151.101.1.69', '2606:4700::1111']) assert.ok(!isPrivateIp(ip), ip)
})

test('business pages need a name; logos must be hosted by us', () => {
  assert.equal(parseBusinessInput({}, true).ok, false)
  const ok = parseBusinessInput({ name: ' Wilson Lawn ', handle: 'Wilson-Lawn', links: 'instagram.com/w', trades: ['#Mowing', 'mowing'] }, true)
  assert.ok(ok.ok)
  assert.equal(ok.data.name, 'Wilson Lawn')
  assert.equal(ok.data.handle, 'wilson-lawn')
  assert.deepEqual(ok.data.trades, ['mowing'])
  assert.equal(ok.data.links[0].platform, 'instagram')
  assert.equal(parseBusinessInput({ name: 'W', logo: 'https://evil.example/x.png' }, false).ok, false)
  assert.ok(parseBusinessInput({ logo: 'https://res.cloudinary.com/demo/image/upload/v1/x.png' }, false).ok)
  assert.deepEqual(Object.keys(parseProfileFields({ about: 'x' })), ['about'])
})
