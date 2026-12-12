// Animated ribbon wave on a gradient. Canvas 2D, no dependencies.
// startWave(canvas, { a, b, reduced }) -> { setColors(a, b), setReduced(bool) }

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const mix = (c1, c2, t) => c1.map((v, i) => Math.round(v + (c2[i] - v) * t));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// Each ribbon: a band between two closely related sine sums.
const RIBBONS = [
  { amp: 0.060, freq: 1.6, speed: 0.18, phase: 0.0, width: 0.050, alpha: 0.10 },
  { amp: 0.045, freq: 2.3, speed: -0.13, phase: 1.7, width: 0.030, alpha: 0.12 },
  { amp: 0.075, freq: 1.1, speed: 0.09, phase: 3.1, width: 0.070, alpha: 0.07 },
  { amp: 0.035, freq: 3.0, speed: 0.22, phase: 4.4, width: 0.018, alpha: 0.16 },
  { amp: 0.055, freq: 1.9, speed: -0.07, phase: 5.2, width: 0.010, alpha: 0.22 },
];

// How the waves are framed on a w×h screen.
// Phones (under 700px wide) draw the waves as if the screen were ZOOM_WIDTH wide and show
// the middle of it, so they look zoomed in instead of squeezed. Wider screens are untouched.
const ZOOM_WIDTH = 860;
export function waveView(w, h) {
  const W = w < 700 ? Math.max(w, ZOOM_WIDTH) : w;   // virtual drawing width
  return { W, dx: (W - w) / 2, A: Math.min(h, W * 0.9) };
}

export function startWave(canvas, opts) {
  const ctx = canvas.getContext('2d');
  let a = hexToRgb(opts.a), b = hexToRgb(opts.b);
  let reduced = !!opts.reduced;
  let retro = !!opts.retro;
  // Boot intro controls: bg 0 = black background, 1 = theme colour; ribbons = wave opacity.
  let bgMix = opts.bg ?? 1, ribbons = opts.ribbons ?? 1;
  const dim = (c, k) => mix(c, [0, 0, 0], 1 - (1 - k) * bgMix);
  let w = 0, h = 0, dpr = 1, raf = 0, t0 = performance.now();

  function resize() {
    // retro: draw at ~half resolution and let the browser scale it up, like a console on a TV
    dpr = retro ? (canvas.clientWidth < 700 ? 1 : 0.55) : Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduced) draw(0);
  }

  function y(x, r, t, offset) {
    const { W, dx, A } = waveView(w, h);
    const u = (x + dx) / W;
    return h * 0.58 + A * offset +
      A * r.amp * Math.sin(u * Math.PI * r.freq + t * r.speed + r.phase) +
      A * r.amp * 0.45 * Math.sin(u * Math.PI * r.freq * 2.1 - t * r.speed * 1.4 + r.phase * 0.5);
  }

  function draw(t) {
    // background: deep at top and bottom, brighter band through the middle
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, rgb(dim(a, 0.35)));
    g.addColorStop(0.55, rgb(dim(mix(a, b, 0.38), 0)));
    g.addColorStop(1, rgb(dim(a, 0.5)));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // soft light bloom behind the waves
    const rg = ctx.createRadialGradient(w * 0.35, h * 0.55, 0, w * 0.35, h * 0.55, Math.max(w, h) * 0.7);
    rg.addColorStop(0, rgb(b, 0.18 * bgMix));
    rg.addColorStop(1, rgb(b, 0));
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    const step = Math.max(6, w / 160);
    for (const r of RIBBONS) {
      ctx.beginPath();
      for (let x = 0; x <= w + step; x += step) ctx.lineTo(x, y(x, r, t, -r.width / 2));
      for (let x = w + step; x >= 0; x -= step) ctx.lineTo(x, y(x, r, t * 1.05, r.width / 2) );
      ctx.closePath();
      const fg = ctx.createLinearGradient(0, h * 0.4, 0, h * 0.75);
      fg.addColorStop(0, `rgba(255,255,255,${r.alpha * 1.4 * ribbons})`);
      fg.addColorStop(1, `rgba(255,255,255,${r.alpha * 0.3 * ribbons})`);
      ctx.fillStyle = fg;
      ctx.fill();

      ctx.beginPath();
      for (let x = 0; x <= w + step; x += step) ctx.lineTo(x, y(x, r, t, -r.width / 2));
      ctx.strokeStyle = `rgba(255,255,255,${Math.min(0.5, r.alpha * 2.2) * ribbons})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function frame(now) {
    draw((now - t0) / 1000);
    raf = requestAnimationFrame(frame);
  }

  function run() {
    cancelAnimationFrame(raf);
    if (reduced) draw(6); else raf = requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf); else run();
  });
  resize();
  run();

  return {
    setColors(na, nb) { a = hexToRgb(na); b = hexToRgb(nb); if (reduced) draw(6); },
    setReduced(v) { reduced = !!v; run(); },
    setRetro(v) { retro = !!v; resize(); },
    setBoot({ bg = bgMix, ribbons: rb = ribbons } = {}) { bgMix = bg; ribbons = rb; if (reduced) draw(6); },
  };
}
