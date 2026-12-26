// Fetch only the next requested still. Pause when the player is in view.
(() => {
  const reel = document.querySelector('#mp2-about .reel');
  if (!reel || !window.matchMedia || !window.IntersectionObserver) return;
  const stills = [
    ['Back in the hospital','Max in a hospital corridor under the title The Fall of Max Payne'],
    ['Shootdodge on the stairs','Max dives sideways past an enemy near a staircase'],
    ['A clear line of sight','Max aims across a tiled lobby with two elevator doors'],
    ['A shot in the dark','A muzzle flash lights Max and the brick wall beside him'],
    ['Through the double doors','Max faces open doors in a green industrial corridor']
  ];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const [prev, play, next] = reel.querySelectorAll('button');
  let index = 0, visible = false, auto = !motion.matches, timer, sequence = 0;
  function schedule() {
    clearTimeout(timer);
    play.textContent = auto ? 'Pause' : 'Play';
    if (auto && visible && !document.hidden) timer = setTimeout(() => show(1), 6500);
  }
  function show(step) {
    const id = ++sequence;
    const n = (index + step + stills.length) % stills.length;
    const image = new Image();
    image.alt = stills[n][1];
    image.className = 'changed';
    image.onload = () => {
      if (id !== sequence) return;
      index = n;
      reel.querySelector('img').replaceWith(image);
      reel.querySelector('span').textContent = '0'+(n+1)+' / 05';
      reel.querySelector('b').textContent = stills[n][0];
      schedule();
    };
    image.onerror = () => { auto = false; schedule(); };
    image.src = '/gallery/scene-'+n+'.jpg';
  }
  function pause() { sequence++; auto = false; schedule(); }
  prev.onclick = () => { pause(); show(-1); };
  next.onclick = () => { pause(); show(1); };
  play.onclick = () => { if (auto) pause(); else { auto = true; schedule(); } };
  reel.addEventListener('focusin', e => { if (e.target !== play) pause(); });
  if (motion.addEventListener) motion.addEventListener('change', pause);
  else if (motion.addListener) motion.addListener(pause);
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
    schedule();
  }, {threshold:0.25}).observe(reel);
  schedule();
  play.parentElement.hidden = false;
})();
