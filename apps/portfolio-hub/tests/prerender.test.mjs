import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const origin = 'https://ai-project-portfolio-portfolio-hub.vercel.app';

for (const [route, file, heading] of [
  ['/', 'index.html', 'Applied AI Systems &amp; Software Reliability'],
  ['/review', 'review.html', 'A five-minute technical proof review.'],
]) {
  test(`${route} serves meaningful content and its own metadata without JavaScript`, async () => {
    const html = await read(`../dist/${file}`);
    assert.ok(html.includes(`<h1>${heading}</h1>`));
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.ok(html.includes(`<link rel="canonical" href="${origin}${route}"`));
    assert.ok(html.includes(`<meta property="og:url" content="${origin}${route}"`));
    for (const [slug, sourceSlug] of [
      ['validation-ledger', 'validation-ledger'],
      ['agent-session-bridge', 'trajectory-fidelity-bridge'],
      ['buildworld-ai', 'buildworld-ai'],
      ['weavestudio', 'weavestudio'],
    ]) {
      assert.ok(html.includes(`href="/projects/${slug}"`), `Missing canonical link: ${slug}`);
      assert.ok(html.includes(`href="https://github.com/atomicdjt/${sourceSlug}"`), `Missing source link: ${slug}`);
    }
    assert.doesNotMatch(html, /<div id="root"><\/div>/);
    assert.match(html, /<script type="module"[^>]*src="\/assets\//);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(schema.url, `${origin}${route}`);
    if (route === '/review') {
      assert.match(html, /<title>Technical proof review \| David Turner<\/title>/);
      assert.match(html, /do not claim verified revenue/);
    } else {
      assert.match(html, /lancedb\/lancedb\/pull\/4961/);
      assert.ok(html.indexOf('id="external-proof"') < html.indexOf('id="flagships"'));
      assert.match(html, /href="\/David-Turner-Resume\.pdf"/);
      assert.match(html, /griddynamics\/rosetta\/pull\/320/);
    }
  });
}

test('review routes resolve to their rendered document before the SPA fallback', async () => {
  const { rewrites } = JSON.parse(await read('../vercel.json'));
  for (const path of ['/review', '/review/']) {
    const match = rewrites.find((rule) => rule.source === path || rule.source === '/(.*)');
    assert.equal(match?.destination, '/review.html');
  }
});

test('existing static flagship documents survive the build', async () => {
  for (const slug of ['validation-ledger', 'agent-session-bridge', 'buildworld-ai', 'weavestudio']) {
    const html = await read(`../dist/projects/${slug}.html`);
    assert.match(html, /<h1[ >]/);
    assert.ok(html.includes(`${origin}/projects/${slug}`));
  }
});

test('case studies have canonical metadata, deep links, and upstream sources', async () => {
  const html = await read('../dist/case-studies.html');
  assert.match(html, /<h1>Engineering case studies<\/h1>/);
  assert.match(html, /<title>Engineering Case Studies \| David Turner<\/title>/);
  assert.ok(html.includes('<link rel="canonical" href="' + origin + '/case-studies"'));
  for (const id of ['project-synapse', 'allen-peer-history', 'dynamos-audit', 'autonomous-computational-discovery-lab', 'home-assistant', 'silent-failure', 'lancedb', 'openclaw', 'trajectory-fidelity-bridge', 'validation-ledger', 'crewai-stripe-recovery-fixture', 'verovo']) {
    assert.ok(html.includes('id="' + id + '"'), 'missing article ' + id);
    assert.ok(html.includes('href="/case-studies#' + id + '"'), 'missing navigation to ' + id);
  }
  assert.match(html, /lancedb\/lancedb\/actions\/runs\/45604732052/);
  assert.match(html, /home-assistant\/frontend\/pull\/57204/);
  assert.match(html, /davidturnerwrites\.substack\.com\/p\/the-silent-failure-problem-why-passing/);
  const { rewrites } = JSON.parse(await read('../vercel.json'));
  for (const path of ['/case-studies', '/case-studies/']) {
    assert.equal(rewrites.find((rule) => rule.source === path || rule.source === '/(.*)')?.destination, '/case-studies.html');
  }
  assert.match(await read('../dist/David-Turner-Resume.pdf'), /^%PDF-/);
});
