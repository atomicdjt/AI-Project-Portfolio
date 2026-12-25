import { readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const profileIndex = args.indexOf('--profile');
if (profileIndex < 0 || !args[profileIndex + 1]) {
  throw new Error('Usage: node scripts/sync-profile-mirror.mjs --profile <README.md> [--write]');
}
const source = readFileSync(args[profileIndex + 1], 'utf8').replace(/\r\n/gu, '\n');
const repository = 'https://github.com/atomicdjt/atomicdjt';
const mirrored = source
  .replace(/src="\.\/assets\/([^"\n]+)"/gu, 'src="https://raw.githubusercontent.com/atomicdjt/atomicdjt/main/assets/$1"')
  .replace(/\]\((writing\/[^)]+|writing\/|PROFILE-[^)]+\.md)\)/gu, (_, path) =>
    '](' + repository + (path.endsWith('/') ? '/tree/main/' : '/blob/main/') + path + ')');
const target = new URL('../docs/github-profile/README.md', import.meta.url);
if (args.includes('--write')) {
  writeFileSync(target, mirrored);
} else if (readFileSync(target, 'utf8').replace(/\r\n/gu, '\n') !== mirrored) {
  throw new Error('Profile mirror is stale. Regenerate with --write.');
}
