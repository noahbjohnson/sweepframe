// Publishes every workspace package whose current version is not yet on npm.
// pnpm packs each one, which turns workspace: ranges into real versions, and the
// npm CLI publishes the tarball, so npm trusted publishing (OIDC) does the
// authentication and adds provenance. Prints "New tag:" lines that the Changesets
// action reads to push tags and write GitHub releases.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: 'inherit', ...opts });
const out = (cmd, args) => execFileSync(cmd, args, { encoding: 'utf8' }).trim();

const dryRun = process.argv.includes('--dry-run');
const packDir = mkdtempSync(join(tmpdir(), 'sweepframe-pack-'));
const published = [];

for (const dir of readdirSync('packages')) {
  const pkg = JSON.parse(readFileSync(join('packages', dir, 'package.json'), 'utf8'));
  if (pkg.private) continue;
  const id = `${pkg.name}@${pkg.version}`;
  let exists = false;
  try {
    exists = out('npm', ['view', id, 'version']) === pkg.version;
  } catch {
    exists = false;
  }
  if (exists) {
    console.log(`${id} is already on npm`);
    continue;
  }
  run('pnpm', ['pack', '--pack-destination', packDir], { cwd: join('packages', dir) });
  const tarball = readdirSync(packDir).find(
    (file) =>
      file.startsWith(pkg.name.replace('@', '').replace('/', '-')) && file.includes(pkg.version),
  );
  const args = ['publish', join(packDir, tarball), '--access', 'public'];
  if (dryRun) args.push('--dry-run');
  run('npm', args);
  published.push(id);
}

if (published.length > 0 && !dryRun) {
  for (const id of published) {
    const at = id.lastIndexOf('@');
    const tag = id;
    try {
      run('git', ['tag', tag]);
    } catch {
      // The tag already exists.
    }
    console.log(`New tag: ${id.slice(0, at)}@${id.slice(at + 1)}`);
  }
}
