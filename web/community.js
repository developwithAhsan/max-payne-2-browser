(() => {
  const desktop = matchMedia('(hover:hover) and (pointer:fine)');
  const editable = e => e.target.isContentEditable || /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
  document.addEventListener('contextmenu', e => { if (!editable(e)) e.preventDefault(); });
  document.addEventListener('copy', e => { if (desktop.matches && !editable(e)) e.preventDefault(); });
  const links = document.querySelector('#mp2-site-footer .social');
  if (!links) return;
  const key = 'mp2-follow-date';
  const today = () => new Date().toDateString();
  function seen() {
    try { return localStorage.getItem(key) === today(); } catch { return false; }
  }
  if (seen()) return;
  let remaining = 60000, started, timer;
  function schedule() {
    clearTimeout(timer);
    if (started != null) remaining -= performance.now() - started;
    started = null;
    if (!document.hidden) {
      started = performance.now();
      timer = setTimeout(show, Math.max(0, remaining));
    }
  }
  function show() {
    if (document.hidden) return;
    if (document.fullscreenElement || document.pointerLockElement || document.querySelector('#game-stage.in-mission')) {
      timer = setTimeout(show, 3000);
      return;
    }
    document.removeEventListener('visibilitychange', schedule);
    if (seen()) return;
    try { localStorage.setItem(key, today()); } catch {}
    const box = document.createElement('aside');
    box.id = 'follow-ahsan';
    box.setAttribute('aria-label', 'Follow Ahsan');
    box.innerHTML = '<strong>Follow Ahsan</strong><button type="button" aria-label="Dismiss">×</button>';
    box.append(links.cloneNode(true));
    document.body.append(box);
    let hide;
    const wait = () => clearTimeout(hide);
    const countdown = () => {
      wait();
      hide = setTimeout(() => {
        if (box.matches(':focus-within')) return;
        box.classList.add('leaving');
        setTimeout(() => box.remove(), 240);
      }, 2000);
    };
    box.querySelector('button').onclick = () => box.remove();
    box.onpointerenter = box.onfocusin = wait;
    box.onpointerleave = countdown;
    box.addEventListener('focusout', countdown);
    countdown();
  }
  document.addEventListener('visibilitychange', schedule);
  schedule();
})();
