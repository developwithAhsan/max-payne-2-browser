# Cloudflare proxy for the browser build

The Worker source is in `cloudflare/worker.js`. The [MaxPayne2.net](https://maxpayne2.net/) Worker serves the site and requests game files from a separate host. Set the Worker binding `GAME_ASSET_ORIGIN` to an HTTPS origin serving the matching hashed manifests and assets. Never use the public website itself, which would create a request loop. Test the diagnostics endpoint before switching hosts.

## Request flow

- The existing website files continue to be served by the Worker Static Assets collection.
- Game requests are proxied to the configured game file host.
- The Worker discovers the current content-hashed game index, image index, engine JavaScript and WebAssembly paths from the upstream homepage. The map is cached at the edge for five minutes.
- Public aliases used by this browser build (`/game-files.json`, `/img-files.json`, `/out/maxpayne2.js` and `/out/maxpayne2.wasm`) are mapped to the current upstream hashed paths.
- `Range`, `If-Range`, request method and query string are forwarded. Response bodies are streamed; the Worker does not buffer large game files.
- The proxy adds COOP, COEP and CORP response headers. The page's `coi-serviceworker.js` remains available as the static-host isolation fallback.

## Proxied paths

`/game/*`, `/img/*`, `/out/maxpayne2.js`, `/out/maxpayne2.wasm`, `/movies/*`, `/packs/*`, `/snap/*`, the game/image JSON indexes, `/packs.tsv`, `/snaps.json`, `/game-z.json` and `/save-files.json`.

The proxy uses a fixed upstream origin and an allowlist of path families; it is not an arbitrary URL proxy.

## Diagnostics

Open `/__mp2-proxy-check` on the deployed site. It checks upstream discovery, both manifests, engine files and a 1 KiB game-file Range request.

## Upstream dependency

This deployment depends on the upstream host remaining public and continuing to serve the asset paths. It does not copy the original game data into GitHub or this Cloudflare account. Use this only while you are authorized to rely on the upstream distribution. If the upstream changes its domain or delivery format, update `ORIGIN` and re-run the browser checks.

## Deployment notes

The Worker is deployed as a module with the existing static asset collection retained and an `ASSETS` binding. The code can be deployed as the Worker entrypoint. The generated game package is deliberately not committed to Git.


## Cloudflare asset routing configuration

The Worker must run before static asset matching so game resource aliases such as `/out/maxpayne2.js` are handled by the proxy. Configure the Worker asset collection with `run_worker_first: true` and an `ASSETS` binding. When using the Workers API, `keep_assets: true` preserves the existing asset bundle and its current configuration, so it intentionally ignores a new `assets.config` in the same upload. Update the asset configuration separately using the latest Worker-version patch endpoint with `assets.config.run_worker_first = true` and deploy that new version. The Worker then calls `env.ASSETS.fetch(request)` for normal website files.

The production Worker has been checked in a browser: the page is cross-origin isolated, the manifests load, the WebAssembly module compiles and instantiates, 27 guest images load, and the original engine starts. Cloudflare's headless browser had neither a WebGPU adapter nor a WebGL 2 context, so it could verify engine startup but not final 3D rendering. Verify graphics in a real supported Chrome/Safari browser; the port includes a WebGL 2 fallback and supports forcing it with `?gl=webgl2`.


## Public helper endpoints

- `GET /route.json` is served from the repository's `tools/ghost/exits.json` data so the fast-forward HUD can load its chapter routes without depending on a separate static upload.
- `POST /log` and `POST /progress` return `204 No Content`. The local Python server writes these streams to disk, but this serverless Worker does not persist them. These responses prevent irrelevant 404s; they do not create a durable log or progress ledger.
