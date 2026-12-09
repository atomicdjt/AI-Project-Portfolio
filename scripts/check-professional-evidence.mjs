import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import registry from '../apps/portfolio-hub/src/professionalEvidence.json' with { type: 'json' };
import { featuredContributions } from '../apps/portfolio-hub/src/professionalEvidence.js';

const markdownPath = new URL('../docs/professional-evidence/contributions.md', import.meta.url);
const recordKeys = new Set(['id', 'kind', 'visibility', 'url', 'title', 'status', 'verifiedOn',
  'confidence', 'method', 'mergedAt', 'name', 'summary', 'validation', 'limitation',
  'evidence', 'releaseCredit', 'review', 'featured']);
const statuses = {
  'pull-request': ['open', 'merged', 'closed-unmerged'],
  issue: ['open', 'closed'],
  collaboration: ['discussion', 'acknowledged'],
  project: ['released', 'validated-prototype'],
};

function publicSource(raw) {
  assert.equal(typeof raw, 'string');
  const url = new URL(raw);
  assert.equal(url.origin, 'https://github.com', 'Expected a public GitHub source');
  assert.ok(!url.username && !url.password && !url.search, 'Source cannot carry credentials or queries');
  return url;
}

function plainText(value) {
  assert.ok(typeof value === 'string' && value.trim() && !/[\r\n<>]/u.test(value), 'Expected plain text');
}

export function validateEvidence(data) {
  assert.deepEqual(Object.keys(data).sort(), ['records', 'schemaVersion']);
  assert.equal(data.schemaVersion, 1);
  assert.ok(Array.isArray(data.records) && data.records.length > 0);
  const identifiers = new Set();
  const sources = new Set();
  const ranks = new Set();
  for (const record of data.records) {
    for (const key of Object.keys(record)) assert.ok(recordKeys.has(key), 'Unknown field: ' + key);
    assert.equal(record.visibility, 'public', 'Only public records belong in this repository');
    assert.equal(record.confidence, record.kind === 'project' ? 'repository-record' : 'upstream-record');
    assert.ok(Object.hasOwn(statuses, record.kind) && statuses[record.kind].includes(record.status));
    assert.match(record.id, /^[a-z0-9._-]+(?:\/[a-z0-9._-]+)+$/u);
    const source = publicSource(record.url);
    const sourcePath = source.pathname.toLowerCase();
    assert.ok(!identifiers.has(record.id), 'Duplicate identifier: ' + record.id);
    assert.ok(!sources.has(sourcePath), 'Duplicate source: ' + record.url);
    identifiers.add(record.id);
    sources.add(sourcePath);
    if (record.kind === 'project') {
      assert.match(sourcePath, /^\/[^/]+\/[^/]+$/u);
      assert.equal(record.id, sourcePath.slice(1));
    }
    if (record.kind === 'pull-request' || record.kind === 'issue') {
      const segment = record.kind === 'pull-request' ? 'pull' : 'issues';
      assert.match(sourcePath, RegExp('^/[^/]+/[^/]+/' + segment + '/[1-9][0-9]*$'));
      assert.equal(record.id, sourcePath.slice(1));
    }
    for (const key of ['title', 'method']) plainText(record[key]);
    for (const key of ['name', 'summary', 'validation', 'limitation', 'releaseCredit']) {
      if (Object.hasOwn(record, key)) plainText(record[key]);
    }
    assert.match(record.verifiedOn, /^\d{4}-\d{2}-\d{2}$/u);
    assert.equal(new Date(record.verifiedOn).toISOString().slice(0, 10), record.verifiedOn);
    if (record.status === 'merged') {
      assert.match(record.mergedAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/u);
      const merged = new Date(record.mergedAt).toISOString();
      assert.equal(merged.replace('.000Z', 'Z'), record.mergedAt);
      assert.ok(merged.slice(0, 10) <= record.verifiedOn);
    } else {
      assert.ok(!Object.hasOwn(record, 'mergedAt'), 'Merge date requires merged status');
    }
    if (record.review !== undefined) {
      assert.ok(['approved', 'changes-requested', 'review-required'].includes(record.review));
      assert.ok(record.kind === 'pull-request' && record.status === 'open');
    }
    if (record.evidence !== undefined) {
      assert.ok(Array.isArray(record.evidence) && record.evidence.length > 0);
      const links = new Set();
      for (const entry of record.evidence) {
        assert.ok(Array.isArray(entry) && entry.length === 2);
        const [label, href] = entry;
        plainText(label);
        publicSource(href);
        assert.ok(href !== record.url && !links.has(href), 'Duplicate evidence link: ' + href);
        links.add(href);
      }
    }
    if (record.kind === 'project') {
      plainText(record.summary);
      plainText(record.limitation);
      if (record.status === 'released') {
        assert.ok(record.evidence?.some(([, href]) => publicSource(href).pathname.startsWith(source.pathname + '/releases/tag/')),
          'Project release requires a release URL in its own repository');
      }
    }
    if (record.releaseCredit !== undefined) {
      assert.equal(record.status, 'merged');
      const release = '/releases/tag/' + record.releaseCredit;
      const upstream = source.pathname.split('/').slice(0, 3).join('/');
      assert.ok(record.evidence?.some(([, href]) => publicSource(href).pathname === upstream + release), 'Release credit requires matching upstream release notes');
    }
    if (record.featured !== undefined) {
      assert.ok(Number.isSafeInteger(record.featured) && record.featured > 0);
      assert.ok(!ranks.has(record.featured), 'Duplicate feature rank');
      ranks.add(record.featured);
      assert.equal(record.status, 'merged');
      for (const key of ['name', 'summary', 'validation']) plainText(record[key]);
    }
  }
}

