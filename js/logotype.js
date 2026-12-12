// Original wide, thin, rounded monoline lettering for the boot screen.
// Each glyph is drawn on a 100-unit-tall box with a single stroke weight.
// Unknown characters → null, so the caller falls back to plain text.

const H = 100;
const SW = 9;              // stroke weight
const i = SW / 2;          // inset so strokes stay inside the box
const T = i, B = H - i;    // top and bottom stroke centres
const r = 18;              // corner radius
const GAP = 30;            // space between letters
const SPACE = 70;          // word space

// Each entry: [width, (w) => path data]
const GLYPHS = {
  A: [134, (w) => `M${i} ${B}V${T + r}Q${i} ${T} ${i + r} ${T}H${w - i - r}Q${w - i} ${T} ${w - i} ${T + r}V${B}M${i} 58H${w - i}`],
  B: [134, (w) => `M${i} ${T}V${B}M${i} ${T}H${w - i - r}Q${w - i} ${T} ${w - i} ${T + r}V${50 - r}Q${w - i} 50 ${w - i - r} 50H${i}M${i} 50H${w - i - r}Q${w - i} 50 ${w - i} ${50 + r}V${B - r}Q${w - i} ${B} ${w - i - r} ${B}H${i}`],
  C: [134, (w) => `M${w - i} ${T}H${i + r}Q${i} ${T} ${i} ${T + r}V${B - r}Q${i} ${B} ${i + r} ${B}H${w - i}`],
  D: [134, (w) => `M${i} ${T}V${B}M${i} ${T}H${w - i - r}Q${w - i} ${T} ${w - i} ${T + r}V${B - r}Q${w - i} ${B} ${w - i - r} ${B}H${i}`],
  E: [128, (w) => `M${w - i} ${T}H${i}V${B}H${w - i}M${i} 50H${w - i - 12}`],
  G: [134, (w) => `M${w - i} ${T}H${i + r}Q${i} ${T} ${i} ${T + r}V${B - r}Q${i} ${B} ${i + r} ${B}H${w - i - r}Q${w - i} ${B} ${w - i} ${B - r}V54H${Math.round(w * 0.55)}`],
  H: [134, (w) => `M${i} ${T}V${B}M${w - i} ${T}V${B}M${i} 50H${w - i}`],
  I: [SW, () => `M${i} ${T}V${B}`],
  L: [120, (w) => `M${i} ${T}V${B}H${w - i}`],
  M: [156, (w) => `M${i} ${B}V${T + r}Q${i} ${T} ${i + r} ${T}H${w - i - r}Q${w - i} ${T} ${w - i} ${T + r}V${B}M${w / 2} ${T}V${B}`],
  N: [134, (w) => `M${i} ${B}V${T + r}Q${i} ${T} ${i + r} ${T}H${w - i - r}Q${w - i} ${T} ${w - i} ${T + r}V${B}`],
  O: [134, (w) => `M${i + r} ${T}H${w - i - r}Q${w - i} ${T} ${w - i} ${T + r}V${B - r}Q${w - i} ${B} ${w - i - r} ${B}H${i + r}Q${i} ${B} ${i} ${B - r}V${T + r}Q${i} ${T} ${i + r} ${T}Z`],
  R: [134, (w) => `M${i} ${B}V${T}H${w - i - r}Q${w - i} ${T} ${w - i} ${T + r}V${50 - r}Q${w - i} 50 ${w - i - r} 50H${i}M${w * 0.55} 50L${w - i} ${B}`],
  T: [134, (w) => `M${i} ${T}H${w - i}M${w / 2} ${T}V${B}`],
  U: [134, (w) => `M${i} ${T}V${B - r}Q${i} ${B} ${i + r} ${B}H${w - i - r}Q${w - i} ${B} ${w - i} ${B - r}V${T}`],
};

export function logotypeSVG(text) {
  const chars = [...String(text).toUpperCase()];
  if (!chars.every((ch) => ch === ' ' || GLYPHS[ch])) return null;

  let x = 0;
  const paths = [];
  chars.forEach((ch, n) => {
    if (ch === ' ') { x += SPACE - GAP; return; }
    const [w, d] = GLYPHS[ch];
    paths.push(`<path transform="translate(${x} 0)" d="${d(w)}"/>`);
    x += w + (n < chars.length - 1 ? GAP : 0);
  });

  return `<svg viewBox="0 0 ${x} ${H}" role="img" aria-label="${String(text).replace(/"/g, '&quot;')}" ` +
    `fill="none" stroke="currentColor" stroke-width="${SW}" stroke-linecap="butt" stroke-linejoin="round">` +
    paths.join('') + '</svg>';
}
