// Characters: flat muted color, one quiet shadow, one thin line. 100 units are one meter.
export const TAU = Math.PI * 2, P = (d) => new Path2D(d);
export const oval = (x, y, a, b, r = 0) => { const p = new Path2D(); p.ellipse(x, y, a, b, r, 0, TAU); return p; };
export function flat(g, path, fill, { ink = '#1d191f', w = 1.15, shade, cut } = {}) { g.fillStyle = fill; g.fill(path); if (shade) { g.save(); g.clip(path); g.fillStyle = shade; g.fill(cut); g.restore(); } if (w) { g.strokeStyle = ink; g.lineWidth = w; g.stroke(path); } }
export function limb(g, path, color, w, ink = '#1d191f', line = 1.15) { g.strokeStyle = ink; g.lineWidth = w + line * 2; g.stroke(path); g.strokeStyle = color; g.lineWidth = w; g.stroke(path); }
export function strokes(g, path, ink = '#1d191f', w = 0.9) { g.strokeStyle = ink; g.lineWidth = w; g.stroke(path); }
