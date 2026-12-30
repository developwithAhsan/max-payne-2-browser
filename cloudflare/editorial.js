import { resources, project } from './resources.js';
import { devicePage } from './device-cases.js';
// Only static, author-written strings are rendered in these templates.
const origin = 'https://maxpayne2.net';
const email = 'ahsan.ahsan.2977@gmail.com';
const portfolio = 'https://muhammad-ahsan.pages.dev/';
const github = 'https://github.com/developwithAhsan/';
const instagram = 'https://www.instagram.com/ahsan0world/';
const mail = `<a href="mailto:${email}">${email}</a>`;
// Brand marks from Simple Icons v13, served inline without third-party requests.
const githubIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>';
const instagramIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>';
const embedUrl = origin + '/embed';
const frameCode = `<iframe src="${embedUrl}" title="Max Payne 2 on MaxPayne2.net" loading="lazy" allow="cross-origin-isolated; fullscreen; gamepad; autoplay" allowfullscreen style="display:block;width:100%;aspect-ratio:16/9;min-height:320px;border:0;background:#090a0c"></iframe>`;
const embedLink = `<a class="embed-link" href="/#embed"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg>Embed</a>`;
const homeEmbed = `<div id="embed" class="embed-strip">
<div class="embed-actions"><a href="${embedUrl}" target="_blank" rel="noopener"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></svg>Embed on your site</a>
<button type="button" data-copy="embed-code"><svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></svg>Copy code</button></div>
<textarea id="embed-code" aria-label="Player iframe code" rows="10" readonly>${frameCode.replaceAll('<','&lt;').replaceAll('>','&gt;')}</textarea>
<span role="status" class="copy-result"></span></div>`;
const embedPanel = `<section id="embed" class="embed-panel" aria-labelledby="embed-title">
<small>FOR WEBSITE OWNERS</small><h2 id="embed-title">Embed the Max Payne 2 player</h2>
<p>Show the game, loading screen and controls on your own page. The guide, social links and footer stay here on MaxPayne2.net.</p>
<label for="embed-url">Player URL</label><div class="copy-line"><input id="embed-url" value="${embedUrl}" readonly><button type="button" data-copy="embed-url">Copy URL</button></div>
<details><summary>Get the iframe code</summary><textarea id="embed-code" aria-label="HTML iframe code" rows="5" readonly>${frameCode.replaceAll('<','&lt;').replaceAll('>','&gt;')}</textarea>
<button type="button" data-copy="embed-code">Copy iframe code</button></details>
<span role="status" class="copy-result"></span>
<p class="embed-note">In-page play requires HTTPS and cross-origin isolation. If the host page doesn’t support it, players can open the game in a new tab.</p>
<a href="/guide/#embed-setup">Setup instructions</a> · <a href="${embedUrl}" target="_blank" rel="noopener">Preview player ↗</a>
</section>`;
const byline = `Developed by <a href="${portfolio}">Ahsan</a> <span class="social"><a href="${github}">${githubIcon}GitHub</a><a href="${instagram}">${instagramIcon}Instagram</a>${embedLink}</span>`;
const gallery = `<figure class="reel">
<img loading="lazy" decoding="async" width="739" height="415" src="/gallery/scene-0.jpg" alt="Max in a hospital corridor under the title The Fall of Max Payne">
<figcaption><span>01 / 05</span> <b>Back in the hospital</b></figcaption>
</figure><script defer src="/gallery.js"></script>`;

