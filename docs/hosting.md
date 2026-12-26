# Hosting on Cloudflare R2

The browser build is plain static files — no server code and no folder picking. The page streams your own copy of Max Payne 2 v1.01 directly from `/game/` via HTTP Range reads, and saves stay in your browser's OPFS. The steps below describe an optional file host. The public website runs on a separate [Cloudflare Worker](cloudflare-proxy.md).

Before uploading:
1. **R2 bucket:** Cloudflare Dashboard -> **R2** -> a bucket of yours.
2. **Bind a custom domain on your Cloudflare zone:** Bucket -> **Settings** -> **Custom Domains** -> connect your domain, e.g. `assets.example.com` (proxied through Cloudflare, orange cloud). Every route (`/`, `/out/*`, `/img/*`, `/game/*`, `/movies/*`, `/packs/*`) is served on `https://assets.example.com/`.
3. **No Cloudflare Access app on this hostname**, or players get a login page.

## Cloudflare Zone Rules (on `assets.example.com`)
| Rule | Match | Action | Why |
|---|---|---|---|
| **Response Header Transform** | `http.host eq "assets.example.com"` | Set `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: require-corp`, `Cross-Origin-Resource-Policy: same-origin` | Enables `SharedArrayBuffer` (pthreads); without `crossOriginIsolated` the page refuses to boot |
| **URL Rewrite (Transform)** | `http.host eq "assets.example.com" and http.request.uri.path eq "/"` | Rewrite path to `/index.html` | R2 has no directory index |
| **Cache Rule** | `http.host eq "assets.example.com"` | Eligible for cache, **Respect origin** | Caching at the edge avoids hitting R2 on repeated Range reads |
| **Browser Cache TTL** | Zone setting | `Respect Existing Headers` (0) | Default 4 h TTL overrides `no-cache` and mixes old JS with new WASM |

All requests use HTTPS (required for `SharedArrayBuffer` and OPFS) and standard R2 `Range` (`206 Partial Content`) reads.

## Build and Local Verification (Plain Static Server)
```bash
# 1. Build self-contained static package strictly from HEAD
python3 tools/build_public.py --cdn --from-head

# 2. Test locally with a plain static server that knows nothing about game/mp2
python3 tools/static_server.py 5391 build/public-cdn

# 3. Inspect upload blueprint and total wire size (uploads nothing)
python3 tools/upload_r2.py maxpayne2 --dry-run
```

## Upload Passes (`tools/upload_r2.py`, via `rclone` remote `r2:`)
Configure `rclone` with an S3 remote named `r2` (`provider = Cloudflare`, R2 API token, endpoint `https://<account-id>.r2.cloudflarestorage.com` — stored in `~/.config/rclone/rclone.conf`, never tracked in git).

| Pass | Paths | Cache-Control & Headers | Notes |
|---|---|---|---|
| `game` | `game/**` | `public, max-age=86400` | First, so a boot works mid-upload; Range 206 |
| `movies` | `movies/*.bkm` | `public, max-age=86400` | Transcoded MPEG-1/MP2 Bink packs; Range 206 |
| `packs` | `packs/<id>/*.br` | `public, max-age=31536000, immutable`, `Content-Encoding: br` | Content-addressed level packs |
| `img` | `img/<name>.br` | `public, max-age=86400`, `Content-Encoding: br` | 27 guest PE images (~10 MB raw -> ~2.6 MB br) |
| `assets` | `packs/*/index.tsv` | `public, max-age=86400` | Static metadata |
| `page` | `index.html`, page `*.js`, `packs.tsv`, `snaps.json` | `no-cache` | Sent every time (`--ignore-times`); page scripts carry `?v=<hash>` |
| `engine` | `out/maxpayne2.<v>.wasm` and `out/maxpayne2.<v>.js` <- their `.br` bytes | `public, max-age=31536000, immutable`, `Content-Encoding: br` | Content-hashed engine pair; warm visits are `cf-cache-status: HIT` with zero revalidation |
| `index` | `game-files.<h>.json`, `img-files.<h>.json` | `public, max-age=31536000, immutable`, `Content-Type: application/json` | Content-hashed indexes the emitted page fetches |

Never uploaded: `_headers`, `manifest.json`, `out/maxpayne2.<v>.{wasm,js}.br` (their bytes go up as the hashed
`.wasm`/`.js`), dotfiles, saves (browser OPFS). `build_public.py` rewrites only the emitted `index.html`: hashed
names for engine/index fetches plus `window.RN_MAP` for Emscripten's `locateFile`.

## Upload Command
Replace the example hostname and bucket name with your own before uploading files you have permission to distribute.
```bash
python3 tools/upload_r2.py maxpayne2
```
(`--owner-go` and `--access-url` are still accepted for compatibility and change nothing.) Use `--only page,engine` for fast code-only updates (~22 MB instead of re-checking the game tree).

## Post-Upload Check
```bash
# Confirm the live domain serves COOP/COEP/CORP, the Brotli wasm and Range 206
python3 tools/upload_r2.py maxpayne2 --verify-live https://assets.example.com --compare-dist
```
Then open `https://assets.example.com/` on desktop and phone and play.
