// One time only, run by a maintainer who is logged in to npm (`npm login`).
// npm only accepts a trusted publisher for a package that already exists, so this
// publishes an empty 0.0.0 of each package to create it. Real releases then come
// from the release workflow through trusted publishing.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

for (const dir of readdirSync('packages')) {
  const pkg = JSON.parse(readFileSync(join('packages', dir, 'package.json'), 'utf8'));
  if (pkg.private) continue;
  try {
    execFileSync('npm', ['view', pkg.name, 'name'], { stdio: 'ignore' });
    console.log(`${pkg.name} already exists on npm`);
    continue;
  } catch {
    // Not on npm yet: claim it below.
  }
  const stub = mkdtempSync(join(tmpdir(), 'sweepframe-claim-'));
  writeFileSync(
    join(stub, 'package.json'),
    JSON.stringify(
      {
        name: pkg.name,
        version: '0.0.0',
        description:
          'Placeholder. The first real release is on its way; see https://sweepframe.dev',
        license: pkg.license,
        repository: pkg.repository,
        homepage: pkg.homepage,
      },
      null,
      2,
    ),
  );
  writeFileSync(
    join(stub, 'README.md'),
    `# ${pkg.name}\n\nPlaceholder. See https://sweepframe.dev\n`,
  );
  execFileSync('npm', ['publish', '--access', 'public'], { cwd: stub, stdio: 'inherit' });
}