const markdown = (value) => value.replace(/[\\|\[\]*_\x60]/gu, '\\$&');
const link = (label, href) => '[' + markdown(label) + '](' + href + ')';

function inventory() {
  const prs = registry.records.filter((record) => record.kind === 'pull-request');
  const merged = prs.filter((record) => record.status === 'merged');
  const repositories = new Set(merged.map((record) => record.id.split('/').slice(0, 2).join('/')));
  const summary = merged.length + ' authored merges across ' + repositories.size + ' external repositories.';
  const headers = [
    '# Contribution inventory', '',
    summary + ' The inventory covers public authored PRs and issues returned by GitHub search, plus selected discussion and attribution records.', '',
    'Release credit identifies a specific upstream release note. Blank validation and release fields indicate evidence still to be reconciled.', '',
    '| Record | Status | Merged (UTC) | Evidence and scope | Checked |',
    '| --- | --- | --- | --- | --- |',
  ];
  for (const record of registry.records.filter((entry) => entry.kind !== 'project')) {
    const detail = [record.summary, record.validation, record.limitation].filter(Boolean).map(markdown);
    if (record.releaseCredit) detail.push('Release credit for ' + markdown(record.releaseCredit) + '.');
    for (const [label, href] of record.evidence ?? []) detail.push(link(label, href));
    const status = record.status + (record.review ? ' (' + record.review + ')' : '');
    headers.push('| ' + [link(record.title, record.url), status, record.mergedAt?.slice(0, 10) ?? '', detail.join(' '), record.verifiedOn].join(' | ') + ' |');
  }
  headers.push('', '## Project evidence', '', '| Project | Maturity | Evidence and scope | Checked |', '| --- | --- | --- | --- |');
  for (const record of registry.records.filter((entry) => entry.kind === 'project')) {
    const detail = [markdown(record.summary), markdown(record.limitation), ...record.evidence.map(([label, href]) => link(label, href))];
    headers.push('| ' + [link(record.title, record.url), record.status, detail.join(' '), record.verifiedOn].join(' | ') + ' |');
  }
  return [...headers, ''].join('\n');
}

function profileSection() {
  return featuredContributions.map((record) => {
    const [[label, source], ...evidence] = record.links;
    return '- **' + link(label, source) + '** — ' + markdown(record.text) +
      evidence.map(([name, href]) => ' ' + link(name, href) + '.').join('');
  }).join('\n');
}

function synchronizeProfile(path, write) {
  const raw = readFileSync(path, 'utf8');
  const original = raw.replace(/\r\n/gu, '\n');
  const marker = /<!-- evidence:start -->\n[\s\S]*?\n<!-- evidence:end -->/gu;
  assert.equal([...original.matchAll(marker)].length, 1, 'Expected one generated evidence block');
  const updated = original.replace(marker, () => '<!-- evidence:start -->\n' + profileSection() + '\n<!-- evidence:end -->');
  if (write) writeFileSync(path, raw.includes('\r\n') ? updated.replace(/\n/gu, '\r\n') : updated);
  else assert.equal(updated, original, 'Profile contribution evidence is stale');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const write = args[0] === '--write';
  if (write) args.shift();
  assert.ok(args.length === 0 || (args.length === 2 && args[0] === '--profile'),
    'Usage: node scripts/check-professional-evidence.mjs [--write] [--profile path]');
  validateEvidence(registry);
  const expected = inventory();
  if (write) writeFileSync(markdownPath, expected);
  else assert.equal(readFileSync(markdownPath, 'utf8').replace(/\r\n/gu, '\n'), expected, 'Regenerate the contribution inventory with --write');
  if (args.length) synchronizeProfile(args[1], write);
  console.log('Verified ' + registry.records.length + ' professional evidence records and generated content.');
}
