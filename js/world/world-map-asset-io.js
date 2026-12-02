export function nowMs() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

function toHex(buffer) {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256Hex(arrayBuffer) {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle || typeof subtle.digest !== 'function') return null;
  return toHex(await subtle.digest('SHA-256', arrayBuffer));
}

function formatBytes(bytes) {
  return `${Math.round((Number(bytes) || 0) / 1024 / 1024 * 100) / 100} MiB`;
}
function appendCacheBust(url, token) {
  if (!token) return url;
  const raw = String(url || '');
  if (!raw) return raw;
  if (raw.startsWith('data:') || raw.startsWith('blob:')) return raw;
  const sep = raw.includes('?') ? '&' : '?';
  return `${raw}${sep}v=${encodeURIComponent(String(token).slice(0, 16))}`;
}
async function readResponseArrayBuffer(response, {
  assetName,
  expectedBytes,
  onProgress,
  onLog,
} = {}) {
  const contentLength = Number(response.headers?.get?.('content-length'));
  const total = Number.isFinite(contentLength) && contentLength > 0
    ? contentLength
    : Number(expectedBytes) || 0;

  if (!response.body?.getReader) {
    const buffer = await response.arrayBuffer();
    onProgress?.({ assetName, loaded: buffer.byteLength, total: total || buffer.byteLength });
    return buffer;
  }

  const reader = response.body.getReader();
  const chunks = [];
  let loaded = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    chunks.push(value);
    loaded += value.byteLength;
    onProgress?.({ assetName, loaded, total });
  }

  const out = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  onLog?.(`[WorldMapAssetLoader] ${assetName} fetched ${formatBytes(loaded)}`);
  return out.buffer;
}

export async function fetchArrayBuffer(url, fetchImpl = globalThis.fetch, options = {}) {
  if (typeof fetchImpl !== 'function') {
    throw new Error('World map asset loader needs fetch()');
  }
  const requestUrl = appendCacheBust(url, options.cacheBust);
  options.onLog?.(`[WorldMapAssetLoader] Fetch started: ${options.assetName || requestUrl}`);
  const response = await fetchImpl(requestUrl, { cache: 'no-cache' });
  if (!response?.ok) {
    throw new Error(`Failed to load world map asset ${requestUrl}: ${response?.status || 'network_error'}`);
  }
  return readResponseArrayBuffer(response, options);
}

export async function fetchJson(url, fetchImpl = globalThis.fetch, options = {}) {
  if (typeof fetchImpl !== 'function') {
    throw new Error('World map asset loader needs fetch()');
  }
  const requestUrl = appendCacheBust(url, options.cacheBust);
  options.onLog?.(`[WorldMapAssetLoader] Fetch started: ${options.assetName || requestUrl}`);
  const response = await fetchImpl(requestUrl, { cache: 'no-cache' });
  if (!response?.ok) {
    throw new Error(`Failed to load world map JSON ${requestUrl}: ${response?.status || 'network_error'}`);
  }
  const json = await response.json();
  options.onLog?.(`[WorldMapAssetLoader] ${options.assetName || 'JSON'} fetched`);
  return json;
}
