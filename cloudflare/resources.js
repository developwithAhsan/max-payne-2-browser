export const project = 'https://github.com/developwithAhsan/Max-Payne-2-Web-Port';

// Titles follow the in-game chapter selector. Keep every shareable anchor stable.
const chapters = [
  ['The Darkness Inside', [
    ['Prologue', 'Hospital', 'Use the quiet stretch to set mouse or touch sensitivity. Walk sideways while keeping the camera on a door handle.'],
    ['Elevator Doors', 'Warehouse', 'Listen before stepping out of the lift. A short burst of Bullet Time leaves room to step back if the doorway is crowded.'],
    ['A Criminal Mastermind', 'Restaurant', 'Use the edge of the room to see past furniture. A dive across the tables can leave you standing up in the open.'],
    ['The Depths of My Brain', 'First nightmare', 'Watch for changes in lighting and listen for voices. A room you already crossed can change when you return.'],
    ['No “Us” in This', 'Apartment building', 'Look across the courtyard before moving past a window. Check the next landing from cover.'],
    ['A Sign of Her Passage', 'Apartment building, continued', 'This shares a setting with the previous chapter. Check the chapter title in your save before replaying a section.'],
    ['A Linear Sequence of Scares', 'Address Unknown funhouse', 'Follow the scenery as it moves. Give each set piece a moment to finish before backtracking.'],
    ['The Million Dollar Question', 'Upper East Side', 'Keep a separate save before pushing into the next room so you can retry with more health.']
  ]],
  ['A Binary Choice', [
    ['Prologue', 'Police station', 'Let nearby conversations finish. They give you bearings in a building with several similar hallways.'],
    ['The Things That I Want', 'Return to the funhouse', 'Familiar corridors have different sight lines this time. Look up before crossing the large sets.'],
    ['In the Middle of Something', 'Condemned building', 'Check exposed floors above your route. A threat on a higher level is easy to miss when aiming down a hall.'],
    ['Blowing Up', 'Condemned building, continued', 'Look for the next clear landing before committing to a jump. Leave space to turn when a route closes.'],
    ['Routing Her Synapses', 'Construction site', 'When control switches to Mona, take a moment to check your current weapon and zoom binding.'],
    ['Out of the Window', 'Construction site, upper levels', 'Trace the platforms with the scope lowered. Zoom in only once you know which opening to watch.'],
    ['The Genius of the Hole', 'Construction site, overlook', 'Find Max first, then look slightly ahead along his route. Pull back from the scope after each group to follow him.']
  ]],
  ['Waking Up from the American Dream', [
    ['Prologue', 'Second nightmare', 'Use the sound cues to orient yourself. Changes in the surroundings are part of this sequence.'],
    ['Too Stubborn to Die', 'Return to the hospital', 'Treat this as a fresh encounter. Check the weapon in hand before rounding the first corner.'],
    ['On a Crash Course', 'Return to the restaurant', 'Scan the upper floor from the entrance. Cover that worked on your first visit may leave your side exposed.'],
    ['A Mob-War', 'Neighborhood streets', 'Let the first exchange reveal where the groups are standing. Cross open ground in short moves between cover.'],
    ['Dearest of All My Friends', 'Used car lot', 'Keep your companion in sight. Clear the route ahead before leaving the last safe position.'],
    ['A Losing Game', 'Funhouse revisited', 'Look for movement between the props before you enter each set. The backdrops make silhouettes easy to miss.'],
    ['There Are No Happy Endings', 'Third nightmare', 'If the room looks familiar, check the doorway behind you and listen for the next line before reloading a save.'],
    ['Love Hurts', 'Manor', 'Keep a save at the start of the manor. Use a second slot for the next chapter so you can revisit this approach.'],
    ['That Old Familiar Feeling', 'Manor finale', 'Look above the main floor for changes to the structure. Step back between attempts to see the whole space.']
  ]]
];

const missions = chapters.map(([part, levels], index) => {
  const id = 'part-' + (index+1);
  return `<section class="chapter-list"><h2 id="${id}">Part ${['I','II','III'][index]} · ${part}</h2>` +
    levels.map(([name, place, tip], n) => `<div id="${id}-${n}"><small>${n?'CHAPTER '+n:'PROLOGUE'} / ${place}</small>
      <h3><a href="#${id}-${n}">${name}</a></h3><p>${tip}</p></div>`).join('') + '</section>';
}).join('');

