// Publishes every workspace package whose current version is not yet on npm.
// pnpm packs each one, which turns workspace: ranges into real versions, and the
// npm CLI publishes the tarball, so npm trusted publishing (OIDC) does the
// authentication and adds provenance.
//
// The Changesets action (v2) learns what was released from a file: it passes its path
// in CHANGESETS_OUTPUT and reads one JSON line per tag from it, then pushes the tags and
// writes the GitHub releases. A package that is on npm but has no tag on GitHub is
// reported too, so a release whose tags were missed is repaired by the next run.
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: 'inherit', ...opts });
const out = (cmd, args) => execFileSync(cmd, args, { encoding: 'utf8' }).trim();

const dryRun = process.argv.includes('--dry-run');
const packDir = mkdtempSync(join(tmpdir(), 'sweepframe-pack-'));
const released = [];

/** True when the tag is already on the remote. The CI checkout does not fetch tags. */
function tagged(tag) {
  try {
    return out('git', ['ls-remote', '--tags', 'origin', `refs/tags/${tag}`]) !== '';
  } catch {
    // Without a reachable remote, assume it is tagged, so nothing is reported twice.
    return true;
  }
}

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
    if (!dryRun && !tagged(id)) {
      console.log(`${id} has no tag yet; reporting it`);
      released.push({ name: pkg.name, tag: id });
    }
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
  released.push({ name: pkg.name, tag: id });
}

if (!dryRun) {
  for (const { name, tag } of released) {
    console.log(`New tag: ${tag}`);
    if (process.env.CHANGESETS_OUTPUT) {
      appendFileSync(
        process.env.CHANGESETS_OUTPUT,
        `${JSON.stringify({ type: 'git-tag', tag, packageName: name })}\n`,
      );
    }
  }
}
