// Console-style boot intro. Black screen → name card → light sweep as the
// waves and menu fade in. Skippable with any key, click or tap.
// Whether it plays is decided by the inline script in index.html (html.intro).

const root = document.documentElement;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function playIntro(owner) {
  if (!root.classList.contains('intro')) return Promise.resolve();

  const boot = document.getElementById('boot');
  document.getElementById('boot-name').textContent = owner.name;
  document.getElementById('boot-sub').textContent = owner.role.split('·')[0].trim();
  if (matchMedia('(hover: none)').matches) document.getElementById('boot-skip').textContent = 'Tap to skip';

  let skipped = false;
  let finish;
  const done = new Promise((r) => { finish = r; });

  function cleanup() {
    removeEventListener('keydown', onSkip, true);
    removeEventListener('pointerdown', onSkip, true);
    root.classList.remove('intro', 'intro-reveal');
    boot.remove();
    document.querySelector('.boot-sweep')?.remove();
    try { sessionStorage.setItem('xmb.introSeen', '1'); } catch {}
    finish();
  }

  // Any input skips. Capture phase + stop, so the key doesn't also move the menu.
  function onSkip(e) {
    e.stopImmediatePropagation();
    if (e.type === 'keydown') e.preventDefault();
    if (skipped) return;
    skipped = true;
    root.classList.add('intro-reveal', 'intro-skip');
    setTimeout(() => { root.classList.remove('intro-skip'); cleanup(); }, 260);
  }
  addEventListener('keydown', onSkip, true);
  addEventListener('pointerdown', onSkip, true);

  (async () => {
    await wait(350);   if (skipped) return;
    boot.classList.add('card-on');          // name fades in
    await wait(1700);  if (skipped) return;
    boot.classList.add('card-off');         // and out
    await wait(650);   if (skipped) return;
    root.classList.add('intro-reveal');     // waves + sweep + menu
    await wait(1500);  if (skipped) return;
    cleanup();
  })();

  return done;
}
