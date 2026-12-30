import { program } from './gl.js';
import { rng } from './noise.js';
// Real round logs, so perspective and turning are right, but the bark is painted: broken patches of color, no outlines.
const VERT = `attribute vec3 pos, nor; attribute vec4 info; varying vec3 P, N, W; varying vec4 I; uniform mat3 turn; uniform vec3 at; uniform vec2 half_; uniform float hz, h, shift, flip;
void main(){ P = pos; N = turn*nor; W = turn*pos + at; I = info; float z = W.z; gl_Position = vec4((W.x - shift*z)/half_.x, (hz*z - (h - W.y*flip)/half_.y), z*1.002 - .2, z); }`;
const FRAG = `varying vec3 P, N, W; varying vec4 I; uniform float t; uniform vec4 feet, feet2, lamp; uniform vec2 camp, tree; uniform vec3 mul;
vec3 tone(float k){ if(k<.5) return rgb(176.,132.,92.); if(k<1.5) return rgb(160.,126.,84.); if(k<2.5) return rgb(188.,146.,108.); if(k<3.5) return rgb(166.,116.,82.); if(k<4.5) return rgb(192.,164.,104.); if(k<5.5) return rgb(178.,130.,98.); if(k<6.5) return rgb(154.,118.,90.); return rgb(182.,150.,104.); }
void main(){
  vec3 n = normalize(N); float id = I.x, kind = I.w; vec2 q = vec2(I.y, I.z);
  float lap = W.y - .02 - (fb(vec2(P.x*4., P.z*4.) + t*.35)-.5)*.16; if(W.y < -.03) discard;
  vec3 L = normalize(vec3(-.45,.85,-.35)); vec3 c;
  if(kind < .5){
    vec2 s = q*vec2(2.1,.62) + id*13.7; vec2 w = s + (vec2(fb(s*1.6),fb(s*1.6+4.))-.5)*.4; float big = fb(w*vec2(1.1,1.7)), mid = fb(w*vec2(3.6,5.2)+2.), fine = fb(w*vec2(9.,13.)+5.), crack = fb(w*vec2(1.6,9.)+9.);
    vec3 base = tone(mod(id,8.)), warm = mix(base, rgb(226.,192.,146.), .42), cool = mix(base, rgb(140.,134.,96.), .4), deep = base*vec3(.70,.62,.66);
    c = mix(base, warm, smoothstep(.49,.57,big)*.8); c = mix(c, cool, smoothstep(.46,.40,big)*.75); c = mix(c, deep, smoothstep(.55,.66,mid)*.20); c = mix(c, warm*1.08, smoothstep(.45,.34,mid)*.30); c *= .97 + .06*smoothstep(.42,.6,fine); c = mix(c, deep, smoothstep(.62,.70,crack)*.45);
    vec2 kn = (q - vec2(-1.1+mod(id*1.7,2.6), 1.45))*vec2(1.,.34); float kd = length(kn) + (mid-.5)*.05; if(mod(id,3.)>1.5){ c = mix(c, deep*.75, smoothstep(.13,.10,kd)); c = mix(c, warm, smoothstep(.022,.0,abs(kd-.15))*.5); }
    float d = dot(n,L) + (mid-.5)*.30 + (fine-.5)*.10; vec3 shade = c*vec3(.56,.52,.66); vec3 lit = mix(shade, c, smoothstep(.10,.38,d)); lit = mix(lit, c*1.12 + rgb(20.,16.,6.), smoothstep(.70,.86,d)); c = lit; float gap = smoothstep(-.12,.62,n.y); c *= mix(vec3(.42,.36,.44), vec3(1.), gap);
  } else if(kind < 1.5){ float r = length(q); vec3 wood = rgb(208.,184.,138.); float ring_ = fb(vec2(r*22. + fb(q*7.)*3., id)); c = mix(wood, wood*vec3(.80,.72,.62), smoothstep(.5,.6,ring_)*.7); c = mix(c, tone(mod(id,8.))*.62, smoothstep(.80,.93,r + (fb(q*4.+id)-.5)*.25)); c *= mix(vec3(.62,.58,.68), vec3(1.05), smoothstep(-.3,.6,dot(n,L))); }
  else { float tw = sin(q.x*26. + q.y*2.); vec3 rope = rgb(178.,150.,112.); c = mix(rope*.52, rope*1.22, smoothstep(-.25,.75,dot(n,L)+(ns(q*9.)-.5)*.4)); c *= .92 + .1*tw; }
  // Shadows that fall from the travelers onto the wood, with a brushed edge
  vec2 g = P.xz; float e = (fb(g*7.)-.5)*.16; float sh = max(smoothstep(.06,-.02,length((g-feet.xy)*vec2(1.,1.5)) - feet.z + e), smoothstep(.06,-.02,length((g-feet2.xy)*vec2(1.,1.5)) - feet2.z + e)); sh = max(sh, smoothstep(.06,-.02,length(g-tree) - .16 + e)); vec2 cb = abs(g - camp + vec2(.05,.02)) - vec2(.65,.35); sh = max(sh, .75*smoothstep(.10,-.06, max(cb.x,cb.y) + e)); c = mix(c, c*vec3(.50,.46,.60), sh*step(.1,n.y)*.85);
  c = mix(c, c*vec3(.62,.72,.76), smoothstep(.12,.02,lap)*.35); c = mix(c, mix(rgb(172.,215.,221.), rgb(230.,241.,241.), smoothstep(.0,-.03,lap)), smoothstep(.012,-.004,lap)); vec3 toL = lamp.xyz - P; float ll = lamp.w*max(0., dot(normalize(toL), vec3(0.,1.,0.))*.6+.4)*(.70/(1.+dot(toL,toL)*1.3) + .42/(1.+dot(toL,toL)*.28)); c = c*mul*mix(1.,.85,lamp.w) + c*vec3(1.5,.86,.38)*ll*1.5; gl_FragColor = vec4(c, 1.);
}`;
function build() {
  const V = [], r = rng(12);
  const tube = (cx, cy, cz, len, rad, axis, id, wobble) => {
    const NX = 26, NA = 22, prof = Array.from({ length: NX + 1 }, (_, i) => 1 + Math.sin(i * 0.9 + id) * 0.035 * wobble + (r() - 0.5) * 0.045 * wobble), bend = (r() - 0.5) * 0.09 * wobble, skewA = (r() - 0.5) * 0.24, skewB = (r() - 0.5) * 0.24;
    const at = (i, j) => { const u = i / NX - 0.5, a = (j / NA) * Math.PI * 2, R = rad * prof[i], end = i === 0 ? skewA : i === NX ? skewB : 0, l = u * len + end * Math.sin(a) * rad * 2, s = Math.cos(a) * R + bend * Math.cos(u * 3), y = Math.sin(a) * R; return axis ? { p: [cx + s, cy + y, cz + l], n: [Math.cos(a), Math.sin(a), 0], q: [u * len, a] } : { p: [cx + l, cy + y, cz + s], n: [0, Math.sin(a), Math.cos(a)], q: [u * len, a] }; };
    const put = (o, k = 0, n = o.n, q = o.q) => V.push(...o.p, ...n, id, ...q, k);
    for (let i = 0; i < NX; i++) for (let j = 0; j < NA; j++) { const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1); [a, b, c, a, c, d].forEach((o) => put(o)); }
    for (const e of [0, NX]) { const s = e ? 1 : -1, n = axis ? [0, 0.12, s] : [s, 0.12, 0], m = at(e, 0), o = at(e, NA / 2), mid = { p: m.p.map((v, k) => (v + o.p[k]) / 2) }; for (let j = 0; j < NA; j++) { const a = at(e, j), b = at(e, j + 1), f = (k) => [Math.cos((k / NA) * 6.2832), Math.sin((k / NA) * 6.2832)]; put(mid, 1, n, [0, 0]); put(a, 1, n, f(j)); put(b, 1, n, f(j + 1)); } }
  };
  const ringAt = (cx, cy, cz, R, tubeR, tilt, axis, squash = 1) => { const A = 20, B = 7, at = (i, j) => { const a = (i / A) * 6.2832, b = (j / B) * 6.2832, k = R + Math.cos(b) * tubeR, x = Math.cos(a) * k, y = Math.sin(a) * k * squash, z = Math.sin(b) * tubeR + x * tilt, n = [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]; return axis ? { p: [cx + x, cy + y, cz + z], n, q: [a, b] } : { p: [cx + z, cy + y, cz + x], n: [n[2], n[1], n[0]], q: [a, b] }; }; for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1); [a, b, c, a, c, d].forEach((o) => V.push(...o.p, ...o.n, 0, ...o.q, 2)); } };
  const N = 8, zs = []; let z = -1.42; for (let i = 0; i < N; i++) { const R = 0.165 + r() * 0.05; z += R; zs.push([z, R]); tube((r() - 0.5) * 0.34, 0.11 + (r() - 0.5) * 0.03, z, 4.5 + r() * 0.65, R, 0, [0, 1, 2, 3, 4, 5, 6, 2][i] + (i > 6 ? 8 : 0), 1); z += R + 0.004; }
  for (const [x, id] of [[-1.62, 7], [1.5, 12]]) { tube(x, 0.37, -0.02, 3.35, 0.115, 1, id, 0.8); zs.forEach(([zz, R], i) => { if (i % 2 === 0 || i === 7) { const j = (r() - 0.5) * 0.05; ringAt(x, 0.35, zz + R + j, 0.14, 0.021, (r() - 0.5) * 0.25, 1, 1.25); ringAt(x, 0.35, zz + R + 0.045 + j, 0.14, 0.02, (r() - 0.5) * 0.25, 1, 1.25); } }); }
  return new Float32Array(V);
}
export function makeRaft(gl) {
  const P = program(gl, VERT, FRAG), data = build(), buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  return { P, draw() { gl.bindBuffer(gl.ARRAY_BUFFER, buf); [['pos', 3, 0], ['nor', 3, 12], ['info', 4, 24]].forEach(([n, k, o]) => { const l = gl.getAttribLocation(P.p, n); if (l < 0) return; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 40, o); }); gl.drawArrays(gl.TRIANGLES, 0, data.length / 10); } };
}
