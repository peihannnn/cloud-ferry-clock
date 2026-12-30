import { program, FULL } from './gl.js';
import { rng } from './noise.js';
// Cumulus clouds, built the way they grow: big billows, with smaller ones budding from their upper edges.
const MAX = 72;
const FRAG = `varying vec2 v; uniform vec4 box, look; uniform vec4 b[${MAX}]; uniform float feather, raw;
void main(){
  vec2 p = mix(box.xy, box.zw, v); float S = look.x; vec2 k = p/S + look.w; vec2 q = p + S*((vec2(fb(k*2.2), fb(k*2.2+7.))-.5)*.20 + (vec2(fb(k*8.), fb(k*8.+3.))-.5)*.085 + (vec2(ns(k*34.), ns(k*34.+5.))-.5)*.022);
  float z1 = -9., z2 = -9., cover = -9.; vec3 n = vec3(0.,0.,1.);
  for(int i=0;i<${MAX};i++){ vec4 s = b[i]; if(s.z <= 0.) continue; vec2 d = q - s.xy; float r2 = s.z*s.z - dot(d,d); cover = max(cover, s.z - length(d)); if(r2 > 0.){ float z = sqrt(r2) + s.w; if(z > z1){ z2 = z1; z1 = z; n = vec3(d, sqrt(r2))/s.z; } else z2 = max(z2, z); } }
  float a = smoothstep(0., feather*S*(.5 + 2.2*ns(k*5.)), cover); if(a <= 0.) discard;
  float up = (p.y - look.y)/S, brush = fb(k*vec2(5.,7.)+2.)-.5, fine = fb(k*vec2(15.,20.))-.5;
  float soft = smoothstep(.0,.34, z1 - z2 >= 0. ? (z1 - z2)/S*3. : 1.), low = smoothstep(.62,.05,up); n = normalize(mix(n, vec3(-.15,.35,.9), low*.62 + (1.-soft)*.35)); float l = dot(n, normalize(vec3(-.50,.74,.42)))*.62 + up*.42 + (p.x < look.z ? .05 : -.05*min(1.,(p.x-look.z)/S*2.)) + brush*.55 + fine*.20 - .05; 
  vec3 c = rgb(126.,180.,222.); c = mix(c, rgb(158.,204.,232.), smoothstep(.02,.16,l)); c = mix(c, rgb(190.,223.,237.), smoothstep(.20,.33,l)); c = mix(c, rgb(222.,239.,241.), smoothstep(.36,.47,l)); c = mix(c, rgb(241.,248.,246.), smoothstep(.54,.68,l));
  c = mix(c, rgb(146.,204.,230.), feather > .02 ? smoothstep(.34,.0,up + brush*.25)*.55 : 0.); a *= feather > .02 ? smoothstep(-.02,.16, up + brush*.22) : 1.; float tone = (c.r*255.-126.)/115.; gl_FragColor = raw > .5 ? vec4(tone, 1., 0., a) : vec4(c, a);
}`;
export function billows(seed, x, base, w, h, small = 1) {
  const r = rng(seed), out = [], add = (X, Y, R) => out.length < MAX && out.push([X, Y, R, -(Y - base) * 0.5 + (r() - 0.5) * R * 0.3]);
  const peak = 0.3 + r() * 0.4, tops = []; for (let i = 0; i < 7; i++) { const f = (i + 0.5) / 7, tall = h * (0.24 + 0.76 * Math.exp(-(((f - peak) / 0.24) ** 2))) * (0.86 + r() * 0.2); let y = 0; const R0 = w * (0.10 + r() * 0.035); while (y < tall - R0 * 0.6) { const R = R0 * (1 - (y / h) * 0.32) * (0.86 + r() * 0.28); add(x + (f - 0.5) * w + (r() - 0.5) * R * 0.5, base + y, R); y += R * 0.95; } const last = out[out.length - 1]; last && tops.push(last); }
  for (const [X, Y, R] of tops) for (let i = 0; i < 4 * small; i++) { const a = 0.25 + (i / (4 * small - 1 || 1)) * 2.6 + (r() - 0.5) * 0.4, q = R * (0.32 + r() * 0.26); add(X + Math.cos(a) * R * 0.86, Y + Math.sin(a) * R * 0.86, q); } return out;
}
export function heapPainter(gl, quad) {
  const P = program(gl, FULL, FRAG);
  return (heap, { box, size, base, mid, seed = 0, feather = 0.03, raw = 0 }) => { const d = new Float32Array(MAX * 4); heap.forEach((s, i) => d.set(s, i * 4)); gl.useProgram(P.p); gl.uniform4fv(P.u('b[0]'), d); gl.uniform4f(P.u('box'), ...box); gl.uniform4f(P.u('look'), size, base, mid, seed); gl.uniform1f(P.u('feather'), feather); gl.uniform1f(P.u('raw'), raw); quad(P); };
}
