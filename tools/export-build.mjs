#!/usr/bin/env node
// Generate the campaign release from the real Vite source, never from old HTML.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, lstatSync, writeFileSync } from 'node:fs';
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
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
  const optional = ['favicon.ico', 'favicon.png', 'favicon.svg'].filter(name => existsSync(resolve(root, name)));
  const files = [...inputRoots, ...optional].flatMap(sourceFiles).sort();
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
const singleOutput = join(staging, 'single');
const standaloneName = 'FallOfCavalry_PLAYABLE.html';
let preserveBackup = false;

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const mimeTypes = {
  '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
};
const dataUrl = (bytes, mime) => 'data:' + mime + ';base64,' + bytes.toString('base64');
const safeScript = value => value.replace(/<\/script/gi, '<\\/script');
const safeStyle = value => value.replace(/<\/style/gi, '<\\/style');

function versionPlugin() {
  return {
    name: 'foc-release-version',
    enforce: 'pre',
    transform(code, id) {
      if (!id.split('?')[0].split(sep).join('/').endsWith('/js/constants/systems.js')) return null;
      const marker = "version: '0.0.0-dev',\n  builtAt: null,";
      if (!code.includes(marker)) throw new Error('BUILD_INFO marker changed; update the release producer.');
      return code.replace(marker, 'version: ' + JSON.stringify(version) + ',\n  builtAt: ' + JSON.stringify(builtAt) + ',');
    },
  };
}

// Phaser 3.90 accepts image data URLs and parsed atlas JSON objects.
// Only asset delivery differs in the standalone build.
function embeddedBattleAssets() {
  const dir = resolve(root, 'assets/battle');
  const atlases = {};
  if (existsSync(dir)) {
    for (const name of readdirSync(dir).sort().filter(name => name.endsWith('.json'))) {
      const key = name.slice(0, -5);
      const image = join(dir, key + '.png');
      if (!existsSync(image)) throw new Error('Missing texture for atlas ' + key);
      atlases[key] = {
        image: dataUrl(readFileSync(image), 'image/png'),
        json: JSON.parse(readFileSync(join(dir, name), 'utf8')),
      };
    }
  }
  return {
    name: 'foc-standalone-atlases',
    enforce: 'pre',
    transform(code, id) {
      if (!id.split('?')[0].split(sep).join('/').endsWith('/js/battle/battle-scene-assets.js')) return null;
      const before = '        `assets/battle/${atlasKey}.png`,\n        `assets/battle/${atlasKey}.json`,';
      if (!code.includes(before)) throw new Error('Battle asset loader changed; update the standalone asset producer.');
      const after = '        __focAtlases[atlasKey]?.image ?? `assets/battle/${atlasKey}.png`,\n        __focAtlases[atlasKey]?.json ?? `assets/battle/${atlasKey}.json`,';
      return 'const __focAtlases = ' + JSON.stringify(atlases) + ';\n' + code.replace(before, after);
    },
  };
}

const remoteHosts = new Set(['cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com']);
const remoteCache = new Map();
const externalResources = {};
async function remoteResource(url) {
  const address = new URL(url);
  if (address.protocol !== 'https:' || !remoteHosts.has(address.hostname)) {
    throw new Error('Unexpected external release resource: ' + url);
  }
  if (!remoteCache.has(url)) remoteCache.set(url, (async () => {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(30000),
      headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' },
    });
    if (!response.ok || !remoteHosts.has(new URL(response.url).hostname)) {
      throw new Error('Unable to embed ' + url + ' (' + response.status + ')');
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    const mime = (response.headers.get('content-type') || '').split(';')[0] ||
      mimeTypes[extname(address.pathname)] || 'application/octet-stream';
    externalResources[url] = { sha256: digest(bytes), bytes: bytes.length, mime };
    return { bytes, mime };
  })());
  return remoteCache.get(url);
}

