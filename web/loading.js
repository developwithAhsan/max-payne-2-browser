// Loading experience for the browser shell. Progress reflects real engine and game startup signals.
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const boot = $('boot'), lvl = $('lvl');
  if (!boot || !lvl) return;

  const t0 = performance.now();
  const EST_RAW = window.RN_RAW || 160 * 1048576;
  const S = {
    dl:{got:0,total:0,done:false,rawKnown:false},
    compiled:false,instAt:0,startAt:0,
    img:{n:0,count:0,got:0,bytes:0},
    snap:false,snapGot:0,snapTotal:0,data:false,first:false,sub:''
  };
  // Weighted phases: engine download 55%, engine compile 10%, game data 20%, first startup 15%.
  // Each value is sourced from the game's real loader hooks; no timed/demo progress is used.
  const ST = [
    ['dl','Preparing game files...'],
    ['compile','Starting game engine...'],
    ['data','Loading game resources...'],
    ['start','Almost there...']
  ];
  const wantMovies = new URLSearchParams(location.search).get('movies') === '1';
  const stageEl = $('b-stage');
  const percentEl = $('b-percent');
  const barEl = $('b-bar');
  const hintEl = $('b-hint');
  const etaEl = $('b-eta');
  const trackEl = document.querySelector('.track');
  const tipText = $('b-tip');
  let timer = 0, bootGone = false, tipTimer = 0, tipIndex = -1, rainFrame = 0;

  const tips = [
    'Shootdodge through doorways to get the first shot on waiting enemies.',
    'Kills made in Bullet Time help you keep it going. Stay aggressive.',
    'Painkillers heal over time, so take them before you are nearly down.',
    'Reload before entering a new room.',
    'Listen to enemies talking. They often give away their position.'
  ];

  function setTip(index) {
    if (!tips.length || !tipText) return;
    tipIndex = (index + tips.length) % tips.length;
    tipText.textContent = tips[tipIndex];
  }
  function nextTip() { setTip(tipIndex + 1); }
  function startTips() {
    if (tipTimer) return;
    setTip(0);
    tipTimer = setInterval(nextTip, 4000);
  }
  function stopTips() {
    clearInterval(tipTimer);
    tipTimer = 0;
  }

  const frac = () => {
    const f = {};
    f.dl = S.dl.total ? Math.min(1, S.dl.got / S.dl.total) : 0;
    f.compile = S.compiled ? 1 : S.dl.done ? .5 : 0;
    f.data = S.data ? 1
      : S.snapTotal ? Math.min(.97, S.snapGot / S.snapTotal)
      : S.snap ? .5
      : S.img.bytes ? Math.min(.97, S.img.got / S.img.bytes) : 0;
    f.start = S.first ? 1
      : S.instAt ? 1 - Math.exp(-(performance.now() - S.instAt) / 6000) : 0;
    return f;
  };
  const clock = n => {
    n = Math.max(0,Math.ceil(n));
    const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), s = n % 60;
    if (h) return h + ' hr ' + m + ' min left';
    if (m) return m + ' min ' + s + ' sec left';
    return s + ' sec left';
  };
  const elapsedClock = n => {
    n = Math.max(0,Math.floor(n));
    return String(Math.floor(n / 60)).padStart(2,'0') + ':' + String(n % 60).padStart(2,'0');
  };

  function overallProgress(f) {
    return Math.max(0,Math.min(1,
      f.dl * .55 +
      f.compile * .10 +
      f.data * .20 +
      f.start * .15
    ));
  }

  function paint() {
    if (bootGone) return;
    const f = frac();
    const cur = ST.find(([key]) => f[key] < 1) || ST[3];
    const key = cur[0];
    let label = cur[1];
    if (key === 'start' && !S.startAt) S.startAt = performance.now();
    if (key === 'data' && S.snap) label = 'Restoring saved game data...';
    if (key === 'start' && S.sub) label = S.sub;

    const progress = overallProgress(f);
    const percent = Math.floor(progress * 100);
    const elapsed = (performance.now() - t0) / 1000;
    const startElapsed = S.startAt ? (performance.now() - S.startAt) / 1000 : 0;

    if (barEl) barEl.style.setProperty('--mp2-progress', String(progress));
    if (stageEl) stageEl.textContent = label;
    if (percentEl) percentEl.textContent = percent + '%';
    if (trackEl) trackEl.setAttribute('aria-valuenow',String(percent));
    if (hintEl) hintEl.textContent = key === 'start'
      ? 'Startup time ' + elapsedClock(startElapsed)
      : 'Elapsed ' + elapsedClock(elapsed);

    if (etaEl) {
      if (elapsed > 2 && progress > .015 && progress < .995) {
        etaEl.textContent = clock((elapsed / progress) * (1 - progress));
      } else if (progress >= .995) {
        etaEl.textContent = 'Almost ready';
      } else {
        etaEl.textContent = 'Calculating time...';
      }
    }
    boot.dataset.stage = key;
  }

  function hideBoot() {
    if (bootGone) return;
    bootGone = true;
    clearInterval(timer);
    stopTips();
    if (rainFrame) cancelAnimationFrame(rainFrame);
    boot.classList.add('off');
    setTimeout(() => { boot.style.display = 'none'; }, 420);
  }

  // Subtle rain overlay, matching the supplied reference. It stops as soon as the boot screen ends.
  function startRain() {
    const canvas = $('rain');
    if (!canvas || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0;
    const drops = Array.from({length:110},() => ({
      x:Math.random(),y:Math.random(),speed:.008 + Math.random() * .012
    }));
    const resize = () => {
      w = canvas.width = Math.max(1,window.innerWidth);
      h = canvas.height = Math.max(1,window.innerHeight);
    };
    resize();
    window.addEventListener('resize',resize,{passive:true});
    const draw = () => {
      if (bootGone) return;
      ctx.clearRect(0,0,w,h);
      ctx.strokeStyle = 'rgba(190,205,215,.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const d of drops) {
        d.y = (d.y + d.speed) % 1;
        const x = d.x * w, y = d.y * h;
        ctx.moveTo(x,y);
        ctx.lineTo(x - 3,y + 18);
      }
      ctx.stroke();
      rainFrame = requestAnimationFrame(draw);
    };
    rainFrame = requestAnimationFrame(draw);
  }

  // Mission overlay: only the mission title, status, and one simple bar remain.
  let lvlTick = 0, lvlSince = 0, lvlWas = '';
  const NAME = id => id ? id.replace(/^\d+_/,'').replace(/_[BC]$/,'').replace(/_/g,' ').replace(/\bMaxs\b/,"Max's") : '';
  const guestLevel = () => { try { return window.MPFF?.read?.()?.level || ''; } catch { return ''; } };
  const lvlName = $('lvl-name'), lvlStatus = $('lvl-status');
  function paintLevel(name) {
    if (lvlName) lvlName.textContent = name ? NAME(name) : 'Preparing mission';
    const elapsed = (performance.now() - lvlSince) / 1000;
    if (lvlStatus) lvlStatus.textContent = elapsed > 40
      ? 'This mission is taking longer than usual. Keep the tab open while it finishes.'
      : 'Preparing level data and resources';
  }
  function lvlStart() {
    lvlSince = performance.now();
    lvlWas = new URLSearchParams(location.search).get('level') || guestLevel();
    paintLevel(lvlWas);
    lvl.classList.add('on');
    clearInterval(lvlTick);
    lvlTick = setInterval(() => {
      const g = guestLevel();
      if (g && g !== lvlWas) lvlWas = g;
      paintLevel(lvlWas);
    },500);
  }
  function lvlEnd() {
    clearInterval(lvlTick);
    lvl.classList.remove('on');
  }

  window.MPLoad = {
    wasm(p) {
      p.then(r => {
        if (!r.ok || !r.body) return;
        const enc = r.headers.get('Content-Encoding');
        const cl = +r.headers.get('Content-Length') || 0;
        const raw = +r.headers.get('X-Raw-Length') || 0;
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
      if (/^\[boot\] wasm instantiated/.test(s)) {
        S.compiled = true;
        S.instAt = performance.now();
      } else if (/^files: game probes /.test(s)) {
        S.sub = 'Loading scripts & shaders...';
      } else if (/^files: virtual data\/menu\/menu\.txt ready/.test(s)) {
        S.sub = 'Preparing main menu...';
      } else if (/^snap: (menu active|first restored frame)|^settings: menu mode|^RN_JUMP: menu active/.test(s)) {
        S.first = true;
        paint();
        hideBoot();
      } else if (/^\[gpu\] first frame on screen/.test(s)) {
        if (wantMovies || S.snap) {
          S.first = true;
          paint();
          hideBoot();
        } else {
          S.sub = S.sub || 'Initializing game engine...';
          setTimeout(() => {
            if (!bootGone) {
              S.first = true;
              paint();
              hideBoot();
            }
          },25000);
        }
      } else if (/^level load: start/.test(s)) {
        S.first = true;
        paint();
        hideBoot();
        lvlStart();
      } else if (/^level load: done/.test(s)) {
        lvlEnd();
      } else if (window.gateStop?.test(s)) {
        hideBoot();
        lvlEnd();
      }
    }
  };

  startTips();
  startRain();
  timer = setInterval(paint,120);
  paint();
})();