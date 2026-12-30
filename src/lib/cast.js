import { FULL, program } from './gl.js';
import { LIB, LIT } from './sights.js';
import heron from './crews/heron.js';
import ram from './crews/ram.js';
export const CREWS = { heron, ram };
// The travelers and their things. Each crew has a file of its own in crews/; what stands on the raft with them is here. Each is sculpted and painted like the islands are, once, from the same slanted view the sea has (the eye is 6 m up and 14 m away),
// then lit live by the hour. Meters, standing on y = 0, the viewer toward -z.
const HELP = `
uniform float who, shut; uniform vec4 frame;
vec3 face(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(p.x*c - p.z*s, p.y, p.x*s + p.z*c); }
float sm(float a, float b, float k){ float h = clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h) - k*h*(1.-h); }
void eyes(inout vec2 o, vec3 h, vec3 c, vec3 r){ vec3 l = vec3(h.x,h.y,abs(h.z)); if(shut > .5) U(o, ell(l-c+vec3(-.004,.012,0.), vec3(r.x*.8,r.y*.20,r.z*1.05)), 4.); else { U(o, ell(l-c, r), 4.); U(o, ell(h-vec3(c.x+r.x*.75, c.y+r.y*.42, -c.z+r.z*.10), r*vec3(.42,.30,.32)), 5.); U(o, ell(h-vec3(c.x+r.x*.75, c.y+r.y*.42, c.z+r.z*.45), r*vec3(.42,.30,.32)), 5.); } }
void orange_(inout vec2 o, vec3 p, float r){ U(o, ell(p, vec3(r,r*.88,r)), 3.); U(o, ell(p-vec3(r*.3,r*.95,0.), vec3(r*.55,r*.12,r*.28)), 7.); }
`;
const THINGS = `
float awning(vec3 p){ float u = (p.z+.40)/.80; return .98 + u*.30 - .055*(1.-pow(abs(p.x)/.74,2.))*4.*u*(1.-u)*1.4 - .030*(1.-pow(abs(p.x)/.74,2.)); }
void camp(inout vec2 o, vec3 p){
  vec3 g = vec3(abs(p.x)-.72, p.y, p.z); U(o, cap(g, vec3(0.,0.,-.40), vec3(0.,1.06,-.40), .024,.022), 12.); U(o, cap(g, vec3(0.,0.,.40), vec3(0.,1.34,.40), .024,.022), 12.); U(o, max(length(vec2(p.y-1.0,p.z+.41))-.020, abs(p.x)-.82), 12.); U(o, max(length(vec2(p.y-1.28,p.z-.41))-.020, abs(p.x)-.82), 12.);
  float y = awning(p); U(o, max(abs(p.y-y)-.012, max(abs(p.x)-.76,abs(p.z)-.43))*.8, 13.2); float sc = .115 + .035*abs(sin(p.x*3.1416/.19)); U(o, max(abs(p.z+.435+.012*sin(p.x*13.))-.010, max(abs(p.x)-.76, abs(p.y-(awning(vec3(p.x,0.,-.43))-sc*.5+.01))-sc*.5))*.7, 13.6);
  // trunk with a folded quilt, a jar, a basket of oranges, a kettle
  U(o, box(p-vec3(-.38,.13,.10), vec3(.23,.12,.15))-.012, 12.6); U(o, box(p-vec3(-.38,.27,.10), vec3(.19,.030,.13))-.022, 15.); U(o, box(p-vec3(-.37,.345,.10), vec3(.17,.022,.12))-.020, 2.4);
  float j = ell(p-vec3(.03,.16,.08), vec3(.135,.165,.135)); j = sm(j, cyl(p-vec3(.03,.33,.08), .070,.025), .04); U(o, j, 16.); U(o, ell(p-vec3(.03,.37,.08), vec3(.085,.035,.085)), 8.6);
  vec3 b = p-vec3(.42,.09,-.12); U(o, max(abs(length(b.xz)-.185-b.y*.35)-.014 - .006*sin(atan(b.z,b.x)*22.)*sin(b.y*90.), abs(b.y)-.09)*.7, 8.8); U(o, cyl(b-vec3(0.,.02,0.), .18,.03), 8.); for(int i=0;i<6;i++){ float k = float(i); orange_(o, b-vec3(cos(k*1.257)*.105*step(k,4.5), .105+.075*step(4.5,k), sin(k*1.257)*.105*step(k,4.5)), .070); } }
// the lantern, alone on its own bent bamboo pole
void lamppost(inout vec2 o, vec3 p){ U(o, cap(p, vec3(.0,.0,0.), vec3(.03,1.12,0.), .026,.021), 12.); U(o, cap(p, vec3(.03,1.12,0.), vec3(-.03,1.33,0.), .021,.018), 12.); U(o, cap(p, vec3(-.03,1.33,0.), vec3(-.17,1.405,0.), .018,.015), 12.); U(o, cap(p, vec3(-.17,1.405,0.), vec3(-.30,1.36,0.), .015,.011), 12.);
  vec3 l = p-vec3(-.28,1.03,0.); U(o, cap(l, vec3(0.,.16,0.), vec3(0.,.34,0.), .007,.007), 4.); U(o, ell(l, vec3(.125,.155,.125)) - .004*sin(l.y*95.), 14.); U(o, cyl(l-vec3(0.,.155,0.), .064,.020)-.004, 4.6); U(o, cyl(l-vec3(0.,-.155,0.), .060,.016)-.004, 4.6); U(o, cap(l, vec3(0.,-.16,0.), vec3(0.,-.30,0.), .008,.018), 2.); }
// a small flowering tree in a blue pot
void potted(inout vec2 o, vec3 t){ U(o, (max(length(t.xz)-.13-(t.y-.11)*.35, abs(t.y-.11)-.11))*.8-.008, 17.); U(o, cap(t, vec3(0.,.2,0.), vec3(.05,.42,0.), .024,.018), 9.); U(o, cap(t, vec3(.05,.42,0.), vec3(-.07,.62,0.), .018,.012), 9.); U(o, cap(t, vec3(.05,.42,0.), vec3(.16,.55,0.), .014,.010), 9.);
  float c = length(t-vec3(-.08,.70,0.))-.125; c = sm(c, length(t-vec3(.05,.76,.02))-.120, .03); c = sm(c, length(t-vec3(.17,.64,-.02))-.105, .03); c = sm(c, length(t-vec3(-.17,.60,-.02))-.080, .03); c = sm(c, length(t-vec3(.03,.62,-.08))-.085, .03); c -= (n3(t*22.)-.5)*.05; U(o, c*.7, 18.); }
vec2 map(vec3 p){ vec2 o = vec2(1e3,0.); if(who < 4.5) camp(o,p); else if(who < 6.5) potted(o,p); else lamppost(o,p); return o; }
#define MINE(m) false
#define SOFT(m) false
vec3 own(float m, vec3 p, vec3 n, float a, float b, float c){ return vec3(0.); }
`;
const PAINT = `
vec3 color(float m, vec3 p, vec3 n){ float a = f3(p*7.), b = f3(p*19.+4.), c = n3(p*vec3(70.,26.,70.)); vec3 k;
  if(MINE(m)) return own(m,p,n,a,b,c);
  if(m < 2.9) k = mix(rgb(196.,146.,92.), rgb(214.,168.,112.), smoothstep(.35,.65,a));
  else if(m < 3.5) k = mix(rgb(222.,132.,52.), rgb(238.,162.,74.), smoothstep(.3,.7,a)); else if(m < 4.3) k = rgb(34.,26.,32.); else if(m < 4.9) k = rgb(92.,62.,50.); else if(m < 5.5) k = vec3(1.25);
  else if(m < 7.5) k = rgb(96.,138.,72.);
  else if(m < 9.){ float s = m > 8.7 ? n3(vec3(atan(p.z+.02,p.x-.085)*13.,p.y*30.,2.)) : n3(vec3(atan(p.z,p.x)*17.,p.y*3.,m)); k = mix(rgb(158.,128.,82.), rgb(206.,178.,122.), smoothstep(.22,.74,s)); if(m < 8.2) k *= rgb(226.,214.,204.); if(m > 8.5) k = mix(k, rgb(250.,226.,164.), .35); }
  else if(m < 9.5) k = mix(rgb(104.,82.,66.), rgb(142.,112.,82.), a);
  else if(m < 12.5){ k = mix(rgb(178.,146.,84.), rgb(218.,192.,122.), a); k *= 1.-.3*smoothstep(.05,.0,abs(fract(p.y*3.7+.2)-.5))*step(p.y,1.4); } else if(m < 12.9){ k = mix(rgb(142.,92.,60.), rgb(182.,126.,82.), n3(p*vec3(6.,40.,6.))); k = mix(k, rgb(96.,62.,46.), step(.43,abs(fract(p.x*4.3)-.5))); }
  else if(m < 14.){ float st = fract(p.x/.253+.5); vec3 cream = mix(rgb(240.,228.,204.), rgb(228.,212.,184.), a), blue = mix(rgb(82.,122.,146.), rgb(104.,144.,164.), a); k = mix(cream, blue, smoothstep(.47,.49,abs(st-.5)*2.)); if(m > 13.4) k *= .95; }
  else if(m < 14.5){ k = mix(rgb(204.,92.,62.), rgb(224.,126.,82.), smoothstep(-.12,.12,p.y-1.03)); k *= .9+.1*sin(atan(p.z,p.x+.28)*10.); } else if(m < 15.5) k = mix(rgb(82.,134.,142.), rgb(118.,170.,170.), m > 15.1 ? a : step(.5,fract(p.x*14.)));
  else if(m < 16.5){ k = mix(rgb(120.,88.,72.), rgb(164.,122.,94.), a); k = mix(k, rgb(74.,58.,62.), smoothstep(.22,.26,p.y+(a-.5)*.09)); } else if(m < 17.5){ k = mix(rgb(70.,112.,158.), rgb(110.,156.,192.), a); k = mix(k, rgb(236.,240.,232.), smoothstep(.018,.010,abs(p.y-.15))); }
  else { float l = dot(n,vec3(-.5,.78,-.38))*.9 + (n3(p*42.)-.5)*.8; k = mix(rgb(196.,104.,138.), rgb(240.,158.,178.), smoothstep(-.1,.2,l)); k = mix(k, rgb(255.,206.,210.), smoothstep(.45,.6,l)); k = mix(k, rgb(255.,242.,236.), smoothstep(.85,1.,l)); if(n3(p*30.+7.) > .76) k = rgb(120.,164.,88.); }
  return k; }
void main(){ vec3 ro = vec3(mix(frame.xy, frame.zw, v), 0.), rd = normalize(vec3(0.,-.40,1.)); ro -= rd*2.2; float t = .4, thin = 9.; vec2 h; bool hit = false; for(int i=0;i<110;i++){ h = map(ro+rd*t); if(SOFT(h.y) && h.x > .0012) thin = min(thin, h.x); if(h.x < .0012){ hit = true; break; } t += h.x*.8; if(t > 4.2) break; }
  if(!hit){ float s = smoothstep(.007,.0,thin)*.6; gl_FragColor = mode < .5 ? vec4(vec3(.95,.96,.97)*s,s) : vec4(vec3(.42,.72,0.)*s,s); return; } vec3 p = ro+rd*t; vec2 e = vec2(SOFT(h.y) ? .02 : .0022,0.); vec3 n = normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x, map(p+e.yxy).x-map(p-e.yxy).x, map(p+e.yyx).x-map(p-e.yyx).x) + 1e-7);
  if(mode > .5){ if(h.y < 4. || h.y > 5.5) n = normalize(n + (vec3(f3(p*13.),f3(p*13.+5.),f3(p*13.+9.))-.5)*.42); gl_FragColor = vec4(n.xy*.5+.5, h.y > 13.9 && h.y < 14.5 ? 1. : 0., 1.); return; }
  float ao = 0.; for(int i=1;i<=4;i++){ float d = float(i)*.035; ao += max(0., d - map(p+n*d).x)/d*.24; } float sh = 1., u = .03; vec3 L = normalize(vec3(-.5,.78,-.38)); for(int i=0;i<18;i++){ float d = map(p+n*.012+L*u).x; sh = min(sh, 7.*d/u); u += clamp(d,.015,.10); if(sh < .02) break; }
  float k = clamp(1.-ao,0.,1.)*(.50+.50*smoothstep(0.,1.,sh)); if(SOFT(h.y)) k = mix(1.,k,.35); gl_FragColor = vec4(color(h.y,p,n)*mix(vec3(.46,.42,.60), vec3(1.), k), 1.); }`;
