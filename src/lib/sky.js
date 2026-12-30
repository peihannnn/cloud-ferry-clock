import { program, FULL } from './gl.js';
import { billows, heapPainter } from './heap.js';
import { rng } from './noise.js';
// The clouds are painted once into one long picture: red is how lit they are, green where they are, blue the high streaks. Color comes from the hour. Height 0 is the horizon, 1 is the top.
const FRAG = `varying vec2 v; uniform float wide;
void main(){ vec2 p = vec2(v.x*wide, v.y);   vec2 w = vec2(p.x + p.y*1.3, p.y - p.x*.16 + (fb(p*.8)-.5)*.26); float s = fb(w*vec2(1.3,4.6)) + (ns(w*vec2(4.,46.))-.5)*.17 + (ns(w*vec2(8.,110.))-.5)*.08; gl_FragColor = vec4(0., 0., smoothstep(.58,.80,s) * smoothstep(.3,.6,p.y), 1.); }`;
export function paintSky(gl, quad) {
  const big = gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 8192, w = big ? 8192 : 4096, h = w / 8, wide = 8, P = program(gl, FULL, FRAG), tex = gl.createTexture(), fb = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.viewport(0, 0, w, h); gl.useProgram(P.p); gl.uniform1f(P.u('wide'), wide); quad(P);
  gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE); const paint = heapPainter(gl, quad), r = rng(31);
  const put = (seed, x, base, W, H, feather = 0.03) => { const b = [x - W * 0.8, Math.max(0, base - H * 0.3), x + W * 0.8, base + H * 1.35], px = (n) => Math.round((n * h)); gl.viewport(px(b[0]), px(b[1]), px(b[2]) - px(b[0]), px(b[3]) - px(b[1])); paint(billows(seed, x, base, W, H), { box: b, size: H, base, mid: x, seed: seed * 1.7, feather, raw: 1 }); };
  for (let i = 0; i < 15; i++) put(60 + i, i * 0.57 + r() * 0.3, -0.02, 0.55 + r() * 0.4, 0.13 + r() * 0.12);
  [[1.1, 1.25, 0.62], [2.55, 0.95, 0.4], [3.55, 1.3, 0.7], [5.0, 1.0, 0.42], [6.1, 1.35, 0.72], [7.5, 1.1, 0.5]].forEach(([x, W, H], i) => put(11 + i * 5, x, -0.03, W, H));
  for (let i = 0; i < 9; i++) put(90 + i, i * 0.95 + r() * 0.6, -0.03, 0.6 + r() * 0.35, 0.12 + r() * 0.1);
  gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return tex;
}
