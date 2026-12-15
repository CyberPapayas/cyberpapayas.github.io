import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const tarballs = [];

try {
  for (const name of ['brand', 'production']) {
    const repo = `CyberPapayas/${name}`;
    const release = JSON.parse(execFileSync('gh', [
      'release', 'view', '--repo', repo, '--json', 'tagName,isDraft,isPrerelease',
    ], { encoding: 'utf8' }));
    const tag = release.tagName;
    if (release.isDraft || release.isPrerelease || !/^v\d+\.\d+\.\d+$/.test(tag)) {
      throw new Error(`${repo} returned an unexpected release tag: ${tag}`);
    }

    const directory = `../${name}`;
    const asset = `cyberpapayas-${name}-${tag.slice(1)}.tgz`;
    mkdirSync(directory, { recursive: true });
    console.log(`Downloading ${asset} from ${repo}`);
    execFileSync('gh', [
      'release', 'download', tag, '--repo', repo, '--pattern', asset,
      '--dir', directory, '--clobber',
    ], { stdio: 'inherit' });
    tarballs.push(`${directory}/${asset}`);
  }

  execFileSync(process.execPath, [process.env.npm_execpath, 'install', ...tarballs], { stdio: 'inherit' });
  execFileSync(process.execPath, [process.env.npm_execpath, 'run', 'build'], { stdio: 'inherit' });
} catch (error) {
  console.error(`Could not update private packages: ${error.message}`);
  process.exitCode = 1;
}
