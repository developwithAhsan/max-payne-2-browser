// Inputs and expectations for tests/launch.py. GPU success is simulated at the graphics API boundary.
export const cases = [
  ['phone',null,8,'unknown','choice'],
  ['phone',null,8,'allow','manual'],
  ['phone',null,8,'deny','graphics'],
  ['tablet',null,8,'unknown','choice'],
  ['chromebook',null,4,'unknown','choice'],
  ['phone',2,8,'unknown','memory'],
  ['phone',4,8,'unknown','memory'],
  ['desktop',8,2,'unknown','memory'],
  ['phone',8,8,'deny','graphics'],
  ['phone',8,8,'allow','auto'],
  ['desktop',8,8,'allow','auto'],
  ['desktop',8,8,'webgl','auto'],
  ['desktop',8,8,'deny','graphics'],
  ['desktop',8,8,'saveData','saver'],
  ['desktop',8,8,'noIsolation','threads'],
  ['desktop',8,8,'interrupted','interrupted']
];
const signal = {unknown:'No graphics probe', allow:'WebGPU available',webgl:'WebGL 2 fallback',deny:'No graphics',saveData:'Data Saver',noIsolation:'Isolation off',interrupted:'Interrupted launch'};
const outcome = {choice:'Check &amp; play offered',manual:'Manual start',graphics:'Graphics warning',memory:'Resource pause',auto:'Automatic start',saver:'Data Saver pause',threads:'Threads warning',interrupted:'Retry paused'};
const rows = cases.map(([type,gb,cores,probe,status]) =>
  `<tr><th scope="row">${type}</th><td>${gb?gb+' GB':'Unknown'} / ${cores}</td><td>${signal[probe]}</td><td>${outcome[status]}</td></tr>`).join('');
export const devicePage = ['Device tests','Max Payne 2 Browser Compatibility Tests | MaxPayne2.net',
  'Compare phone, tablet, Chromebook and PC startup checks. See when the browser offers manual play, checks WebGL 2 or pauses before the game downloads.',
  `<small>TEST LOG / 29 DECEMBER 2026</small><h1>Max Payne 2 browser compatibility tests</h1>
<p>A phone that doesn’t report its memory can still have enough to play. On MaxPayne2.net, turn the phone sideways. If you see <strong>Check &amp; play</strong>, tap it to check graphics and start the download if supported. Closing the notice leaves the player paused.</p>
<h2>What we tested</h2>
<p>These ${cases.length} automated checks used Chromium 131 with simulated browser signals. Each phone and tablet started upright and rotated to landscape. We tested the page up to the first request for player scripts, with game resources blocked. An automatic or manual start means the launcher reached that request. Frame rate, full gameplay and individual hardware models remain untested.</p>
<p>The second column shows the reported memory estimate and processor thread count. “Unknown” means the browser did not expose a memory estimate. A graphics warning after that choice means the manual check ran and found no usable graphics path.</p>
<div class="results" role="region" aria-label="Startup test results" tabindex="0"><table><caption>Launcher results by simulated device</caption><thead><tr><th scope="col">Profile</th><th scope="col">RAM / threads</th><th scope="col">Test condition</th><th scope="col">Result</th></tr></thead><tbody>${rows}</tbody></table></div>
<h2>Compare your result</h2><p>A browser can report a rounded memory figure that differs from the number on the box. If the poster says <strong>Paused</strong>, check the message first. A moving background doesn’t tell you whether files are downloading.</p>
<p><a href="/loading-fix/">Match the warning to a fix</a> · <a href="/how-it-works/">How the checks work</a> · <a href="/guide/#devices">Device setup</a></p>
<h2>Report a physical device test</h2><p>To share your experience, <a href="/contact/">contact Ahsan</a> with the model, browser version and the furthest point reached, such as the menu or hospital. Say whether you used an embedded player. The table uses scripted cases and doesn’t collect visitor results.</p>`];
