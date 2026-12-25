// Loading experience for the browser shell. This observes loader facts only; it never changes game code or input.
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const boot = $('boot'), lvl = $('lvl');
  if (!boot || !lvl) return;
  const t0 = performance.now(), MB = n => (n / 1048576).toFixed(1);
  const EST_RAW = window.RN_RAW || 160 * 1048576;
  const S = { dl:{got:0,total:0,done:false,rawKnown:false}, compiled:false, instAt:0, startAt:0,
    img:{n:0,count:0,got:0,bytes:0}, snap:false, snapGot:0, snapTotal:0, data:false, first:false, sub:'' };
  const ST = [['dl','Downloading engine'],['compile','Compiling engine'],['data','Preparing game data'],['start','Starting Max Payne 2']];
  const wantMovies = new URLSearchParams(location.search).get('movies') === '1';
  const stageEl = $('b-stage'), numEl = $('b-num'), percentEl = $('b-percent'), barEl = $('b-bar'), hintEl = $('b-hint');
  const tipKind = $('b-tip-kind'), tipTitle = $('b-tip-title'), tipText = $('b-tip');
  let timer = 0, bootGone = false, tipTimer = 0, tipIndex = -1;

  const tips = [
    ['BULLET TIME','Control the pace','Bullet Time slows the action, giving you a little more time to line up a shot. Use the control assigned in the game options.'],
    ['SHOOTDODGE','Move while the action slows','Shootdodge combines a leap with gunfire. Check the original control binding in Options before starting a fight.'],
    ['PAINKILLERS','Watch your health','Painkillers restore health. Collect them when you find them and use them before a fight gets desperate.'],
    ['WEAPON NOTES','Choose the right range','Shotguns are strongest up close. Give yourself distance when using a precision weapon.'],
    ['DUAL SIDEARMS','More fire, more rounds','Dual-wielded pistols can put pressure on enemies quickly, but keep an eye on ammunition and reload between encounters.'],
    ['AUTOMATIC WEAPONS','Control your bursts','Automatic weapons can spend ammunition quickly. Short, deliberate bursts help you stay ready for the next encounter.'],
    ['DESKTOP CONTROLS','Your key bindings are yours','The original PC controls can be viewed and changed in the game’s Options menu. Mouse sensitivity can be adjusted there too.'],
    ['GAMEPAD','Use the standard layout','The left stick moves and the right stick aims. The right trigger fires; the left trigger activates Bullet Time.'],
    ['MOBILE CONTROLS','Move with the left thumb','Touch movement uses a virtual stick where your left thumb lands. Drag on the right side to look and aim.'],
    ['MOBILE HUD','Your fire button can aim too','On touch devices, hold Fire to shoot; dragging from the fire area also helps aim. Use the nearby buttons for the other actions.'],
    ['WEAPON SWITCHING','Keep a second option ready','Switch weapons with the game’s weapon controls. On touch screens, use the previous/next buttons in the weapon strip.'],
    ['RELOAD TIP','Reload between encounters','A quiet moment is a good time to reload. Avoid discovering an empty magazine halfway through a firefight.'],
    ['GRAPHIC NOVEL','The story is part of the game','Max Payne 2 uses graphic-novel panels to tell its story. Let the sequence play or use the game’s page controls.'],
    ['SAVES','Your browser stores progress locally','Supported saves stay in this browser on this device. Clearing site data or switching browsers can remove or separate them.'],
    ['PERFORMANCE','Give the game some room','Closing heavy background tabs can help on devices with limited memory or integrated graphics.'],
    ['AUDIO','Enable sound after the first tap','Browsers may wait for a click or tap before enabling audio. Interact with the page if sound has not started.'],
    ['CAMERA','Look around before advancing','Use the mouse or right-side touch drag to look around and check the space ahead before moving into danger.'],
    ['MISSION LOAD','Large levels need a moment','The next mission may load shared data and level-specific files. Keep the tab open until the game reports that loading is complete.']
  ];

  function setTip(index) {
    if (!tips.length) return;
    tipIndex = (index + tips.length) % tips.length;
    const [kind,title,body] = tips[tipIndex];
    if (tipKind) tipKind.textContent = kind;
    if (tipTitle) tipTitle.textContent = title;
    if (tipText) tipText.textContent = body;
    if (tipKind) tipKind.dataset.index = String(tipIndex);
  }
  function nextTip() { setTip(tipIndex + 1); }
  function startTips() {
    if (tipTimer) return;
    setTip(0);
    tipTimer = setInterval(nextTip, 6200);
  }
  function stopTips() { clearInterval(tipTimer); tipTimer = 0; }

  const frac = () => {
    const f = {};
    f.dl = S.dl.total ? Math.min(1, S.dl.got / S.dl.total) : 0;
    f.compile = S.compiled ? 1 : S.dl.done ? .5 : 0;
    f.data = S.data ? 1 : S.snapTotal ? Math.min(.97, S.snapGot / S.snapTotal) : S.snap ? .5 : S.img.bytes ? Math.min(.97, S.img.got / S.img.bytes) : 0;
    f.start = S.first ? 1 : S.instAt ? 1 - Math.exp(-(performance.now() - S.instAt) / 6000) : 0;
    return f;
  };
  const clock = n => String(Math.floor(n / 60)).padStart(2,'0') + ':' + String(n % 60).padStart(2,'0');

  function paint() {
    if (bootGone) return;
    const f = frac();
    const cur = ST.find(([k]) => f[k] < 1) || ST[3];
    const k = cur[0];
    let label = cur[1];
    if (k === 'start' && !S.startAt) S.startAt = performance.now();
    const totalBytes = S.dl.total || EST_RAW;
    const downloadedBytes = Math.min(S.dl.got, totalBytes);
    const progress = totalBytes ? Math.max(0, Math.min(1, downloadedBytes / totalBytes)) : 0;
    const percent = Math.floor(progress * 100);
    if (k === 'data' && S.snap) label = 'Restoring your menu';
    if (k === 'start' && S.sub) label = S.sub;
    if (barEl) barEl.style.setProperty('--p', progress.toFixed(4));
    if (stageEl) stageEl.textContent = label;
    if (numEl) numEl.textContent = MB(downloadedBytes) + ' MB / ' + MB(totalBytes) + ' MB';
    if (percentEl) percentEl.textContent = percent + '%';
    const elapsed = Math.floor((performance.now() - t0) / 1000);
    const startElapsed = S.startAt ? Math.floor((performance.now() - S.startAt) / 1000) : 0;
    boot.dataset.stage = k;
    if (hintEl) {
      hintEl.textContent = k === 'start' ? 'Startup elapsed ' + clock(startElapsed) + ' · ' + (S.sub || 'Waiting for the first game frame')
        : k === 'dl' && elapsed > 8 ? 'First visit downloads the engine. A saved browser copy can speed up later visits.'
        : k === 'data' && S.snap && S.snapTotal ? 'Restoring menu snapshot · ' + MB(S.snapGot) + ' / ' + MB(S.snapTotal) + ' MB'
        : k === 'data' && S.img.count ? S.img.n + ' / ' + S.img.count + ' game files · ' + MB(S.img.got) + ' MB loaded'
        : 'Elapsed ' + clock(elapsed);
    }
  }
  function hideBoot() {
    if (bootGone) return;
    bootGone = true;
    clearInterval(timer);
    stopTips();
    boot.classList.add('off');
    setTimeout(() => { boot.style.display = 'none'; }, 420);
  }

  // Mission overlay: it remains visible until the game's real "level load: done" event.
  let lvlTick = 0, lvlTipTimer = 0, lvlSince = 0, lvlWas = '', lvlTipIndex = 0;
  const levelTips = [
    ['MISSION NOTE','Shared game data is reused where possible between missions.'],
    ['COMBAT NOTE','Keep an eye on ammunition and reload when the area is quiet.'],
    ['BULLET TIME','Slow the action when you need a clearer moment to aim.'],
    ['HEALTH CHECK','Painkillers restore health. Save them for when you need them.'],
    ['CONTROLS','Desktop bindings can be checked or changed from the game’s Options menu.'],
    ['TOUCH','Left thumb moves; drag on the right side to look and aim.'],
    ['GAMEPAD','Left stick moves, right stick aims, right trigger fires.'],
    ['WEAPON NOTE','Shotguns favour close encounters; precision weapons suit longer sight lines.'],
    ['PLEASE WAIT','Keep this tab open while the mission’s required files are prepared.']
  ];
  const NAME = id => id ? id.replace(/^\d+_/,'').replace(/_[BC]$/,'').replace(/_/g,' ').replace(/\bMaxs\b/,"Max's") : '';
  const guestLevel = () => { try { return window.MPFF?.read?.()?.level || ''; } catch { return ''; } };
  const lvlName = $('lvl-name'), lvlTime = $('lvl-time'), lvlTipKind = $('lvl-tip-kind'), lvlTip = $('lvl-tip-text'), lvlStatus = $('lvl-status');
  function paintLevel(name) {
    if (lvlName) lvlName.textContent = name ? NAME(name) : 'Preparing mission';
    if (lvlTime) lvlTime.textContent = clock(Math.floor((performance.now() - lvlSince) / 1000));
    const elapsed = (performance.now() - lvlSince) / 1000;
    if (lvlStatus) lvlStatus.textContent = elapsed > 40 ? 'This mission is taking longer than usual. Keep the tab open while it finishes.' : 'Preparing level data and resources';
  }
  function setLevelTip() {
    const item = levelTips[lvlTipIndex % levelTips.length];
    if (lvlTipKind) lvlTipKind.textContent = item[0];
    if (lvlTip) lvlTip.textContent = item[1];
    lvlTipIndex++;
  }
  function lvlStart() {
    lvlSince = performance.now();
    lvlWas = new URLSearchParams(location.search).get('level') || guestLevel();
    paintLevel(lvlWas);
    setLevelTip();
    lvl.classList.add('on');
    clearInterval(lvlTick);
    clearInterval(lvlTipTimer);
    lvlTick = setInterval(() => {
      const g = guestLevel();
      if (g && g !== lvlWas) lvlWas = g;
      paintLevel(lvlWas);
    }, 500);
    lvlTipTimer = setInterval(setLevelTip, 6800);
    startTips();
  }
  function lvlEnd() {
    clearInterval(lvlTick);
    clearInterval(lvlTipTimer);
    stopTips();
    lvl.classList.remove('on');
  }

  window.MPLoad = {
    wasm(p) {
      p.then(r => {
        if (!r.ok || !r.body) return;
        const enc = r.headers.get('Content-Encoding'), cl = +r.headers.get('Content-Length') || 0, raw = +r.headers.get('X-Raw-Length') || 0;
        S.dl.rawKnown = raw > 0 || (!enc && cl > 0);
        S.dl.total = raw || (!enc && cl) || EST_RAW;
        const rd = r.clone().body.getReader();
        (async () => {
          for (;;) {
            const {done,value} = await rd.read();
            if (done) break;
            S.dl.got += value.length;
            if (S.dl.got > S.dl.total) S.dl.total = Math.ceil(S.dl.got * 1.02);
          }
          if (!S.dl.rawKnown && S.dl.got) S.dl.total = S.dl.got;
          S.dl.done = true;
        })().catch(() => { S.dl.done = true; });
      }).catch(() => {});
      return p;
    },
    imgs(count,bytes) { S.img.count = count; S.img.bytes = bytes; },
    img(n) { S.img.n++; S.img.got += n; },
    snap() { S.snap = true; },
    snapBytes(got,total) { S.snap = true; S.snapGot = got; S.snapTotal = total; paint(); },
    dataDone() { S.data = true; },
    onLine(s) {
      if (/^\[boot\] wasm instantiated/.test(s)) { S.compiled = true; S.instAt = performance.now(); }
      else if (/^files: game probes /.test(s)) S.sub = 'Loading scripts & shaders';
      else if (/^files: virtual data\/menu\/menu\.txt ready/.test(s)) S.sub = 'Preparing main menu';
      else if (/^snap: (menu active|first restored frame)|^settings: menu mode|^RN_JUMP: menu active/.test(s)) { S.first = true; paint(); hideBoot(); }
      else if (/^\[gpu\] first frame on screen/.test(s)) {
        if (wantMovies || S.snap) { S.first = true; paint(); hideBoot(); }
        else { S.sub = S.sub || 'Initializing game engine'; setTimeout(() => { if (!bootGone) { S.first = true; paint(); hideBoot(); } }, 25000); }
      }
      else if (/^level load: start/.test(s)) { S.first = true; paint(); hideBoot(); lvlStart(); }
      else if (/^level load: done/.test(s)) lvlEnd();
      else if (window.gateStop?.test(s)) { hideBoot(); lvlEnd(); }
    }
  };
  startTips();
  timer = setInterval(paint, 120);
  paint();
})();