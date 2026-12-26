// Touch controls for phones and tablets: the same keys and mouse a keyboard player uses (input.js), so the game code does
// not change. Pattern from nfsu2-web touch.ts (MIT): the stick appears where the left thumb lands, a tap on a menu is a
// click, every touch is ours (touch-action none). Layout from Max Payne Mobile: fire button that also aims, drag to look.
'use strict';
const TK = { W: 0x11, A: 0x1e, S: 0x1f, D: 0x20, R: 0x13, SPACE: 0x39, C: 0x2e, E: 0x12, TAB: 0x0f, Q: 0x10, LSHIFT: 0x2a, ESC: 0x01 };   // rea/map/input.md 2
const LOOK = 2.5;       // mouse counts per CSS px of drag: a phone is narrower than a mouse's reach
const STICK = 56, DEAD = 12, MIN_PRESS = 70;
// Touch FSM states (single writer: dispatchTouch).
const T_IDLE = 0;
const T_STICK = 1;
const T_LOOK = 2;
const T_BUTTON = 3;
const T_TAP = 4;

function startTouch(input, canvas) {
  const forced = new URLSearchParams(location.search).has('touch');
  const stage = document.getElementById('game-stage') || canvas.parentElement;
  for (const t of ['gesturestart', 'gesturechange']) document.addEventListener(t, e => e.preventDefault(), { passive: false });   // Safari ignores user-scalable=no
  const blockTouch = e => e.preventDefault();
  canvas.addEventListener('touchstart', blockTouch, { passive: false });   // no synthetic mouse, no pointer lock
  canvas.style.touchAction = 'none';

  const css = document.createElement('style');
  css.textContent = `
    #touch{--u:clamp(3px,1vmin,6px);--right:env(safe-area-inset-right,0px);--bottom:env(safe-area-inset-bottom,0px);
      position:absolute;inset:0;pointer-events:none;user-select:none;-webkit-touch-callout:none}
    #touch[hidden]{display:none!important}
    #touch .b{box-sizing:border-box;position:absolute;pointer-events:auto;touch-action:none;appearance:none;margin:0;padding:0;
      display:flex;flex-direction:column;justify-content:center;align-items:center;gap:1px;background:#090d14a8;
      border:2px solid #ffffff99;border-radius:50%;color:white;font:750 clamp(9px,2.5vmin,14px)/1 Arial,sans-serif;
      width:var(--size);height:var(--size);transition:background .1s;cursor:pointer;-webkit-tap-highlight-color:transparent}
    #touch .b svg{width:50%;height:50%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
    #touch .fire{background:#bc101acc;border:3px solid #ff777d}
    #touch .heal{border-color:#76da91;border-radius:14px;left:50%;transform:translateX(-50%);bottom:calc(6px + var(--bottom))}
    #touch .b.on{background:#db1420;border-color:#ffbfc2}
    #touch .pause,#touch .save{top:max(6px,env(safe-area-inset-top));left:calc(8px + env(safe-area-inset-left));--size:46px}
    #touch .save{top:calc(max(6px,env(safe-area-inset-top)) + 51px)}
    #touch .bar{position:absolute;top:calc(max(6px,env(safe-area-inset-top)) + 50px);right:calc(10px + var(--right));display:flex}
    #touch .bar .b{position:relative;--size:clamp(44px,12vmin,62px);border-radius:12px 0 0 12px}
    #touch .bar .b:last-child{border-radius:0 12px 12px 0}
    #touch .slot{width:calc(21 * var(--u));background:#090d14ab;color:#fff;display:grid;place-items:center;border-block:2px solid #ffffff99}
    #touch .slot svg{width:38px;height:38px;stroke:white;fill:none}
    #touch #stick{position:absolute;left:0;top:0;transform:translate(calc(22 * var(--u) + env(safe-area-inset-left)),calc(100% + 10px));
      margin:-56px;width:112px;height:112px;border-radius:50%;border:2px solid #fff9;background:#0c0e1266;opacity:.82}
    #touch #stick:not([style]){top:calc(100% - var(--bottom) - 82px);transform:translateX(calc(22 * var(--u) + env(safe-area-inset-left)))}
    #touch #nub{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:#fffc}
    @media(orientation:portrait){#touch{--u:.86vmin}#touch .heal{bottom:calc(70 * var(--u) + var(--bottom))}}
    @media(max-height:370px) and (orientation:landscape){#touch .bar{top:max(6px,env(safe-area-inset-top));right:auto;left:26%}}
    @media(max-width:540px) and (orientation:landscape){#touch .bar{left:70px;top:58px;right:auto}#touch .heal{left:36%}}
    #fsguide { position: fixed; inset: 0; z-index: 30; display: grid; place-items: center; pointer-events: auto; touch-action: none;
               background: color-mix(in srgb, var(--ink) 82%, transparent); font: 500 16px/1.35 var(--font); color: var(--paper2);
               padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
    #fsguide[hidden] { display: none; }
    #fsguide .card { width: min(620px, 92vw); max-height: 92vh; overflow: auto; padding: 18px 20px 16px; background: var(--ink);
                     border: 1.5px solid var(--hud-line); border-radius: 14px; }
    #fsguide h2 { margin: 0 0 4px; font: 700 22px/1.1 var(--font); letter-spacing: .04em; text-transform: uppercase; }
    #fsguide .sub { margin: 0 0 14px; color: var(--micro); }
    #fsguide ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; counter-reset: s; }
    #fsguide li { counter-increment: s; padding: 10px 10px 12px; border: 1px solid var(--hud-line); border-radius: 10px; }
    #fsguide li::before { content: counter(s); display: grid; place-items: center; width: 24px; height: 24px; margin-bottom: 8px; border-radius: 50%;
                          background: var(--red); color: var(--on); font: 700 15px/1 var(--font); }
    #fsguide svg { width: 20px; height: 20px; vertical-align: -4px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    #fsguide b { color: var(--on); }
    #fsguide .note { margin: 12px 0 0; font-size: 14px; color: var(--micro); }
    #fsguide button { display: block; margin: 14px 0 0 auto; min-height: 44px; padding: 0 22px; border: 0; border-radius: 10px; background: var(--paper2);
                      color: var(--ink); font: 700 17px/1 var(--font); letter-spacing: .04em; text-transform: uppercase; }
    #fsguide button:active { transform: scale(.97); transition: transform 120ms var(--E-std); }
    @media (orientation: portrait) { #fsguide ol { grid-template-columns: 1fr; } }

    @media (prefers-reduced-motion: reduce) { #touch .b, #touch .bar { transition: none; } #touch .b.on { transform: none; } }`;
  document.head.append(css);
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {     // drawn here, 24-unit grid, stroked in the glyph colour
    dodge: '<path d="M3 17q7-14 17-6M20 5v6h-6M4 21h16"/>',
    nade: '<circle cx="11" cy="14" r="7"/><path d="M9 7V4h5l4 4"/>',
    fire: '<circle cx="12" cy="12" r="6.5"/><path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
    time: '<path d="M6.5 3h11M6.5 21h11M7.5 3c0 5 9 5 9 9s-9 4-9 9M16.5 3c0 5-9 5-9 9s9 4 9 9"/><path d="M10 18.5h4"/>',
    jump: '<path d="M12 19.5V5M6 11l6-6 6 6"/>',
    crouch: '<path d="M12 4v11M6.5 10l5.5 5.5 5.5-5.5M5 20h14"/>',
    reload: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 3.5v4.2h-4.2"/>',
    // A hand: the glyph mobile games put on interact (maintainer 2026-11-20 did not find Use behind a door-arrow).
    use: '<path d="M9.5 13V4.5a1.5 1.5 0 0 1 3 0V11M12.5 10.5a1.5 1.5 0 0 1 3 0V12M15.5 11.5a1.5 1.5 0 0 1 3 0v3a6.5 6.5 0 0 1-6.5 6.5h-1a5 5 0 0 1-4-2L4 15.5a1.5 1.5 0 0 1 2.4-1.8L9.5 16"/>',
    pill: '<g transform="rotate(-40 12 12)"><rect x="2.5" y="8.5" width="19" height="7" rx="3.5"/><path d="M12 8.5H6a3.5 3.5 0 0 0 0 7h6z" fill="currentColor"/></g>',
    zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5M10.5 7.5v6M7.5 10.5h6"/>',
    save: '<path d="M7 3.5h10v17l-5-4-5 4z"/>',
    pause: '<path d="M9 5.5v13M15 5.5v13"/>',
    more: '<circle cx="5.5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18.5" cy="12" r="1.2" fill="currentColor"/>',
    prev: '<path d="M14.5 6l-6 6 6 6"/>',
    next: '<path d="M9.5 6l6 6-6 6"/>',
    full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  };
  const GUN = svg('<path d="M3 8h16.5v3.5H11l-1 1.5v.5H8.5L7.5 19H3.5L5 13.5 3 11.5z"/><path d="M9.5 11.5v2"/>');
  const root = document.createElement('div');
  root.id = 'touch';
  root.hidden = true;
  root.innerHTML = '<div id="stick"><div id="nub"></div></div>';
  root.addEventListener('touchstart', blockTouch, { passive: false });
  document.getElementById('menupad')?.addEventListener('touchstart', blockTouch, { passive: false });
  stage.append(root);
  const stick = root.querySelector('#stick'), nub = root.querySelector('#nub');

  const key = k => [() => input.key(k, true), () => input.key(k, false)];
  // Explicit touch FSM state: all pointer transitions, stick WASD, button release timers,
  // wake lock, and UI mode sync live here and transition through dispatchTouch().
  const touch = {
    state: T_IDLE,
    pointers: new Map(),   // pointerId -> { state: T_STICK|T_LOOK|T_BUTTON|T_TAP, ... }
    stickId: null,         // pointerId currently owning T_STICK
    wasd: 0,               // active WASD bitmask for T_STICK
    upTimers: new Map(),   // button el -> { id, up } for MIN_PRESS delayed release
    wakeLock: null,        // Screen Wake Lock sentinel
    modeTimer: 0,          // periodic menu/play HUD visibility sync timer
  };
  function syncTouchState() {
    let next = T_IDLE;
    for (const rec of touch.pointers.values()) next = rec.state;
    touch.state = next;
  }
  const WASD = [[1, TK.W], [2, TK.S], [4, TK.A], [8, TK.D]];
  function setWasd(next) {
    const diff = next ^ touch.wasd;
    if (!diff) return;
    for (let i = 0; i < 4; i++) { const bit = WASD[i][0]; if (diff & bit) input.key(WASD[i][1], !!(next & bit)); }
    touch.wasd = next;
  }
  function updateStick(rec, e) {
    let dx = e.clientX - rec.ox, dy = e.clientY - rec.oy;
    const n = Math.hypot(dx, dy);
    if (n > STICK) { dx *= STICK / n; dy *= STICK / n; }
    nub.style.transform = `translate(${dx}px, ${dy}px)`;
    if (n < DEAD) return setWasd(0);
    const a = Math.atan2(dy, dx) / Math.PI * 8;     // eight ways: each key holds 3/8 of the circle
    setWasd((a > -7 && a < -1 ? 1 : 0) | (a > 1 && a < 7 ? 2 : 0) | (Math.abs(a) > 5 ? 4 : 0) | (Math.abs(a) < 3 ? 8 : 0));
  }
  function moveLook(rec, e) {
    input.move((e.clientX - rec.x) * LOOK, (e.clientY - rec.y) * LOOK);
    rec.x = e.clientX; rec.y = e.clientY;
  }
  // A tap in the graphic novel is the Esc key, as on a desktop: the first stops the autoplay, the second leaves the novel
  // (maintainer 2026-12-10; the A/D page keys did nothing while the novel autoplays, so a 104 s opening could not be skipped). A menu tap is a click at the touch point, made by web/input.js's 1:1 absolute
  // mapping on pointerdown (host/input.c input_menu_abs writes the menu's own cursor, 0x40..0x4ff); this file must not
  // click as well: two click paths doubled the press and left the drawn cursor in the corner (build/logs/phone_p_menutap.log).
  const keyTap = (key, n = 2, maxMs = 120) => new Promise(r => {
    const pace = window.RN_PACE;
    input.key(key, true);
    if (!pace) { setTimeout(() => { input.key(key, false); r(); }, maxMs); return; }
    const target = pace.shown + n, t0 = performance.now();
    const poll = () => {
      if (pace.shown >= target || performance.now() - t0 >= maxMs) { input.key(key, false); return r(); }
      requestAnimationFrame(poll);
    };
    requestAnimationFrame(poll);
  });
  // Single-writer transition/dispatch helper for the touch FSM.
  function dispatchTouch(action, id, e, extra) {
    if (action === 'reset') {
      for (const pid of [...touch.pointers.keys()]) dispatchTouch('cancel', pid);
      for (const [el, t] of touch.upTimers) { clearTimeout(t.id); touch.upTimers.delete(el); t.up(); }
      return;
    }
    if (action === 'down') {
      switch (extra.state) {
        case T_STICK: {
          if (touch.stickId !== null) return;
          touch.stickId = id;
          const rec = { state: T_STICK, ox: e.clientX, oy: e.clientY };
          const bounds = root.getBoundingClientRect();
          stick.style.transform = `translate3d(${rec.ox - bounds.left}px, ${rec.oy - bounds.top}px, 0)`; stick.style.opacity = '1';
          touch.pointers.set(id, rec);
          updateStick(rec, e);
          break;
        }
        case T_LOOK:
          touch.pointers.set(id, { state: T_LOOK, x: e.clientX, y: e.clientY });
          break;
        case T_BUTTON: {
          const btn = extra.btn;
          const pending = touch.upTimers.get(btn.el);
          if (pending) { clearTimeout(pending.id); touch.upTimers.delete(btn.el); }
          btn.el.classList.add('on');
          btn.el.closest('.bar')?.classList.add('on');
          btn.down();
          touch.pointers.set(id, { state: T_BUTTON, btn, x: e.clientX, y: e.clientY, t0: performance.now() });
          break;
        }
        case T_TAP:
          touch.pointers.set(id, { state: T_TAP, kind: extra.kind, key: extra.key, sx: e.clientX, sy: e.clientY });
          break;
      }
      syncTouchState();
      return;
    }
    const rec = touch.pointers.get(id);
    if (!rec) return false;
    if (action === 'move') {
      switch (rec.state) {
        case T_STICK: updateStick(rec, e); break;
        case T_LOOK: moveLook(rec, e); break;
        case T_BUTTON: if (rec.btn.look) moveLook(rec, e); break;
        case T_TAP: break;
      }
      return true;
    }
    if (action === 'up' || action === 'cancel') {
      touch.pointers.delete(id);
      switch (rec.state) {
        case T_STICK:
          if (touch.stickId === id) { touch.stickId = null; setWasd(0); stick.removeAttribute('style'); nub.style.transform = ''; }
          break;
        case T_LOOK:
          break;
        case T_BUTTON: {
          const btn = rec.btn;
          // Another finger may still hold the same button: only release once the last pointer on it lifts.
          let stillHeld = false;
          for (const other of touch.pointers.values()) if (other.state === T_BUTTON && other.btn === btn) { stillHeld = true; break; }
          if (stillHeld) break;
          btn.el.classList.remove('on');
          const barEl = btn.el.closest('.bar');
          if (barEl && !barEl.querySelector('.b.on')) barEl.classList.remove('on');
          // The game reads keys once a frame and acts on the change: a very short tap must still span a game frame.
          if (btn.up) {
            const pending = touch.upTimers.get(btn.el);
            if (pending) { clearTimeout(pending.id); touch.upTimers.delete(btn.el); }
            const rem = action === 'cancel' ? 0 : Math.max(0, MIN_PRESS - (performance.now() - rec.t0));
            if (rem > 0) {
              const tid = setTimeout(() => { touch.upTimers.delete(btn.el); btn.up(); }, rem);
              touch.upTimers.set(btn.el, { id: tid, up: btn.up });
            } else {
              btn.up();
            }
          }
          btn.after?.();
          break;
        }
        case T_TAP:
          if (action === 'up' && rec.kind === 'novel') keyTap(rec.key);
          break;
      }
      syncTouchState();
    }
  }
  // One control: a button that holds its key while the finger is down. look: dragging it also aims. after: runs on release.
  const make = (name, icon, cls, [down, up], look, after) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'b ' + cls; b.setAttribute('aria-label', name); b.innerHTML = svg(ICON[icon]);
    const btn = { el: b, down, up, look, after };
    b.addEventListener('pointerdown', e => {
      if (window.MP_TOUCH_DISABLED || input.mode() !== 3) return;
      e.preventDefault(); try { b.setPointerCapture?.(e.pointerId); } catch {}
      dispatchTouch('down', e.pointerId, e, { state: T_BUTTON, btn });
    });
    return b;
  };
  // Use the engine input bridge. The game draws real ammo, weapons and painkiller counts.
  function disc(name, icon, label, action, size, right, bottom, look = false) {
    const b = make(name, icon, icon, action, look);
    b.dataset.action = icon;
    b.style.setProperty('--size', `max(40px, calc(var(--u) * ${size}))`);
    if (right != null) {
      b.style.right = `calc(var(--u) * ${right} + var(--right))`;
      b.style.bottom = `calc(var(--u) * ${bottom} + var(--bottom))`;
    }
    if (right == null && !label) b.style.removeProperty('--size');
    if (label) b.append(label);
    root.append(b);
    return b;
  }
  disc('Fire','fire','',[() => input.button(0,true),() => input.button(0,false)],23,8,19,true);
  disc('Zoom','zoom','SCOPE',key(TK.Q),14,27,51);
  disc('Reload','reload','LOAD',key(TK.R),13,9,47);
  disc('Bullet time','time','SLOW',[() => input.button(1,true),() => input.button(1,false)],15,35,33,true);
  disc('Shootdodge','dodge','DODGE',key(TK.LSHIFT),15,35,13);
  disc('Jump','jump','JUMP',key(TK.SPACE),14,13,2);
  disc('Crouch','crouch','DUCK',key(TK.C),13,31,0);
  disc('Use','use','USE',key(TK.E),13,53,22);
  disc('Secondary attack','nade','NADE',key(0x21),13,53,4);
  disc('Painkillers','pill','HEAL',key(TK.TAB),16).classList.add('heal');
  disc('Pause','pause','',key(TK.ESC),12);
  disc('Quick save','save','SAVE',key(0x3f),12);
  const card = document.createElement('div');
  card.className = 'bar';
  const slot = document.createElement('span');
  slot.className = 'slot';
  slot.innerHTML = GUN;
  card.append(make('Previous weapon','prev','',[() => input.wheel(120),null]), slot,
    make('Next weapon','next','',[() => input.wheel(-120),null]));
  root.append(card);

  canvas.addEventListener('pointerdown', e => {
    if (window.MP_TOUCH_DISABLED || (e.pointerType !== 'touch' && !forced)) return;
    try { canvas.setPointerCapture?.(e.pointerId); } catch {}
    const mode = input.mode();
    // Graphic novel: its cursor speed depends on the frame time (0x49b6d0), so a tap cannot aim at its small buttons. Its key
    // does the work: ESC stops the autoplay, then leaves (measured 2026-12-10: two ESC end the opening in 8 s instead of 104 s).
    if (mode === 2) {
      dispatchTouch('down', e.pointerId, e, { state: T_TAP, kind: 'novel', key: TK.ESC });
      return;
    }
    if (mode !== 3) return;   // menus (1) are clicked by web/input.js at the touch point; 0/7 are a boot or a load
    dispatchTouch('down', e.pointerId, e, { state: e.clientX < innerWidth / 2 ? T_STICK : T_LOOK });
  });
  addEventListener('pointermove', e => { if (dispatchTouch('move', e.pointerId, e)) e.preventDefault(); }, { passive: false });
  addEventListener('pointerup', e => dispatchTouch('up', e.pointerId, e));
  // A cancelled touch is the phone's own gesture: it lets go of what it held, and a cancelled tap is no click.
  addEventListener('pointercancel', e => dispatchTouch('cancel', e.pointerId, e));

  // The stage toolbar owns fullscreen. Keep the Safari home screen guide.
  // The screen stays on while the game runs.
  const canFullscreen = typeof document.documentElement.requestFullscreen === 'function';
  const asApp = matchMedia('(display-mode: fullscreen), (display-mode: standalone)');
  const isFull = () => !!document.fullscreenElement || asApp.matches || navigator.standalone === true;
  const SHARE = svg('<path d="M12 3.5v11M7.5 8 12 3.5 16.5 8"/><path d="M8 11.5H5.5v9h13v-9H16"/>');
  const ADD = svg('<rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M12 8.5v7M8.5 12h7"/>');
  const guide = document.createElement('div');
  guide.id = 'fsguide'; guide.hidden = true; guide.setAttribute('role', 'dialog'); guide.setAttribute('aria-modal', 'true');
  guide.innerHTML = `<div class="card"><h2>Play full screen</h2>
    <p class="sub">On iPhone the game fills the screen when you open it from your Home Screen.</p>
    <ol><li>Tap <b>Share</b> ${SHARE} in Safari's bar.<br>No Share button? Tap <b>&middot;&middot;&middot;</b> first.</li>
      <li>Choose <b>Add to Home Screen</b> ${ADD}, then <b>Add</b>.</li>
      <li>Open <b>Max Payne 2</b> from your Home Screen. No bars, landscape.</li></ol>
    <p class="note">The Home Screen game keeps its own saves, separate from Safari's.</p>
    <button type="button">Keep playing here</button></div>`;
  guide.querySelector('button').addEventListener('click', () => { guide.hidden = true; });
  document.body.append(guide);
  // An iPhone in Safari sees the guide once on its own; the button brings it back.
  if (!canFullscreen && !isFull() && !forced && window.MP_DEVICE !== 'desktop') {
    let seen = false;
    try { seen = localStorage.getItem('mp-fsguide') === '1'; localStorage.setItem('mp-fsguide', '1'); } catch {}
    if (!seen) setTimeout(() => { if (!isFull()) guide.hidden = false; }, 1200);
  }
  const wake = () => { if (document.visibilityState === 'visible' && !touch.wakeLock) navigator.wakeLock?.request('screen').then(l => { touch.wakeLock = l; l.addEventListener('release', () => { touch.wakeLock = null; }); }).catch(() => {}); };
  document.addEventListener('visibilitychange', () => {
    wake();
    if (document.visibilityState !== 'visible') dispatchTouch('reset');   // no finger or tap stays pressed across an app switch
  });
  addEventListener('blur', () => dispatchTouch('reset'));                 // iOS Control Center / system alerts blur without visibilitychange
  wake();

  const portrait = matchMedia('(orientation: portrait)');
  let placeTimer = 0;
  const place = () => {
    const isPortrait = innerWidth && innerHeight ? innerHeight > innerWidth : portrait.matches;
    canvas.style.objectPosition = isPortrait ? '50% 0' : '';
  };
  const onOrient = () => {
    place();
    clearTimeout(placeTimer);
    placeTimer = setTimeout(place, 120);
  };
  portrait.addEventListener('change', onOrient);
  addEventListener('orientationchange', onOrient);
  addEventListener('resize', onOrient);
  window.visualViewport?.addEventListener('resize', onOrient);
  place();
  function syncMode() {
    const playing = input.mode() === 3 && !stage.classList.contains('paused');
    stage.classList.toggle('in-mission', playing);
    const hide = !playing || !!window.MP_TOUCH_DISABLED;
    if (hide && !root.hidden) dispatchTouch('reset');
    if (root.hidden !== hide) root.hidden = hide;
  }
  window.MPTouchControls = {
    setEnabled(value) {
      window.MP_TOUCH_DISABLED = !value;
      if (!value) dispatchTouch('reset');
      syncMode();
    },
    isEnabled: () => !window.MP_TOUCH_DISABLED
  };
  syncMode();
  touch.modeTimer = setInterval(syncMode, 100);
}