export const resources = {
  '/missions/': ['Missions', 'Max Payne 2 Missions and Chapter Guide | MaxPayne2.net',
    'Find all 21 numbered chapters and three prologues in story order. Identify a save by location and get a short gameplay tip for each chapter.',
    `<small>CAMPAIGN / CHAPTER INDEX</small><h1>Max Payne 2 missions and chapters</h1>
<p>There are three parts, each with a prologue. The 21 numbered chapters and three prologues below follow the order in the game. Select a chapter title to bookmark its tip. These links stay in the guide and won’t change your progress.</p>
<nav class="jump" aria-label="Campaign parts"><a href="#part-1">I · Hospital to Upper East Side</a><a href="#part-2">II · Police station to construction site</a><a href="#part-3">III · Second nightmare to manor</a></nav>
<p><strong>Trying to identify a save?</strong> The hospital appears twice. If you’ve just started, you’re in the opening prologue. If you remember playing as Mona at the construction site, look for <a href="#part-3-1">Too Stubborn to Die</a>. Locations and character changes ahead may reveal minor story details.</p>
${missions}
<h2>Return to your chapter</h2><p>Open <a href="/">the player</a> in the same browser profile and choose <strong>Load Game</strong>. If your slot is missing, follow the <a href="/guide/#saves">save checklist</a> before clearing anything. For Mona’s rifle or a gamepad, check <a href="/guide/#controls">aiming and controls</a>.</p>`],
  '/how-it-works/': ['How it works', 'How Max Payne 2 Runs in Your Browser | MaxPayne2.net',
    'Follow a MaxPayne2.net launch from the first memory check to WebAssembly, WebGPU or WebGL 2, and see why your save stays in one browser profile.',
    `<small>TECHNICAL GUIDE / AHSAN</small><h1>How Max Payne 2 runs in your browser</h1>
<p>When you move the mouse in the hospital, your device draws the next view. The server delivers the engine and game resources. It doesn’t send a video of someone else’s computer playing. That difference explains why fast Wi-Fi can help the first load but do little for a jerky camera.</p>
<h2>What happens before the red bar moves?</h2>
<p>The page arrives with the guide already in its HTML. The player keeps the game scripts in an inactive template until the launch checks pass. On a phone the first step is landscape mode. You can scroll past the rotation prompt to read the guide without starting the game.</p>
<p>The browser needs shared memory for WebAssembly threads. An embedded player also depends on the security settings of its parent page. If the frame fails but <a href="/embed" target="_blank" rel="noopener">the player in its own tab</a> works, start with <a href="/guide/#embed-setup">the embedding checklist</a>.</p>
<h2>Why one graphics check can fail and the game can still start</h2>
<p>Normally the launcher asks for a WebGPU adapter first. If it cannot get a suitable adapter, it tests WebGL 2 on a tiny separate canvas. That test rejects a lost context and checks for a maximum texture size of at least 2,048 pixels. A browser advertising WebGL 1 alone won’t pass.</p>
<p>The check measures whether the browser can start the rendering path. It can’t predict the frame rate in a busy firefight. If the page pauses before a download, compare your message with the <a href="/device-tests/">startup test results</a>.</p>
<h2>Why the first visit can take longer</h2>
<p>WebAssembly lets the browser run compiled code locally. The browser fetches and prepares that code, then reads resources for the menu and scenes. Later visits can reuse cached responses. Free space, browser cleanup and the files needed for a particular chapter all affect the next load.</p>
<h2>Why a save can disappear after you switch tabs or sites</h2>
<p>The player uses the browser’s origin-private file system for local save data. A separate profile, private session or embedded copy can have a different storage area. If your save was made on a partner site, return there first. Clearing the site’s data can erase the only copy.</p>
<p><a href="/guide/#saves">Find a missing save</a> · <a href="/loading-fix/">Diagnose a stalled launch</a></p>
<h2>Read the implementation</h2><p>The <a href="${project}">Max Payne 2 Web Port repository</a> credits the original port contributors and documents this integration. Inspect the <a href="${project}/blob/main/web/saves.js">save code</a> or try the <a href="${project}/blob/main/docs/embedding.md">iframe example</a>.</p>`],
  '/loading-fix/': ['Loading fixes','Max Payne 2 Browser Loading Fixes | MaxPayne2.net',
    'Diagnose a paused download, a black screen, missing graphics support or a player that works only in its own tab. Keep your local chapter saves safe.',
    `<small>SUPPORT / STARTUP</small><h1>Max Payne 2 won’t load in your browser?</h1>
<p>Check the last message next to the bar. Rain can continue while the download is paused. If you’ve already played on this device, keep your browser data intact while you troubleshoot.</p>
<nav class="jump" aria-label="Find your symptom"><a href="#zero">Paused at 0%</a><a href="#graphics">Graphics warning</a><a href="#black">Black screen</a><a href="#frame">Embedded player</a></nav>
<h2 id="zero">Paused at 0%</h2>
<ul><li><strong>Rotate your device.</strong> Turn off portrait lock and rotate sideways. If the site is inside a social app, open it in your usual browser first.</li>
<li><strong>Memory unknown.</strong> If you see <strong>Check &amp; play</strong>, the browser hasn’t supplied a memory estimate. Close heavy tabs, then tap once if you want to check graphics and start downloading on success.</li>
<li><strong>Limited resources.</strong> Automatic startup pauses at a reported 4 GB or below, or two or fewer processor threads. Closing tabs can free memory but won’t change those reported numbers. Try another device if this warning persists.</li>
<li><strong>Data Saver or interrupted launch.</strong> Use a stable connection. If the browser just closed unexpectedly, give it a few minutes before reopening the player. Repeated refreshes can keep interrupting the same load.</li></ul>
<h2 id="graphics">No usable graphics detected</h2><p>Open the browser’s system settings, check graphics acceleration and restart the browser if you changed it. On a managed Chromebook, that setting may be controlled by the administrator. Compare your result with the <a href="/device-tests/">tested launch conditions</a>.</p>
<h2 id="black">The bar moved, then the screen went black</h2><p>Note the last percentage and whether the menu appeared. If the browser reports a connection error, switch to a reliable network and retry once. If the whole tab disappears each time, close other games and video tabs before trying a device with more memory. Avoid deleting local saves to troubleshoot graphics.</p>
<h2 id="frame">The game is inside another website</h2><p>Try the <a href="/embed" target="_blank" rel="noopener">standalone player</a>. If that opens, the host may need to change its <a href="/guide/#embed-setup">iframe permissions or isolation headers</a>. An existing save may still be in the embedded session.</p>
<h2>Help reproduce the issue</h2><p>Send <a href="/contact/">Ahsan</a> your device model, browser version, last message and the step where you stopped. If it happens in one scene, include the <a href="/missions/">chapter name</a>. Leave out passwords and personal details.</p>
<p><a href="/?lite=1">Open the homepage with automatic loading off</a> · <a href="/how-it-works/">Read how the browser checks work</a></p>`]
};
