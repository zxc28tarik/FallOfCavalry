#!/usr/bin/env node
// Generate the campaign release from the real Vite source, never from old HTML.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, lstatSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
const target = resolve(root, 'playable');
const tempRoot = resolve(root, 'tmp');
const inputRoots = [
  'index.html', 'package.json', 'package-lock.json', 'vite.config.mjs',
  'tools/export-build.mjs', 'js', 'css', 'assets',
];

function sourceFiles(path) {
  const absolute = resolve(root, path);
  if (!existsSync(absolute)) throw new Error('Missing release input: ' + path);
  return readdirOrFile(absolute);
}

function readdirOrFile(path) {
  // Only normal files inside the declared source tree are build inputs.
  const entry = lstatSync(path);
  if (entry.isDirectory()) return readdirSync(path).sort().flatMap(name => readdirOrFile(join(path, name)));
  if (entry.isFile()) return [path];
  throw new Error('Unsupported release input: ' + path);
}

function fingerprint() {
  const files = inputRoots.flatMap(sourceFiles).sort();
  const hash = createHash('sha256');
  for (const file of files) {
    const name = relative(root, file).split(sep).join('/');
    const bytes = readFileSync(file);
    hash.update(JSON.stringify([name, bytes.length]) + '\n');
    hash.update(bytes);
  }
  return { sha256: hash.digest('hex'), inputCount: files.length };
}

const source = fingerprint();
const version = source.sha256.slice(0, 16);
const builtAt = new Date().toISOString();
mkdirSync(tempRoot, { recursive: true });
const staging = mkdtempSync(join(tempRoot, 'playable-'));
const backup = join(staging, 'previous');
const output = join(staging, 'next');

try {
  await build({
    root,
    configFile: resolve(root, 'vite.config.mjs'),
    mode: 'production',
    build: { outDir: output, emptyOutDir: true },
    plugins: [{
      name: 'foc-release-version',
      enforce: 'pre',
      transform(code, id) {
        const path = id.split('?')[0].split(sep).join('/');
        if (!path.endsWith('/js/constants/systems.js')) return null;
        const marker = "version: '0.0.0-dev',\n  builtAt: null,";
        if (!code.includes(marker)) throw new Error('BUILD_INFO marker changed; update the release producer.');
        return code.replace(marker, 'version: ' + JSON.stringify(version) + ',\n  builtAt: ' + JSON.stringify(builtAt) + ',');
      },
    }],
  });

  if (!existsSync(join(output, 'index.html'))) throw new Error('Vite did not emit index.html');
  for (const name of ['favicon.ico', 'favicon.png', 'favicon.svg']) {
    const file = resolve(root, name);
    if (existsSync(file)) cpSync(file, join(output, name));
  }
  const after = fingerprint();
  if (source.sha256 !== after.sha256) throw new Error('Source changed during export; rebuild from a stable checkout.');
  const release = { version, sourceSha256: source.sha256, inputCount: source.inputCount, builtAt, entry: 'index.html', format: 'vite-static-http' };
  writeFileSync(join(output, 'release.json'), JSON.stringify(release, null, 2) + '\n');
  writeFileSync(join(output, 'RELEASE.txt'), [
    'FallOfCavalry — generated campaign release',
    'version=' + version,
    'sourceSha256=' + source.sha256,
    'builtAt=' + builtAt,
    '',
    'Serve this directory over HTTP: python -m http.server 8080',
    'Open http://localhost:8080/ — do not open file:// directly.',
    'The separate WebGL RTS checkpoint is not this build.',
    '',
  ].join('\n'));

  // Keep the last good release until the new one is fully produced.
  if (existsSync(target)) renameSync(target, backup);
  try {
    renameSync(output, target);
  } catch (error) {
    if (existsSync(backup)) renameSync(backup, target);
    throw error;
  }
  console.log('[export-build] playable/index.html — ' + version);
  console.log('[export-build] Commit source changes and playable/ together; never edit generated bundles.');
} finally {
  rmSync(staging, { recursive: true, force: true });
}
