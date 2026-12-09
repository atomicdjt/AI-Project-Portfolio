import assert from 'node:assert/strict';
import test from 'node:test';
import registry from '../../apps/portfolio-hub/src/professionalEvidence.json' with { type: 'json' };
import { validateEvidence } from '../check-professional-evidence.mjs';

test('the public evidence registry satisfies its schema', () => {
  validateEvidence(registry);
});

for (const [name, change, error] of [
  ['private records', (records) => { records[0].visibility = 'private'; }, /Only public/],
  ['duplicate identifiers', (records) => { records.push(records[0]); }, /Duplicate identifier/],
  ['unverified release credits', (records) => { records.find((record) => record.releaseCredit).releaseCredit = 'v0.0.0'; }, /requires matching upstream release notes/],
  ['merge dates on open PRs', (records) => { records.find((record) => record.status === 'open').mergedAt = '2026-12-01T01:00:00Z'; }, /Merge date requires/],
  ['credential-bearing URLs', (records) => { records[0].url = 'https://user:password@github.com/owner/repo/pull/1'; }, /cannot carry credentials/],
]) {
  test('rejects ' + name, () => {
    const copy = structuredClone(registry);
    change(copy.records);
    assert.throws(() => validateEvidence(copy), error);
  });
}
