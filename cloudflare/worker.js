const ORIGIN = "https://maxpayne2.cc";
const MAP_CACHE_KEY = new Request("https://mp2-proxy-internal.invalid/v1/asset-map");

function isolated(response, noCache = false) {
  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  if (noCache) headers.set("Cache-Control", "no-store");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function getAssetMap() {
  const cache = caches.default;
  const cached = await cache.match(MAP_CACHE_KEY);
  if (cached) return cached.json();

  const response = await fetch(ORIGIN + "/", {
    headers: { "Accept": "text/html", "User-Agent": "MP2-Cloudflare-Asset-Proxy/1.0" },
    redirect: "follow"
  });
  if (!response.ok) {
    throw new Error("Upstream homepage returned HTTP " + response.status);
  }

  const html = await response.text();
  const find = (pattern, label) => {
    const match = html.match(pattern);
    if (!match) throw new Error("Could not discover upstream " + label + " in maxpayne2.cc homepage");
    return "/" + match[0].replace(/^\/+/, "");
  };

  const map = {
    gameIndex: find(/game-files\.[a-f0-9]{8,64}\.json/i, "game-file index"),
    imageIndex: find(/img-files\.[a-f0-9]{8,64}\.json/i, "image index"),
    engineJs: find(/out\/maxpayne2\.[a-f0-9]{8,64}\.js/i, "engine JavaScript"),
    engineWasm: find(/out\/maxpayne2\.[a-f0-9]{8,64}\.wasm/i, "WebAssembly engine"),
    discoveredAt: new Date().toISOString()
  };

  await cache.put(MAP_CACHE_KEY, new Response(JSON.stringify(map), {
    headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=300" }
  }));
  return map;
}

function upstreamPath(path, map) {
  if (/^\/game-files(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return map.gameIndex;
  if (/^\/img-files(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return map.imageIndex;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.js$/i.test(path)) return map.engineJs;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.wasm$/i.test(path)) return map.engineWasm;
  return path;
}

function isProxyPath(path) {
  if (/^\/(game|img|movies|packs|snap)\//.test(path)) return true;
  if (/^\/out\/maxpayne2(?:\.[a-f0-9]{8,64})?\.(js|wasm)$/i.test(path)) return true;
  if (/^\/(game-files|img-files)(?:\.[a-f0-9]{8,64})?\.json$/i.test(path)) return true;
  return ["/packs.tsv", "/snaps.json", "/game-z.json", "/save-files.json"].includes(path);
}

async function checkUpstream() {
  const map = await getAssetMap();
  const root = await fetch(ORIGIN + "/", { method: "HEAD" });
  const requestHead = (path) => fetch(ORIGIN + path, { method: "HEAD", redirect: "follow" });
  const [gameIndex, imageIndex, engineJs, engineWasm] = await Promise.all([
    fetch(ORIGIN + map.gameIndex),
    fetch(ORIGIN + map.imageIndex),
    requestHead(map.engineJs),
    requestHead(map.engineWasm)
  ]);

  let gameCount = null;
  let imageCount = null;
  let gameRange = null;
  if (gameIndex.ok) {
    const files = await gameIndex.json();
    gameCount = Array.isArray(files) ? files.length : null;
    if (Array.isArray(files) && files.length && typeof files[0][0] === "string") {
      const first = files[0][0].replace(/^\/+/, "");
      const range = await fetch(ORIGIN + "/game/" + first, {
        headers: { "Range": "bytes=0-1023" },
        redirect: "follow"
      });
      gameRange = {
        status: range.status,
        contentRange: range.headers.get("content-range"),
        bytes: Number(range.headers.get("content-length") || 0)
      };
      await range.body?.cancel();
    }
  }
  if (imageIndex.ok) {
    const files = await imageIndex.json();
    imageCount = Array.isArray(files) ? files.length : null;
  }

  return {
    upstream: ORIGIN,
    homepage: { status: root.status },
    gameIndex: { path: map.gameIndex, status: gameIndex.status, entries: gameCount },
    imageIndex: { path: map.imageIndex, status: imageIndex.status, entries: imageCount },
    engineJavaScript: { path: map.engineJs, status: engineJs.status, type: engineJs.headers.get("content-type") },
    engineWasm: { path: map.engineWasm, status: engineWasm.status, type: engineWasm.headers.get("content-type"), encoding: engineWasm.headers.get("content-encoding") },
    gameRange
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/__mp2-proxy-check") {
      try {
        return isolated(Response.json(await checkUpstream()), true);
      } catch (error) {
        return isolated(Response.json({
          ok: false,
          upstream: ORIGIN,
          error: error instanceof Error ? error.message : String(error)
        }, { status: 502 }), true);
      }
    }

    // This Worker is configured with assets.run_worker_first = true.
    // Keep normal site files on the attached static-asset bundle; only game data
    // paths are proxied to the upstream game host.
    if (!isProxyPath(path)) {
      try {
        return isolated(await env.ASSETS.fetch(request));
      } catch (error) {
        console.error(JSON.stringify({ event: "static_asset_error", path, error: String(error) }));
        return isolated(new Response("Website asset binding is unavailable", { status: 500 }));
      }
    }

    try {
      const map = await getAssetMap();
      const targetPath = upstreamPath(path, map);
      const target = new URL(targetPath + url.search, ORIGIN);
      const headers = new Headers(request.headers);
      headers.delete("host");
      headers.delete("cookie");
      headers.delete("origin");
      headers.delete("referer");
      headers.set("User-Agent", "MP2-Cloudflare-Asset-Proxy/1.0");

      const upstreamRequest = new Request(target.toString(), {
        method: request.method,
        headers,
        redirect: "follow"
      });
      const upstream = await fetch(upstreamRequest);
      console.log(JSON.stringify({
        event: "asset_proxy",
        path,
        upstreamPath: targetPath,
        status: upstream.status,
        range: request.headers.get("range") || null
      }));
      return isolated(upstream, targetPath !== path);
    } catch (error) {
      console.error(JSON.stringify({
        event: "asset_proxy_error",
        path,
        error: error instanceof Error ? error.message : String(error)
      }));
      return isolated(Response.json({
        error: "Upstream game asset request failed",
        path,
        message: error instanceof Error ? error.message : String(error)
      }, { status: 502 }));
    }
  }
};