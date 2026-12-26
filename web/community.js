(() => {
  const desktop = matchMedia('(hover:hover) and (pointer:fine)');
  const editable = e => e.target.isContentEditable || /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
  document.addEventListener('contextmenu', e => { if (!editable(e)) e.preventDefault(); });
  document.addEventListener('copy', e => { if (desktop.matches && !editable(e)) e.preventDefault(); });
  const panel = document.getElementById('embed');
  if (panel) {
    for (const link of document.querySelectorAll('.embed-link')) link.href = '#embed';
    const status = panel.querySelector('.copy-result');
    if (panel.classList.contains('embed-strip') && !window.CSS?.supports('field-sizing', 'content')) {
      const code = panel.querySelector('textarea');
      const fit = () => {
        code.style.height = 'auto';
        code.rows = 1;
        code.style.height = code.scrollHeight + 2 + 'px';
      };
      fit();
      window.addEventListener('resize', fit, {passive: true});
    }
    for (const button of panel.querySelectorAll('[data-copy]')) {
      const target = document.getElementById(button.dataset.copy);
      button.addEventListener('click', async () => {
        let copied = false;
        try {
          await navigator.clipboard.writeText(target.value);
          copied = true;
        } catch {
          target.focus();
          target.select();
          target.setSelectionRange(0, target.value.length);
          try { copied = document.execCommand('copy'); } catch {}
        }
        status.textContent = copied ? (target.id === 'embed-url' ? 'Player URL copied.' : 'Iframe code copied.') : 'Text selected. Use your device’s Copy command.';
      });
    }
  }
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
    const profiles = links.cloneNode(true);
    profiles.querySelector('.embed-link')?.remove();
    box.append(profiles);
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
