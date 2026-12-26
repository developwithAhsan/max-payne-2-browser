// Only static, author-written strings are rendered in these templates.
const origin = 'https://maxpayne2.net';
const email = 'ahsan.ahsan.2977@gmail.com';
const github = 'https://github.com/developwithAhsan/';
const instagram = 'https://www.instagram.com/ahsan0world/';
const mail = `<a href="mailto:${email}">${email}</a>`;
const byline = `Browser project by <a href="/about/">Ahsan</a> · <a href="${github}">GitHub</a> · <a href="${instagram}">Instagram</a>`;
const gallery = `<figure class="reel">
<img loading="lazy" decoding="async" width="739" height="415" src="/gallery/scene-0.jpg" alt="Max in a hospital corridor under the title The Fall of Max Payne">
<figcaption><span>01 / 05</span> <b>Back in the hospital</b></figcaption>
<div hidden><button type="button" aria-label="Previous image">←</button><button type="button">Play</button><button type="button" aria-label="Next image">→</button></div>
</figure><script defer src="/gallery.js"></script>`;

const pages = {
  '/': ['Home', 'Play Max Payne 2 Online, Play Free in Your Browser',
    'Play Max Payne 2 online for free in your browser with WebAssembly. Use Bullet Time, aim with a mouse or touch controls, and save your progress on this device.',
    `<div class="split"><div><small>THE FALL OF MAX PAYNE &nbsp; / &nbsp; 2003</small>
<h1>Play Max Payne 2 Online for Free in Your Browser</h1>
<p>Max wakes up in a New York hospital. The corridors are empty, the phone rings, and the first challenge is finding your way out. If you just landed here, give the game above time to reach its menu, then choose <strong>New Game</strong>.</p>
<p class="credit">${byline}</p></div>${gallery}</div>
<nav class="jump" aria-label="Player shortcuts"><a href="#game-stage">Back to game ↑</a><a href="/guide/#controls">Controls</a><a href="/guide/#saves">Find a save</a><a href="/guide/#fix">Loading help</a></nav>
<div class="columns"><section><small>01 / GET STARTED</small><h2>Keyboard or touch?</h2>
<p>On a computer, click inside the game to aim with your mouse. Press Esc to release it. On Android, open this page directly in Chrome and turn the phone sideways. On iPhone, use Safari. Move with your left thumb and aim with your right.</p>
<p><a href="/guide/">Read the PC, phone and gamepad guide →</a></p></section>
<section><small>02 / FIRST FIREFIGHT</small><h2>Pick a landing spot first</h2>
<p>A shootdodge looks spectacular until you land in the middle of a doorway. Look for a wall or a desk on the far side before you dive. If you only need time to aim, use Bullet Time while standing instead. You can still step back behind cover.</p></section>
<section><small>03 / UNDER THE HOOD</small><h2>What is WebAssembly?</h2>
<p>WebAssembly (Wasm) is a format browsers can run as code. In this browser port, your device runs the game logic and draws each frame. The network brings in game files. That’s why a faster connection can shorten loading while a busy graphics processor can still make aiming feel slow.</p></section>
<section><small>04 / BEFORE YOU LEAVE</small><h2>Keep your save</h2>
<p>Save from the game menu, then check that the slot appears under Load Game. Come back using the same browser profile and address. A save from a different domain, even on the same laptop, won’t show up here.</p></section></div>
<section class="answers"><small>PLAYER QUESTIONS</small><h2>Before you start</h2>
<details><summary>Is Max Payne 2 online multiplayer or open world?</summary><p>It’s a single-player story told in chapters. Online here means you open it on the web. You follow Max and Mona through set locations, with no multiplayer lobby or open city to roam.</p></details>
<details><summary>Can I play Max Payne 2 online free without installing an app?</summary><p>This page has no sign-up or play fee. Your browser still downloads game data, so use Wi-Fi if you have a limited mobile plan. There’s no Android APK to install here.</p></details>
<details><summary>Where can I play Max Payne 2 on PC or Mac?</summary><p>Try the browser version above in Chrome on Windows or Safari on Mac. For the Windows PC release, see <a href="https://store.steampowered.com/app/12150/">Max Payne 2 on Steam</a>. The store version has separate requirements and saves. See the <a href="/guide/#devices">device notes</a> for Windows 11 and Steam Deck.</p></details>
<details><summary>Why does the first load take longer?</summary><p>Your browser fetches the engine and the files needed to start. It can reuse some cached files later. If the screen stays black, <a href="/guide/#fix">check browser support</a> before clearing anything.</p></details></section>`],
  '/guide/': ['How to play','Max Payne 2 Browser Controls, Mobile Setup and Save Help',
    'Set up Max Payne 2 on PC, Mac, Android or iPhone. Find touch and controller mappings, recover missing browser saves and troubleshoot a black screen.',
    `<h1>How to play Max Payne 2 in your browser</h1><p>Open <a href="/">maxpayne2.net</a> in a regular browser tab. If a friend sent you the link on Instagram, use the app’s menu to open it in your browser first. Wait for the main menu before switching to fullscreen.</p>
<h2 id="devices">Choose your device</h2>
<p><strong>Windows 10 or 11 and Linux.</strong> Start in an up-to-date Chrome window with graphics acceleration available. If you’re using a Chromebook, close other memory-heavy tabs before loading. The Windows version number alone won’t tell you whether your graphics driver supports the game.</p>
<p><strong>Mac.</strong> Try Safari or Chrome. A mouse makes it easier to aim and fire at the same time. If a trackpad gesture takes you back a page, switch to a mouse or controller.</p>
<p><strong>Android and iPhone.</strong> Use Chrome on Android or Safari on iPhone. Turn off portrait lock and rotate to landscape. On iPhone, Share → Add to Home Screen can give you more room. Choose where you want to play before starting a long campaign, since storage may be separate.</p>
<p><strong>Steam Deck.</strong> The browser build hasn’t been verified on Deck. If you try it in Desktop Mode, check whether the browser detects your controller before starting a chapter. Steam compatibility labels apply to the Steam release.</p>
<h2 id="controls">Controls and aiming</h2>
<p><strong>Keyboard and mouse.</strong> Click the game, move with WASD and aim with the mouse. Use the left mouse button to fire. Check Options for your current bindings and sensitivity. If your aim swings past a target, lower sensitivity a little and try tracking a doorframe while walking sideways.</p>
<p><strong>Touch.</strong> Turn on the Touch control if the overlay is hidden. Press the left side to place the movement stick. Drag on the right to look around. Keep dragging on the fire button to adjust your aim as you shoot. Use the quick-save button before a risky jump.</p>
<h3>Standard gamepad layout</h3><dl><dt>Move / aim</dt><dd>Left / right stick</dd><dt>Fire / Bullet Time</dt><dd>Right / left trigger</dd><dt>Jump / crouch</dt><dd>A / B</dd><dt>Reload / use or zoom</dt><dd>X / Y</dd><dt>Change weapon</dt><dd>Left or right bumper</dd><dt>Melee / shootdodge</dt><dd>Click left / right stick</dd><dt>Painkillers / pause</dt><dd>Back / Start</dd></dl>
<h2 id="saves">A save is missing. What should I check?</h2>
<ol><li>Check the address bar. A save on workers.dev belongs to that address. Return there in the original browser if you played there first.</li><li>Use the same device, browser and profile. A private tab may lose its data when you close it.</li><li>Open Load Game and look for the slot. Browser sync doesn’t copy this game’s local files. There’s no account backup here to restore deleted saves.</li></ol>
<h2 id="fix">When the game won’t start</h2>
<p><strong>Black screen.</strong> Try a current browser with WebAssembly threads and either WebGPU or WebGL 2. Leave an in-app browser, close another game or video tab, then reload once. Avoid clearing site data, which can remove saves.</p>
<p><strong>No sound.</strong> Click or tap the game once to allow audio, then check both the tab mute setting and device volume.</p>
<p><strong>Still stuck?</strong> Note the last loading message and whether you reached the menu. <a href="/contact/">Send a report to Ahsan</a> with your device and browser version.</p>`],
  '/about/': ['About Ahsan','About MaxPayne2.net | Ahsan’s Browser Project',
    'Meet Ahsan, the developer behind MaxPayne2.net. Explore the gameplay gallery and learn how the browser version handles input, rendering and local saves.',
    `<h1>About MaxPayne2.net</h1><p>I’m Ahsan. I maintain this site and its browser setup. My aim is to make the jump from opening a link to playing the first chapter as straightforward on a phone as it is on a computer.</p>
<p>One small detail makes a big difference on a phone. The virtual stick appears where your thumb touches down, so you can watch the corridor ahead instead of hunting for a fixed control. On desktop, clicking the scene lets the mouse turn Max without running into the edge of the screen.</p>
${gallery}<h2>What runs where?</h2><p>The WebAssembly build runs on your device. The site uses Cloudflare to serve the page and request game resources from an upstream host. Your browser keeps its own save files. That separation explains why a slow first load and a missing save need different fixes.</p>
<p>I maintain the web experience. Remedy Entertainment developed the original game, published by Rockstar Games. This independent site has no official affiliation with either company.</p>
<p><a href="${github}">My GitHub</a> · <a href="${instagram}">Instagram</a> · <a href="/contact/">Contact me</a></p>`],
  '/contact/': ['Contact','Contact Ahsan | Max Payne 2 Browser Support',
    'Report a stuck loading bar, missing controls or an incorrect guide entry to Ahsan. See what details to include and how to send a copyright request.',
    `<h1>Contact Ahsan</h1><p>Email ${mail} for support, editorial corrections or questions about this site.</p>
<h2>Help me reproduce a problem</h2><p>Use a subject like “Android Chrome · loading stops at 42%”. Include your device model, browser version, the last message on screen and what happened just before it stopped. If it only happens in one chapter, include the chapter name.</p>
<p>Crop out other tabs and personal details from screenshots. Please keep passwords, account details and game files out of email.</p><p>For rights enquiries, follow the <a href="/dmca/">copyright notice instructions</a>.</p>`],
  '/privacy-policy/': ['Privacy','Privacy Policy | MaxPayne2.net',
    'Learn where browser saves live, what Cloudflare and game file requests involve, and how to manage site data or ask Ahsan about your information.',
    `<h1>Privacy policy</h1><p>Updated 26 December 2026 · Ahsan operates MaxPayne2.net. You can play without creating an account or entering payment details.</p>
<h2>On your device</h2><p>The browser can store saves and menu snapshots in its private file system, remember the touch toggle in local storage and cache engine files. Clearing this site’s data in browser settings removes local data and may permanently erase progress.</p>
<h2>When you connect</h2><p>Cloudflare handles traffic and can process IP addresses, browser headers, timestamps and request paths for delivery and security. The Worker logs operational details such as file paths, response status and byte ranges. It requests some files from maxpayne2.cc. The homepage also requests Google Fonts, which receives network information including your IP address.</p>
<p>The game can send diagnostic and progress requests to /log and /progress. The current Worker acknowledges those requests without saving their bodies. Infrastructure logs may still record the requests. Provider retention depends on service settings. The homepage loads Google AdSense. Google may use cookies, device information and your IP address for advertising, measurement and fraud prevention. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses data on partner sites</a> and <a href="https://myadcenter.google.com/">manage your ad preferences</a>.</p>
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
<h2>What to include</h2><ol><li>Identify the copyrighted work or provide a representative list of works.</li><li>Give the exact page or file URL and describe the material. For a rotating image, include its caption or slide number.</li><li>Provide your name, mailing address, telephone number and email.</li><li>State your good-faith belief that the owner, their agent or the law has not authorized the disputed use.</li><li>Confirm the information is accurate and state under penalty of perjury that you are authorized to act for the owner.</li><li>Include your physical or electronic signature.</li></ol>
<p>Ahsan reviews reports, may ask for clarification and can remove or restrict access to material on this site. See the <a href="https://www.copyright.gov/512/">U.S. Copyright Office’s Section 512 resources</a> for more information.</p>`],
  '/sitemap/': ['Site map','Site Map | MaxPayne2.net',
    'Find the Max Payne 2 browser game, controls, troubleshooting, project credits, support email, privacy policy, terms and copyright notices.', '']
};
const paths = Object.keys(pages);
const links = paths.map(p => `<a href="${p}">${pages[p][0]}</a>`).join(' ');
pages['/sitemap/'][3] = '<h1>Site map</h1>' + paths.slice(0,-1).map(p=>`<p><a href="${p}">${pages[p][0]}</a><br>${pages[p][2]}</p>`).join('') + '<a href="/sitemap.xml">XML sitemap</a>';
const footer = `<footer id="mp2-site-footer"><nav aria-label="Site links">${links}</nav><p>${byline}</p><p>© 2026 Ahsan · Independent website. Game and artwork belong to their respective owners.</p></footer>`;
export const belowGame = `</main><article id="mp2-about">${pages['/'][3]}</article>${footer}`;
export function metadata(path) {
  const [label,title,description] = pages[path];
  const url = origin + path;
  const author = {'@type':'Person',name:'Ahsan',url:origin+'/about/',sameAs:[github,instagram]};
  const graph = [
    {'@type':'WebSite','@id':origin+'/#site',name:'MaxPayne2.net',url:origin+'/',publisher:author},
    {'@type':path==='/about/'?'AboutPage':path==='/contact/'?'ContactPage':'WebPage',name:title,url,description,author,inLanguage:'en',isPartOf:{'@id':origin+'/#site'}}
  ];
  if(path!=='/') graph.push({'@type':'BreadcrumbList',itemListElement:['Home',label].map((name,i)=>({'@type':'ListItem',position:i+1,name,item:i?url:origin+'/'}))});
  return `<title>${title}</title>
<meta name="description" content="${description}">
<meta name="author" content="Ahsan">
<meta name="robots" content="index,follow,max-image-preview:large">
${path==='/'?'<meta name="keywords" content="Max Payne 2 online, Max Payne 2 browser game, play Max Payne 2 in browser, Max Payne 2 WebAssembly, Max Payne 2 on mobile">':''}
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico">
<link rel="help" href="/guide/">
<link rel="stylesheet" href="/reading.css">
<meta property="og:type" content="website"><meta property="og:site_name" content="MaxPayne2.net">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/share.jpg">
<meta property="og:image:alt" content="Max Payne 2 main menu">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${origin}/share.jpg">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`;
}
function documentPage(head,body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${head}</head>
<body class="reader"><main id="mp2-about"><a href="/">← MaxPayne2.net</a>${body}</main>${footer}</body></html>`;
}
export const missing = documentPage('<title>Page not found | MaxPayne2.net</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/reading.css">','<h1>Page not found</h1><a href="/sitemap/">Browse the site map</a>');
export function editorialResponse(url) {
  const path = url.pathname;
  const key = path.replace(/\/+$/,'');
  if(path==='/sitemap.xml') return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p=>'<url><loc>'+origin+p+'</loc></url>').join('\n')}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
  const canonical = key==='/terms-and-conditions'?'/terms-of-service/':key==='/guide.html'?'/guide/':key+'/';
  if(!key || !pages[canonical]) return null;
  if(path!==canonical) return Response.redirect(new URL(canonical+url.search,url),301);
  return new Response(documentPage(metadata(path),pages[path][3]),{headers:{'Content-Type':'text/html; charset=utf-8'}});
}