function localFile(reference, base = singleOutput) {
  const path = decodeURIComponent(reference.split(/[?#]/)[0]);
  const file = path.startsWith('/') ? resolve(singleOutput, '.' + path) : resolve(base, path);
  const rel = relative(singleOutput, file);
  if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) throw new Error('Asset outside generated build: ' + reference);
  return file;
}

function embeddedLocal(reference, base) {
  const file = localFile(reference, base);
  const mime = mimeTypes[extname(file).toLowerCase()];
  if (!mime) throw new Error('Unknown standalone asset type: ' + reference);
  return dataUrl(readFileSync(file), mime);
}

async function replaceAsync(value, expression, replace) {
  let result = '';
  let offset = 0;
  for (const match of value.matchAll(expression)) {
    result += value.slice(offset, match.index) + await replace(match);
    offset = match.index + match[0].length;
  }
  return result + value.slice(offset);
}

async function inlineStyle(css, base, remote = false) {
  if (/@import\s/i.test(css)) throw new Error('Unresolved CSS import in standalone build');
  return replaceAsync(css, /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi, async match => {
    const value = (match[1] ?? match[2] ?? match[3]).trim();
    if (!value || /^(?:data:|#)/i.test(value)) return match[0];
    if (remote || /^https?:\/\//i.test(value)) {
      const resource = await remoteResource(new URL(value, remote ? base : undefined).href);
      return 'url("' + dataUrl(resource.bytes, resource.mime) + '")';
    }
    return 'url("' + embeddedLocal(value, base) + '")';
  });
}

function attribute(tag, name) {
  const match = tag.match(new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')', 'i'));
  return match?.[1] ?? match?.[2] ?? null;
}

function replaceAttribute(tag, name, value) {
  return tag.replace(new RegExp('\\b' + name + '\\s*=\\s*(?:"[^"]*"|\'[^\']*\')', 'i'), () => name + '="' + value + '"');
}

async function makeStandalone() {
  await build({
    root,
    configFile: resolve(root, 'vite.config.mjs'),
    mode: 'production',
    build: {
      outDir: singleOutput, emptyOutDir: true, assetsInlineLimit: Number.MAX_SAFE_INTEGER,
      cssCodeSplit: false, modulePreload: false,
      rollupOptions: { output: { inlineDynamicImports: true } },
    },
    plugins: [versionPlugin(), embeddedBattleAssets()],
  });

  const input = readFileSync(join(singleOutput, 'index.html'), 'utf8');
  let modules = 0;
  const html = await replaceAsync(input, /<script\b[^>]*>[\s\S]*?<\/script\s*>|<link\b[^>]*>|<img\b[^>]*>/gi, async ([tag]) => {
    if (/^<script\b/i.test(tag)) {
      const url = attribute(tag.split('>')[0], 'src');
      if (!url) return tag;
      if (/^https?:\/\//i.test(url)) {
        const resource = await remoteResource(url);
        return '<script>\n' + safeScript(resource.bytes.toString('utf8')) + '\n</script>';
      }
      if (attribute(tag, 'type') !== 'module') throw new Error('Unexpected local script: ' + url);
      modules += 1;
      return '<script type="module">\n' + safeScript(readFileSync(localFile(url), 'utf8')) + '\n</script>';
    }
    if (/^<link\b/i.test(tag)) {
      const rel = attribute(tag, 'rel');
      const url = attribute(tag, 'href');
      if (rel === 'preconnect' || rel === 'dns-prefetch') return '';
      if (rel === 'modulepreload') throw new Error('Standalone build retained module preload: ' + url);
      if (rel === 'stylesheet' && url) {
        const external = /^https?:\/\//i.test(url);
        const file = external ? url : localFile(url);
        const css = external ? (await remoteResource(url)).bytes.toString('utf8') : readFileSync(file, 'utf8');
        return '<style>\n' + safeStyle(await inlineStyle(css, external ? url : dirname(file), external)) + '\n</style>';
      }
      if (rel === 'icon' && url && !url.startsWith('data:')) return replaceAttribute(tag, 'href', embeddedLocal(url));
      return tag;
    }
    const url = attribute(tag, 'src');
    if (url && !url.startsWith('data:')) return replaceAttribute(tag, 'src', embeddedLocal(url));
    return tag;
  });
  if (modules !== 1) throw new Error('Expected one compiled module in standalone HTML; found ' + modules);
  const content = html.replace('<head>', '<head>\n    <!-- Generated from campaign sources. Source SHA-256: ' + source.sha256 + ' -->');
  writeFileSync(join(output, standaloneName), content, 'utf8');
  return digest(Buffer.from(content, 'utf8'));
}

try {
  await build({
    root,
    configFile: resolve(root, 'vite.config.mjs'),
    mode: 'production',
    build: { outDir: output, emptyOutDir: true },
    plugins: [versionPlugin()],
  });
  const standaloneSha256 = await makeStandalone();

  if (!existsSync(join(output, 'index.html'))) throw new Error('Vite did not emit index.html');
  for (const name of ['favicon.ico', 'favicon.png', 'favicon.svg']) {
    const file = resolve(root, name);
    if (existsSync(file)) cpSync(file, join(output, name));
  }
  const after = fingerprint();
  if (source.sha256 !== after.sha256) throw new Error('Source changed during export; rebuild from a stable checkout.');
  const release = { version, sourceSha256: source.sha256, inputCount: source.inputCount, builtAt, entry: 'index.html', format: 'vite-static-http+standalone-html', standalone: standaloneName, standaloneSha256, externalResources };
  writeFileSync(join(output, 'release.json'), JSON.stringify(release, null, 2) + '\n');
  writeFileSync(join(output, 'RELEASE.txt'), [
    'FallOfCavalry — generated campaign release',
    'version=' + version,
    'sourceSha256=' + source.sha256,
    'builtAt=' + builtAt,
    '',
    'Direct play: open ' + standaloneName + ' in a browser.',
    'HTTP alternative: serve this directory with python -m http.server 8080.',
    'Do not open the multi-file index.html directly.',
    'The separate WebGL RTS checkpoint is not this build.',
    '',
  ].join('\n'));

  // Keep the last good release until the new one is fully produced.
  if (existsSync(target)) renameSync(target, backup);
  try {
    renameSync(output, target);
  } catch (error) {
    if (existsSync(backup)) {
      try { renameSync(backup, target); }
      catch (restoreError) {
        preserveBackup = true;
        throw new AggregateError([error, restoreError], 'Release recovery required; previous output remains at ' + backup);
      }
    }
    throw error;
  }
  console.log('[export-build] playable/index.html + ' + standaloneName + ' — ' + version);
  console.log('[export-build] Commit source changes and playable/ together; never edit generated bundles.');
} finally {
  if (!preserveBackup) rmSync(staging, { recursive: true, force: true });
}
