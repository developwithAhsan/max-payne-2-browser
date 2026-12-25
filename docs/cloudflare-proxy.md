# Cloudflare proxy for the browser build

The Worker source is in `cloudflare/worker.js`. It lets this site reuse the publicly served game assets at `https://maxpayne2.cc` rather than making a second copy of the game files in this account's R2 bucket.

## Request flow

- The existing website files continue to be served by the Worker Static Assets collection.
- Game requests are proxied to the fixed upstream host `https://maxpayne2.cc`.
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