const SHOWV = `attribute vec2 a; varying vec2 v; uniform vec4 spot; uniform vec4 frame; uniform vec2 screen; uniform vec2 bend; uniform float flip; void main(){ v = clamp(a,-1.,1.)*.5+.5; vec2 q = mix(frame.xy, frame.zw, v); float k = max(q.y,0.); q.x += bend.x*k*k; q.y *= 1.+bend.y; float c = cos(spot.w), s = sin(spot.w); q = vec2(c*q.x+s*q.y, -s*q.x+c*q.y); vec2 px = spot.xy + vec2(q.x,-q.y*flip)*spot.z; gl_Position = vec4(px.x/screen.x*2.-1., 1.-px.y/screen.y*2., 0., 1.); }`;
const SHOW = LIT + `varying vec2 v; uniform sampler2D col, dir; uniform vec3 mul, hor, sunC, L; uniform vec4 frame, lamp; uniform float night; uniform vec2 wind; void main(){ float far = 1.-v.x; vec2 u = v + vec2(0., wind.x*far*far*sin(v.x*8.+wind.y)); /* paper moves in the wind */ vec4 c = texture2D(col,u), d = texture2D(dir,u); if(c.a < .01) discard; c.rgb /= c.a; d.rgb /= max(d.a,.01); vec4 e = vec4(d.xy, .03, d.z); vec3 n = vec3(d.xy*2.-1.,0.); n.z = -sqrt(max(0.,1.-dot(n.xy,n.xy))); float l = dot(n,L); l = smoothstep(.02,.20,l)*.80 + smoothstep(-.6,.9,l)*.20; vec3 r = c.rgb*mul*mix(mix(vec3(.60,.62,.80), vec3(.44,.52,.80), night), vec3(1.06,1.01,.93), l); r = mix(r, vec3(1.,.72,.38)*(.62+.6*c.g), d.z*smoothstep(0.,.45,night)*.95);
  float rim = pow(1.-abs(n.z),3.)*clamp(dot(n,normalize(vec3(L.xy,.5))),0.,1.); r += sunC*mul*rim*.16*(1.-night*.7); vec2 g = lamp.xy - mix(frame.xy, frame.zw, v); float g2 = dot(g,g), f = .80/(1.+g2*2.0) + .46/(1.+g2*.30), face_ = smoothstep(-.35,1., dot(n,normalize(vec3(g,-.45)))); /* a soft fall: bright near the lantern, still warm across the deck */ r += (c.rgb*.92+.05)*vec3(1.5,.88,.44)*f*(.20+.95*face_)*lamp.w*(1.-d.z); r += vec3(1.,.62,.30)*pow(1.-abs(n.z),2.)*face_*f*lamp.w*(1.-d.z)*.42; gl_FragColor = vec4(r*c.a, c.a); }`;