const pages = {
  '/': ['Home', 'Play Max Payne 2 Online | Play Free in Your Browser',
    '𝙋𝙡𝙖𝙮 𝙈𝙖𝙭 𝙋𝙖𝙮𝙣𝙚 𝟮 (𝙋𝘾 𝟮𝟬𝟬𝟯) 𝙤𝙣𝙡𝙞𝙣𝙚 𝙞𝙣 𝙮𝙤𝙪𝙧 𝙗𝙧𝙤𝙬𝙨𝙚𝙧. Play with proper controls on mobile and PC. Experience Bullet Time at MaxPayne2.net.',
    `<div class="split"><div><small>THE FALL OF MAX PAYNE &nbsp; / &nbsp; 2003</small>
<h1>Play Max Payne 2 Online for Free in Your Browser</h1>
<p><strong><em>Play Max Payne 2 (PC 2003) online in your browser.</em></strong> Play the single-player campaign of <cite>Max Payne 2: The Fall of Max Payne</cite> with a keyboard and mouse or touch controls on a supported phone. Your browser loads the game files here, so there’s no separate app to install.</p>
<p>Choose <strong>New Game</strong> to start in the hospital. Coming back after a break? Open <strong>Load Game</strong> in the same browser profile or <a href="/missions/#chapter-finder">find your chapter by location</a>.</p>
<p class="credit">${byline.replace(embedLink,'')}</p></div>${gallery}</div>
${homeEmbed}
<nav class="jump" aria-label="Player shortcuts"><a href="#game-stage">Back to game ↑</a><a href="/guide/#controls">Controls</a><a href="/guide/#saves">Find a save</a><a href="/loading-fix/#zero">Stuck at 0%?</a><a href="/loading-fix/#black">Black screen</a></nav>
<div class="columns"><section><small>01 / GET STARTED</small><h2>Keyboard or touch?</h2>
<p>On a computer, click inside the game to aim with your mouse. Press Esc to release it. On Android, open this page directly in Chrome and turn the phone sideways. On iPhone, use Safari. Move with your left thumb and aim with your right.</p>
<p><a href="/guide/">Read the PC, phone and gamepad guide →</a></p></section>
<section><small>02 / FIRST FIREFIGHT</small><h2>Pick a landing spot first</h2>
<p>A shootdodge looks spectacular until you land in the middle of a doorway. Look for a wall or a desk on the far side before you dive. If you only need time to aim, use Bullet Time while standing instead. You can still step back behind cover.</p></section>
<section><small>03 / UNDER THE HOOD</small><h2>What is WebAssembly?</h2>
<p>WebAssembly (Wasm) is a format browsers can run as code. In this browser port, your device runs the game logic and draws each frame. The network brings in game files. That’s why a faster connection can shorten loading while a busy graphics processor can still make aiming feel slow.</p><p><a href="/how-it-works/">Follow the launch checks</a> · <a href="/device-tests/">Device test results</a></p></section>
<section><small>04 / BEFORE YOU LEAVE</small><h2>Keep your save</h2>
<p>Save from the game menu, then check that the slot appears under Load Game. Come back using the same browser profile and address. If the slot looks empty, check whether you last played in an embedded window. Open that page again before you clear any data. <a href="/guide/#saves">Check where your save lives</a>.</p></section></div>
<section class="campaign" aria-labelledby="campaign-title">
<div><small>05 / THE CAMPAIGN</small><h2 id="campaign-title">Switching between Max and Mona</h2></div>
<div><p>You start in the hospital as Max. Later, the story puts you behind Mona Sax’s rifle. From high above a construction site, you can see threats that Max can’t see from the ground.</p>
<p>In <a href="/missions/#part-2-6">The Genius of the Hole</a>, try looking away from the scope between shots. Find Max again, follow his route and check the next platform before you zoom back in. On a phone, use <strong>Scope</strong> and drag with your right thumb to line up the shot.</p><p><a href="/missions/">Browse all 21 chapters and three prologues →</a></p></div>
</section>
<section class="answers"><small>PLAYER QUESTIONS</small><h2>Before you play</h2>
<details><summary>Can I play with friends?</summary><p>No. Multiplayer is in development. Only the single-player campaign is available right now. You can’t join a lobby or invite friends yet.</p></details>
<details><summary>Can I play Max Payne 2 online free without installing an app?</summary><p>Yes. Open <a href="/">MaxPayne2.net</a> on a supported PC or phone. You don’t need to download an Android APK, an iPhone app or a PC installer. Allow about two minutes for the first load on a fast connection. The game opens in the same tab when it’s ready. Slower connections and devices can take longer.</p></details>
<details><summary>Which browser features do I need?</summary><p>Use a current browser with WebAssembly threads and either WebGPU or hardware-accelerated WebGL 2. A PC with graphics acceleration enabled is the best starting point. A high-end phone can also work. A 2 GB phone is below our supported range. You can still use the <a href="/guide/#devices">device guide</a> if the game can’t start.</p></details>
<details><summary>Where can I play Max Payne 2 on mobile?</summary><p><span data-nosnippet>Go to <a href="/">MaxPayne2.net</a> in Chrome on Android or Safari on iPhone. Open the link directly in the browser, turn your phone sideways and use the <a href="/guide/#controls">touch controls</a>. If you opened the link inside Instagram, use its menu to open it in your regular browser first.</span></p></details>
<details><summary>How do I start on a PC or Mac?</summary><p>Visit <a href="/">MaxPayne2.net</a> in Chrome on Windows or Safari on Mac. After the compatibility check, the game loads automatically on supported computers. Click inside the game to aim with your mouse. Press Esc to release the pointer.</p></details>
<details><summary>Why does the first load take longer?</summary><p>Your browser downloads the WebAssembly game engine and fetches the files needed for the opening menu and first scenes. It also prepares the engine to run on your device. On later visits, the browser can reuse cached files. If the bar says <strong>Paused</strong>, check the message above it before waiting for a download.</p></details>
<details id="download-help"><summary>Why does the game say “Download stopped” and how can I fix it?</summary>
<p>If the bar stops before the game starts, read the message above it. The rain is part of the poster. It can keep moving even when the browser has stopped downloading game files. Closing the warning leaves the page open so you can check the cause here.</p>
<ol><li><strong>Graphics unavailable.</strong> Open this page in an up-to-date browser outside Instagram. On a PC, check that graphics acceleration is enabled in your browser settings, then restart the browser. The game needs either WebGPU or hardware-accelerated WebGL 2. WebGL 1 alone won’t work.</li>
<li><strong>Low memory or processing power.</strong> On a 2 GB phone, try a higher-end phone or a PC with more memory. If your phone, tablet or Chromebook doesn’t report memory, choose <strong>Check &amp; play</strong> to check graphics and start on a compatible device. If you normally play on this device, close other tabs and heavy apps, then reload once.</li>
<li><strong>The bar moved before it stopped.</strong> If the message mentions a connection problem, switch to stable Wi-Fi and reopen the page. Avoid clearing site data as a first step. It can erase your saved chapters.</li></ol>
<p><a href="/loading-fix/">Find the fix for your last loading message</a>. Still stuck? <a href="${instagram}">DM me on Instagram @ahsan0world</a> with your device model, browser and a screenshot of the warning. Crop out any personal information. I’ll reply and help you work out what to try next. — Ahsan</p></details>
<details><summary>What happens when I close the loading warning?</summary><p>The × closes the message. The poster and rain stay visible, but the progress bar stays paused. Scroll down to read the guide or <a href="/guide/#fix">check why loading stopped</a>.</p></details></section>`],
  '/guide/': ['How to play','Max Payne 2 Controls, Saves & Embed Guide | MaxPayne2.net',
    'Play Max Payne 2 on MaxPayne2.net. Set up touch controls or a gamepad, find a missing save, fix a paused download and embed the player on your site.',
    `<p><small>MAXPAYNE2.NET / PLAYER GUIDE</small></p><h1>How to play Max Payne 2 on MaxPayne2.net</h1>
<p>Open <a href="/">the player</a> in a regular browser tab. If you arrived from Instagram, use its menu to open the link in your browser. On a supported device, the red bar starts moving automatically. Choose <strong>New Game</strong> for the hospital opening or <strong>Load Game</strong> to continue a chapter.</p>
<nav class="jump" aria-label="Guide sections"><a href="#devices">Requirements</a><a href="#controls">Controls</a><a href="#saves">Saves</a><a href="#fix">Loading help</a><a href="#embed-setup">Embed player</a></nav>
<p><strong>First time here?</strong> Try moving and looking around before you reach the first doorway. If the camera turns too quickly, lower the sensitivity in Options. Select Full Screen to fill the display with the game alone.</p>
<h2 id="devices">Choose your device</h2>
<p><strong>Windows 10 or 11 and Linux.</strong> Start in an up-to-date Chrome window with graphics acceleration available. If you’re using a Chromebook, close other memory-heavy tabs before loading. The Windows version number alone won’t tell you whether your graphics driver supports the game.</p>
<p><strong>Mac.</strong> Try Safari or Chrome. A mouse makes it easier to aim and fire at the same time. If a trackpad gesture takes you back a page, switch to a mouse or controller.</p>
<p><strong>Android and iPhone.</strong> Use Chrome on Android or Safari on iPhone. Turn off portrait lock and rotate to landscape. On iPhone, Share → Add to Home Screen can give you more room. Choose where you want to play before starting a long campaign, since storage may be separate.</p>
<h3>What the browser checks</h3>
<p>The player needs WebAssembly threads and a working graphics connection through WebGPU or accelerated WebGL 2. If WebGPU is unavailable, the player checks WebGL 2 before giving up. Having only WebGL 1 won’t be enough.</p>
<p>To protect the tab from running out of memory, automatic loading pauses when the browser reports 4 GB of memory or less, or only one or two processor threads. These readings are estimates. A phone, tablet or Chromebook with no memory estimate can offer <strong>Check &amp; play</strong>. Press it to check graphics and start the download if supported. A 2 GB phone can display the site, but we don’t support gameplay on it.</p>
<p><a href="/device-tests/">Compare launch tests</a> · <a href="/how-it-works/">How the game runs in a browser</a></p>
<h2 id="controls">Controls and aiming</h2>
<p><strong>Keyboard and mouse.</strong> Click the game, move with WASD and aim with the mouse. Use the left mouse button to fire. Check Options for your current bindings and sensitivity. If your aim swings past a target, lower sensitivity a little and try tracking a doorframe while walking sideways.</p>
<p><strong>Touch.</strong> Press the left side to place the movement stick. Drag on the right to look around. Keep dragging on the fire button to adjust your aim as you shoot. Touch defaults to On on phones. You can change it beside Full Screen, even on a PC. The buttons appear once you control the character. Tap the arrows to cycle weapons, Heal for a painkiller, or Slow for Bullet Time. Hold a direction and tap Dodge to dive. Nade uses your equipped secondary action, so check what you have selected first.</p>
<h3>Standard gamepad layout</h3><dl><dt>Move / aim</dt><dd>Left / right stick</dd><dt>Fire / Bullet Time</dt><dd>Right / left trigger</dd><dt>Jump / crouch</dt><dd>A / B</dd><dt>Reload / use or zoom</dt><dd>X / Y</dd><dt>Change weapon</dt><dd>Left or right bumper</dd><dt>Melee / shootdodge</dt><dd>Click left / right stick</dd><dt>Painkillers / pause</dt><dd>Back / Start</dd></dl>
<h2 id="saves">A save is missing. What should I check?</h2>
<ol><li>Check the address bar. If you played inside an embedded player, return to the page where you started. Browsers can keep embedded saves separate from saves made directly on MaxPayne2.net.</li><li>Use the same device, browser and profile. A private tab may lose its data when you close it.</li><li>Open Load Game and look for the slot. Browser sync doesn’t copy this game’s local files. There’s no account backup here to restore deleted saves.</li></ol>
<p><a href="/missions/">Match the location in your save to a chapter</a>.</p>
<h3>How to check a save before a long session</h3>
<p>Once you can save, use an empty slot. Move a few steps to a different spot, then load that slot. If you return to the first spot, you’ve tested loading within this session. To check that the save survives a restart, reopen the same page in the same profile and check <strong>Load Game</strong> again. Keep your last working slot until you’ve checked the new one.</p>
<h2 id="fix">When the game won’t start</h2>
<p><strong>Paused at 0%.</strong> A moving rain effect belongs to the poster. Only the red bar shows download progress. Close the warning with × or Escape to keep browsing. If Data Saver is on, turn it off only if you want your browser to fetch game files.</p>
<p><strong>Graphics unavailable.</strong> Check whether your browser allows hardware acceleration, then restart it if you change that setting. A managed Chromebook may restrict graphics features. You can still read the same guide and FAQ without running the engine.</p>
<p><strong>Black screen.</strong> Try a current browser with WebAssembly threads and either WebGPU or WebGL 2. Leave an in-app browser, close another game or video tab, then reload once. Avoid clearing site data, which can remove saves.</p>
<p><strong>No sound.</strong> Click or tap the game once to allow audio, then check both the tab mute setting and device volume.</p>
<p><strong>Still stuck?</strong> <a href="/loading-fix/">Check your last loading message</a>. Note the last loading message and whether you reached the menu. <a href="/contact/">Send a report to Ahsan</a> with your device and browser version.</p>
<h2 id="embed-setup">How to embed Max Payne 2 on your website</h2>
<ol><li>Open the <a href="/#embed">embed panel</a>. Use <strong>Copy code</strong> for a custom HTML block. If your builder accepts only an address, copy the player URL below.</li>
<li>Paste it into an HTTPS page. The player uses <a href="/embed" target="_blank" rel="noopener">https://maxpayne2.net/embed</a>. Keep the fullscreen permission and leave room for the touch controls. A landscape frame works best.</li>
<li>For in-page play, the top-level page also needs cross-origin isolation for WebAssembly threads. A common setup sends these HTTP response headers on the host page.</li></ol>
<pre class="headers-example">Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp</pre>
<p>Keep <code>cross-origin-isolated</code> in the iframe’s allow list. Check your host’s permissions policy and allow https://maxpayne2.net in any frame-src policy. Test on a separate page first because isolation can affect external scripts and sign-in windows.</p>
<p>If your site builder can’t set headers, the poster offers a link to open the player in its own tab. Test the published page on a phone and desktop before sharing it. See the <a href="${project}/blob/main/docs/embedding.md">GitHub integration example</a> for a direct-link fallback.</p>`],
  ...resources,
  '/device-tests/': devicePage,
  '/about/': ['About Us','About Us | MaxPayne2.net Browser Project',
    'Meet Ahsan, the developer behind MaxPayne2.net. See how the browser player loads Max Payne 2, stores your saves and handles devices with limited graphics.',
    `<h1>About Us</h1><p>MaxPayne2.net is an independent browser project maintained by <a href="${portfolio}">Ahsan</a>. It brings the 2003 PC campaign to a browser tab. Open the game here, save your progress and return to the same browser profile to continue your chapter.</p>
<h2>What you can play today</h2><p>The player runs the single-player campaign of <em>Max Payne 2: The Fall of Max Payne</em>. You can use a keyboard and mouse on PC, a compatible controller or touch controls on a supported phone. Multiplayer is in development. There’s no public multiplayer mode yet.</p>
${gallery}
${embedPanel}
<h2>Why the loading screen matters</h2><p>On the first visit, the site checks graphics and browser support before starting a large game download. On a capable computer, WebAssembly runs the engine locally. On a device with too little memory, the site keeps the poster on screen and leaves the controls guide and troubleshooting pages available.</p>
<h2>Source and testing</h2><p>The <a href="${project}">Max Payne 2 Web Port repository on GitHub</a> includes the port source, contributor credits and a standalone embed example. The <a href="/device-tests/">startup test log</a> explains where the browser can pause before loading.</p>
<h2>Who looks after the site?</h2><p>Ahsan maintains the website, browser interface and player guides. Remedy Entertainment developed the original game and Rockstar Games published it. This site is independent of both companies.</p>
<p>If a chapter won’t load, <a href="/contact/">send Ahsan the chapter name and the last loading message</a>. For a missing save, start with the <a href="/guide/#saves">save checklist</a>.</p>`],
  '/contact/': ['Contact','Contact Ahsan | Max Payne 2 Browser Support',
    'Report a stuck loading bar, missing controls or an incorrect guide entry to Ahsan. See what details to include and how to send a copyright request.',
    `<h1>Contact Ahsan</h1><p>Email ${mail} for support, editorial corrections or questions about this site.</p>
<h2>Help me reproduce a problem</h2><p>Use a subject like “Android Chrome · loading stops at 42%”. Include your device model, browser version, the last message on screen and what happened just before it stopped. If it only happens in one chapter, include the chapter name.</p>
<p>Crop out other tabs and personal details from screenshots. Please keep passwords, account details and game files out of email.</p><p>For rights enquiries, follow the <a href="/dmca/">copyright notice instructions</a>.</p>`],
  '/privacy-policy/': ['Privacy','Privacy Policy | MaxPayne2.net',
    'Learn where browser saves live, what Cloudflare and game file requests involve, and how to manage site data or ask Ahsan about your information.',
    `<h1>Privacy policy</h1><p>Updated 29 December 2026 · Ahsan operates MaxPayne2.net. You can play without creating an account or entering payment details.</p>
<h2>Before the game starts</h2><p>The homepage checks which graphics features your browser provides, whether it can run WebAssembly threads and, when available, the memory and processor counts it reports. These checks run in the browser to decide whether to start, offer a manual check or pause the download. The <a href="/device-tests/">device test log</a> uses simulated profiles and does not record individual visits. If you share a device report through email, the details you include reach Ahsan.</p>
<h2>What stays in this browser</h2><p>MaxPayne2.net uses browser storage for save slots, game settings and cached engine files. Local storage remembers your touch preference and the date the follow prompt last appeared. Session storage can remember an interrupted launch or a dismissed warning in the current tab. Returning to the same site in another browser or profile won’t bring your old saves with you.</p>
<p>If you want to remove these files, open your browser’s site settings and clear data for maxpayne2.net. <strong>This can permanently delete saved games.</strong> Ahsan cannot restore local saves from your email address.</p>
<h2>When you connect</h2><p>Cloudflare handles traffic and can process IP addresses, browser headers, timestamps and request paths for delivery and security. The Worker logs operational details such as file paths, response status and byte ranges. When you start the game, the Worker fetches files from an external host. That host can receive file paths and byte ranges as part of delivery. When the player starts it can request fonts from Google Fonts, which receives network information including your IP address.</p>
<p>The game can send diagnostic and progress requests to /log and /progress. The current Worker acknowledges those requests without saving their bodies. Infrastructure logs may still record the requests. Provider retention depends on service settings. </p>
<h2>Advertising and external services</h2><p>The homepage loads Google AdSense even if you don’t start the game. Google may use cookies, device information and your IP address for advertising, measurement and fraud prevention. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses data on partner sites</a> and <a href="https://myadcenter.google.com/">manage your ad preferences</a>.</p>
<p>The Monetag verification tag contains a site identifier. The two Monetag ad scripts have been removed from the homepage and standalone player. Opening an embedded player connects your browser to MaxPayne2.net. The site displaying that frame may have its own cookies, ads and analytics. The gallery images and social icons load from this site. Following a GitHub or Instagram link takes you to that service, where its own privacy policy applies.</p>
<h2>Messages and choices</h2><p>If you email me, I receive your address and whatever details you include. I use them to respond and investigate the issue. To request access, correction or deletion of correspondence, contact ${mail}. External sites linked here have their own policies.</p>`],
  '/terms-of-service/': ['Terms','Terms of Service | MaxPayne2.net',
    'Read the terms for using MaxPayne2.net, including personal access, game rights, responsible use, browser compatibility and local save limitations.',
    `<h1>Terms of service</h1><p>Updated 26 December 2026. These terms cover the website, player guide and browser interface operated by Ahsan.</p>
<h2>Using the website</h2><p>Use the site only where you have the right to access the material. Do not disrupt the service, bypass access restrictions or overload file delivery with automated requests.</p>
<h2>Game rights</h2><p>Access to the player grants no ownership of the game or permission to distribute its files, artwork or audio. Respect the applicable licences and rights of the original creators.</p>
<h2>Availability and storage</h2><p>Browser updates, graphics drivers and changes to file hosting can interrupt play. No cloud save service is provided. Check your save slots before leaving and avoid clearing local data. Send questions about these terms to ${mail}.</p>`],
  '/disclaimer/': ['Disclaimer','Independent Site Notice and Game Credits | MaxPayne2.net',
    'Read the independent project notice, original Max Payne 2 credits, mature content advisory and browser compatibility limitations before playing.',
    `<h1>Independent site notice</h1><p>MaxPayne2.net is Ahsan’s independent browser project. Remedy Entertainment, Rockstar Games and Take-Two Interactive do not operate or endorse this website. The original game, names, characters, images and audio belong to their respective owners.</p>
<h2>Before playing</h2><p>The story depicts shootings, blood, drug use and other mature themes. Consider local age ratings before playing or sharing the game.</p><p>The <a href="/guide/">browser guide</a> describes this site’s controls. It does not certify compatibility with every device or with retail PC versions. For concerns about material displayed here, see <a href="/dmca/">copyright notices</a>.</p>`],
  '/dmca/': ['DMCA','DMCA and Copyright Notices | MaxPayne2.net',
    'Contact Ahsan about a game resource, image or text on MaxPayne2.net. Find the details needed to identify a work and submit a copyright notice.',
    `<h1>DMCA and copyright notices</h1><p>If you own rights to material or represent the owner, email ${mail} with the subject “Copyright notice — MaxPayne2.net”.</p>
<h2>How to identify the material</h2><p>For a gallery image, send the page address and its caption or slide number. For the loading poster, specify that it appears above the guide. For material inside the game, include the chapter, scene and a short description of what appears or plays. Include a direct file URL if you have one.</p>
<h2>What to include in a notice</h2><ol><li>Identify the copyrighted work or provide a representative list of works.</li><li>Give the exact page or file URL and describe the material.</li><li>Provide your name, mailing address, telephone number and email.</li><li>State your good-faith belief that the owner, their agent or the law has not authorized the disputed use.</li><li>Confirm the information is accurate and state under penalty of perjury that you are authorized to act for the owner.</li><li>Include your physical or electronic signature.</li></ol>
<h2>After you send a notice</h2><p>Ahsan reviews reports, may ask for clarification and can remove or restrict access to material on this site. See the <a href="https://www.copyright.gov/512/">U.S. Copyright Office’s Section 512 resources</a> for more information.</p>`],
  '/sitemap/': ['Site map','Site Map | MaxPayne2.net',
    'Find the Max Payne 2 browser game, controls, troubleshooting, project credits, support email, privacy policy, terms and copyright notices.', '']
};
// The full list and its permanent chapter links work without JavaScript.
const finder = `<section id="chapter-finder"><h2>Which chapter was I playing?</h2>
<p>The clues below contain minor spoilers. Look for a landmark in your save. The <a href="#part-1-0">opening hospital</a> and the <a href="#part-3-1">return to the hospital</a> are two different visits. At the construction site, check whether you remember looking down through Mona’s scope in <a href="#part-2-6">The Genius of the Hole</a>.</p>
<div id="chapter-tools" hidden>
<label for="chapter-query">Search by chapter, location or clue</label>
<input id="chapter-query" type="search" placeholder="Try hospital, warehouse or manor" style="display:block;box-sizing:border-box;width:100%;max-width:34rem;margin:10px 0;padding:12px;color:#fff;background:#17191e;border:1px solid #888;border-radius:6px;font:inherit;font-size:16px;user-select:text">
<div id="chapter-count" role="status"></div></div></section>`;
const chapterSearch = `<script>
(() => {
  const field = document.getElementById('chapter-query');
  const groups = Array.from(document.querySelectorAll('.chapter-list'));
  if (!field || !groups.length) return;
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const entries = groups.map(group => Array.from(group.querySelectorAll('div[id]'), el =>
    [el,normalize(Array.from(el.children, c => c.textContent).join(' '))]));
  function filter() {
    const words = normalize(field.value).split(' ');
    let count = 0;
    groups.forEach((group,i) => {
      let visible = 0;
      for (const [row, text] of entries[i]) {
        row.hidden = !words.every(word => text.includes(word));
        if (!row.hidden) visible++;
      }
      group.hidden = visible === 0;
      count += visible;
    });
    document.getElementById('chapter-count').textContent = count ?
      count + (count === 1 ? ' entry' : ' entries') : 'No matches. Try a shorter clue or clear the search.';
  }
  field.addEventListener('input',filter);
  field.addEventListener('keydown',event => event.stopPropagation());
  function reveal() {
    if (!location.hash.startsWith('#part-')) return;
    field.value = '';
    filter();
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
  addEventListener('hashchange',reveal);
  document.getElementById('chapter-tools').hidden = false;
  filter();
})();
</script>`;
const paths = Object.keys(pages);
const links = paths.map(p => `<a href="${p}">${pages[p][0]}</a>`).join(' ');
pages['/sitemap/'][3] = '<small>MAXPAYNE2.NET</small><h1>Site map</h1><p>Jump to <a href="/guide/#controls">controls</a>, <a href="/#download-help">loading help</a> or <a href="/#embed">embed code</a>.</p>' + paths.slice(0,-1).map(p=>`<p><a href="${p}">${pages[p][0]}</a><br>${pages[p][2]}</p>`).join('') + '<a href="/sitemap.xml">XML sitemap</a>';
const footer = `<footer id="mp2-site-footer"><nav aria-label="Site links">${links}</nav><p>${byline}</p><p>© 2026 Ahsan. All rights reserved. Game and artwork belong to their respective owners.</p><p class="made-with">Made with ❤️ and one cup of tea 🍵</p></footer><script defer src="/community.js"></script>`;
export const belowGame = `</main><article id="mp2-about">${pages['/'][3]}</article>${footer.replace(embedLink,'')}`;
export function metadata(path) {
  const [label,title,description] = pages[path];
  const url = origin + path;
  const author = {'@type':'Person',name:'Ahsan',url:portfolio,sameAs:[github,instagram]};
  const graph = [
    {'@type':'WebSite','@id':origin+'/#site',name:'MaxPayne2.net',url:origin+'/',publisher:author},
    {'@type':path==='/about/'?'AboutPage':path==='/contact/'?'ContactPage':'WebPage',name:title,url,description,author,inLanguage:'en',isPartOf:{'@id':origin+'/#site'}}
  ];
  if(path!=='/') graph.push({'@type':'BreadcrumbList',itemListElement:['Home',label].map((name,i)=>({'@type':'ListItem',position:i+1,name,item:i?url:origin+'/'}))});
  return `<title>${title}</title>
<meta name="description" content="${description}">
<meta name="author" content="Ahsan">
<meta name="robots" content="index,follow,max-image-preview:large">
${path==='/'?'<meta name="keywords" content="max payne 2 online, max payne 2 browser, play max payne 2 online, max payne 2 online game, max payne 2 browser game, max payne 2 web browser, max payne 2 browser port, max payne web port, max payne web assembly, play max payne 2 in browser, play max payne 2 online free, max payne 2 pc online, max payne 2 the fall of max payne online, max payne 2 on pc, max payne 2 on mac, max payne 2 on mobile, max payne 2 on phone, play max payne 2 on mac, how to play max payne 2 online in browser, how to play max payne 2 on android">':''}
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico">
<link rel="help" href="/guide/">
<link rel="stylesheet" href="/reading.css">
<meta property="og:type" content="website"><meta property="og:site_name" content="MaxPayne2.net">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/max-payne-2-loading-poster.jpg">
<meta property="og:image:width" content="640"><meta property="og:image:height" content="480">
<meta property="og:image:alt" content="Max Payne and Mona Sax on the Max Payne 2: The Fall of Max Payne loading poster">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${origin}/max-payne-2-loading-poster.jpg">
<meta name="twitter:image:alt" content="Max Payne and Mona Sax on the Max Payne 2: The Fall of Max Payne loading poster">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`;
}
function documentPage(head,body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${head}</head>
<body class="reader"><main id="mp2-about"><a href="/">← MaxPayne2.net</a>${body}</main>${body.includes('id="embed"') ? footer.replace('href="/#embed"','href="#embed"') : footer}</body></html>`;
}
export const missing = documentPage('<title>Page not found | MaxPayne2.net</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/reading.css">','<h1>Page not found</h1><a href="/sitemap/">Browse the site map</a>');
export function editorialResponse(url) {
  const path = url.pathname;
  const key = path.replace(/\/+$/,'');
  if(path==='/sitemap.xml') return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p=>'<url><loc>'+origin+p+'</loc></url>').join('\n')}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
  const canonical = key==='/terms-and-conditions'?'/terms-of-service/':key==='/guide.html'?'/guide/':key==='/sitemap.html'?'/sitemap/':key+'/';
  if(!key || !pages[canonical]) return null;
  if(path!==canonical) return Response.redirect(new URL(canonical+url.search,url),301);
  let body = pages[path][3];
  if (path === '/missions/') {
    body = body.replace(/<p><strong>Trying to identify a save[\s\S]*?<\/p>/, finder) + chapterSearch;
  }
  return new Response(documentPage(metadata(path),body),{headers:{'Content-Type':'text/html; charset=utf-8'}});
}