// name: [which, eyes shut, frame, size]
const LIST = { camp: [4, 0, [-1.15, -0.26, 1.02, 1.66], 1024], tree: [6, 0, [-0.36, -0.12, 0.42, 1.0], 512], lamp: [7, 0, [-0.62, -0.14, 0.38, 1.56], 1024] };
export function makeCast(gl) {
  const strip = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, strip); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const quad = (P) => { gl.bindBuffer(gl.ARRAY_BUFFER, strip); const l = gl.getAttribLocation(P.p, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const S = program(gl, SHOWV, SHOW), painted = {}; let crew;
  function paint(shapes, list) { const P = program(gl, FULL, '#define HUE(s) 0.\n' + LIB + HELP + shapes + PAINT), done = {}; gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE0);
  for (const [name, [who, shut, frame, size]] of Object.entries(list)) done[name] = { frame, tex: [0, 1].map((mode) => {
    const [w, h] = Array.isArray(size) ? size : [size, size], tex = gl.createTexture(), fb = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.viewport(0, 0, w, h); gl.useProgram(P.p); for (const [k, v] of [['mode', mode], ['seed', 0], ['who', who], ['shut', shut]]) gl.uniform1f(P.u(k), v); gl.uniform4f(P.u('frame'), ...frame); quad(P); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.bindTexture(gl.TEXTURE_2D, tex); gl.generateMipmap(gl.TEXTURE_2D); return tex; }) };
    gl.deleteProgram(P.p); return done;
  }
  const things = paint(THINGS, LIST);
  return {
    // brings a crew aboard; it is painted the first time only
    board(name) { crew = painted[name] ??= paint(CREWS[name].shapes, CREWS[name].list); },
    begin(L, light, W, H, flip) { gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(S.p); for (const k of ['mul', 'hor', 'sunC']) gl.uniform3f(S.u(k), ...light[k]); gl.uniform3f(S.u('L'), ...L); gl.uniform1f(S.u('night'), light.night); gl.uniform2f(S.u('screen'), W, H); gl.uniform1f(S.u('flip'), flip); gl.uniform1i(S.u('col'), 0); gl.uniform1i(S.u('dir'), 1); },
    // x, y: where its feet are on the page. m: how many page pixels one meter is. lamp: where the lantern is, seen from its feet, in meters
    put(name, { x, y, m, turn = 0, sway = 0, breath = 0, wind = [0, 0], lamp = [0, 0, 0] }) { const o = things[name] ?? crew[name]; o.tex.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.activeTexture(gl.TEXTURE0); gl.uniform4f(S.u('spot'), x, y, m, turn); gl.uniform4f(S.u('frame'), ...o.frame); gl.uniform2f(S.u('bend'), sway, breath); gl.uniform2f(S.u('wind'), ...wind); gl.uniform4f(S.u('lamp'), lamp[0], lamp[1], 0, lamp[2]); quad(S); },
    end() { gl.disable(gl.BLEND); }
  };
}
