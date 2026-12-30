// The first travelers: an old heron who rows, a small otter, and a little lost cloud on a rope.
const shapes = `
void otterHead(inout vec2 o, vec3 h){ vec3 l = vec3(h.xy,abs(h.z)); float d = ell(h, vec3(.190,.168,.205)); d = sm(d, ell(l-vec3(.10,-.055,.065), vec3(.105,.078,.090)), .05); d = sm(d, ell(l-vec3(.03,-.06,.13), vec3(.11,.085,.075)), .05); d = sm(d, ell(l-vec3(-.03,.128,.140), vec3(.036,.052,.050)), .022); U(o, d, 1.); U(o, ell(h-vec3(.205,-.012,0.), vec3(.028,.027,.042)), 4.); eyes(o, h, vec3(.158,.042,.096), vec3(.024,.036,.030)); }
void scarf(inout vec2 o, vec3 q, float R, float r, float m){ vec2 t = vec2(length(q.xz)-R, q.y + .02*sin(atan(q.z,q.x)*2.)); U(o, (length(t*vec2(1.,.85))-r) - .006*sin(atan(q.z,q.x)*14.+q.y*50.), m); }
void nori(inout vec2 o, vec3 p, float up){
  vec3 q = face(p,.72), l = vec3(q.xy,abs(q.z)); q.y -= up*.06; l.y -= up*.03;
  float b = ell(q-vec3(-.03,.26,0.), vec3(.215,.265,.215)); b = sm(b, ell(q-vec3(0.,.50,0.), vec3(.145,.20,.15)), .10); b = sm(b, ell(l-vec3(.10,.11,.145), vec3(.15,.11,.09)), .05);
  b = sm(b, cap(p, vec3(-.08,.10,.12), vec3(-.40,.06,.08), .095,.066), .07); b = sm(b, cap(p, vec3(-.40,.06,.08), vec3(-.66,.13,.0), .066,.026), .04); U(o, b*.9, 1.);
  U(o, ell(l-vec3(.25,.042,.125), vec3(.105,.042,.058)), 1.2);
  if(up > .5){ float a = cap(q, vec3(.03,.52,.13), vec3(.10,.68,.28), .050,.042); a = sm(a, cap(q, vec3(.10,.68,.28), vec3(.12,.88,.33), .042,.046), .03); U(o, a, 1.2); U(o, cap(q, vec3(.03,.50,-.13), vec3(.19,.38,-.07), .052,.042), 1.2); }
  else { U(o, cap(l, vec3(.02,.50,.135), vec3(.185,.385,.080), .053,.043), 1.2); orange_(o, q-vec3(.235,.415,0.), .082); }
  scarf(o, q-vec3(0.,.635,0.), .125, .052, 2.); vec3 k = p-vec3(-.13,.60,-.06); U(o, max(cap(k, vec3(0.), vec3(-.20,-.13,.02), .055,.075), abs(k.z+.02*sin(k.x*24.))-.016)*.8, 2.);
  otterHead(o, face(p-vec3(.02,.80+up*.05,-.01),.86)); }
void doze(inout vec2 o, vec3 p){ float b = ell(p-vec3(-.10,.17,.02), vec3(.36,.19,.24)); b = sm(b, ell(p-vec3(-.28,.15,.0), vec3(.20,.17,.20)), .08); b = sm(b, cap(p, vec3(-.42,.08,-.10), vec3(-.10,.06,-.27), .078,.066), .05); b = sm(b, cap(p, vec3(-.10,.06,-.27), vec3(.20,.055,-.24), .066,.030), .04); U(o, b*.9, 1.);
  scarf(o, (p-vec3(.17,.17,-.02)).yxz*vec3(1.,1.,1.), .125, .045, 2.); otterHead(o, face(p-vec3(.31,.155,-.06),1.02)); U(o, cap(p, vec3(.20,.04,-.20), vec3(.42,.035,-.25), .040,.036), 1.2); }
void reed(inout vec2 o, vec3 p){
  U(o, cap(p, vec3(.02,.46,.0), vec3(.0,.24,.0), .021,.017), 9.); U(o, cap(p, vec3(.0,.24,.0), vec3(.02,.01,.0), .019,.015), 9.); U(o, cap(p, vec3(.10,.48,-.02), vec3(.20,.33,-.05), .021,.018), 9.); U(o, cap(p, vec3(.20,.33,-.05), vec3(.05,.24,-.05), .017,.013), 9.);
  U(o, cap(p, vec3(.02,.012,0.), vec3(.15,.010,-.05), .014,.008), 9.); U(o, cap(p, vec3(.02,.012,0.), vec3(.13,.010,.07), .014,.008), 9.); U(o, cap(p, vec3(.02,.012,0.), vec3(-.08,.010,.0), .014,.008), 9.);
  U(o, ell(face(p-vec3(-.23,.50,.03),0.)-vec3(0.,-(p.x+.23)*-.45,0.), vec3(.21,.065,.10))*.8, 10.);
  float a = atan(p.z,p.x), f = n3(vec3(a*9.,p.y*2.,1.)), t1 = clamp((.98-p.y)/.55,0.,1.), t2 = clamp((1.0-p.y)/.30,0.,1.);
  vec2 xz = p.xz*vec2(1.,1.12) - vec2(.02,0.); float skirt = max((length(xz) - mix(.075,.285,pow(t1,.72)) - (f-.5)*.022)*.72, max(.43 + (f-.5)*.13 - p.y, p.y-.98)); U(o, skirt*.8, 8.); float over = max((length(xz) - mix(.080,.245,pow(t2,.75)) - (f-.5)*.022)*.72, max(.715 + (f-.5)*.11 - p.y, p.y-1.0)); U(o, over*.8, 8.4);
  scarf(o, p-vec3(.02,.985,0.), .062, .040, 15.2);
  float n = cap(p, vec3(.02,.96,0.), vec3(-.05,1.10,0.), .062,.050); n = sm(n, cap(p, vec3(-.05,1.10,0.), vec3(.035,1.24,-.01), .050,.045), .05); n = sm(n, cap(p, vec3(.035,1.24,-.01), vec3(.075,1.36,-.02), .045,.048), .05); vec3 h = face(p-vec3(.10,1.405,-.02),.34); n = sm(n, ell(h, vec3(.092,.064,.060)), .04); U(o, n, 6.);
  U(o, cap(h, vec3(.065,-.004,0.), vec3(.375,-.058,0.), .027,.006), 11.); U(o, ell(h-vec3(-.055,.026,0.), vec3(.105,.030,.062)), 10.); U(o, cap(p, vec3(.03,1.42,.0), vec3(-.13,1.37,.02), .020,.012), 10.); U(o, cap(p, vec3(-.13,1.37,.02), vec3(-.25,1.29,.03), .012,.003), 10.);
  eyes(o, h, vec3(.042,.008,.050), vec3(.015,.019,.014));
  vec3 k = p-vec3(.055,1.478,.035); k.xy = mat2(.970,.242,-.242,.970)*k.xy; k.zy = mat2(.970,.242,-.242,.970)*k.zy; float rr = length(k.xz); U(o, max((rr - .205*(1.-k.y/.125))*.48, -k.y-.004 + .0*rr), 8.8); U(o, length(vec2(rr-.203,k.y-.0))-.008, 9.4);
  vec3 w = p-vec3(.0,.79,-.20); float ww = cap(w, vec3(.05,.04,0.), vec3(-.10,-.11,-.05), .070,.055); ww = sm(ww, ell(w-vec3(-.14,-.13,-.06), vec3(.10,.050,.045)), .05); U(o, ww, 6.3); }
void puff(inout vec2 o, vec3 p){ float d = 1e3;
  d = length((p-vec3(0.,.28,0.))*vec3(.9,1.,1.))-.26; d = sm(d, length(p-vec3(-.28,.22,.03))-.19, .08); d = sm(d, length(p-vec3(.30,.22,.02))-.20, .08); d = sm(d, length(p-vec3(.12,.47,.05))-.175, .08); d = sm(d, length(p-vec3(-.13,.43,.02))-.155, .08); d = sm(d, length(p-vec3(-.47,.16,.04))-.115, .08); d = sm(d, length(p-vec3(.49,.17,.04))-.12, .08);
  for(int i=0;i<12;i++){ float k = float(i), a = k*.285-.02; vec3 c = vec3(cos(a)*.40, .30+sin(a)*.27 + .04*sin(k*2.7), .07+.04*sin(k*4.1)); d = sm(d, length(p-c)-(.082+.022*sin(k*3.3)), .075); }
  d = max(d, (.09+.02*sin(p.x*11.) - p.y)*.8); d -= (n3(p*9.)-.5)*.035; U(o, d*.75, 20.);
  vec3 e = p-vec3(.07,.31,-.262); e.x = abs(e.x)-.075; if(shut > .5) U(o, ell(e, vec3(.030,.006,.05)), 4.); else { U(o, ell(e, vec3(.018,.030,.05)), 4.); } }
vec2 map(vec3 p){ vec2 o = vec2(1e3,0.); if(who < .5) reed(o,p); else if(who < 1.5) nori(o,p,0.); else if(who < 2.5) nori(o,p,1.); else if(who < 3.5) doze(o,p); else puff(o,p); return o; }
#define MINE(m) (m < 2.3 || (m > 5.5 && m < 7.) || (m > 9.5 && m < 11.5) || m > 19.)
#define SOFT(m) (m > 19.)
vec3 own(float m, vec3 p, vec3 n, float a, float b, float c){ vec3 k;
  if(m < 1.5){ vec3 fur = mix(rgb(104.,76.,66.), rgb(130.,98.,80.), smoothstep(.34,.66,a*.75+c*.25)), pale = mix(rgb(226.,210.,184.), rgb(238.,226.,202.), b); float w = 0.;
    if(who > 2.5){ vec3 h = face(p-vec3(.31,.155,-.06),1.02); w = smoothstep(.0,.035, h.x*.55 - h.y - .035)*step(length(h),.27); }
    else { float up = step(1.5,who); vec3 q = face(p,.72), h = face(p-vec3(.02,.80+up*.05,-.01),.86); w = h.y > -.19 ? smoothstep(.0,.035, h.x*.55 - h.y - .035) : smoothstep(.02,.055, q.x - .055 - abs(q.z)*.42)*step(.09,q.y)*step(p.x,.4); }
    k = mix(fur, pale, m < 1.1 ? w : 0.); if(m > 1.1) k *= .86; }
  else if(m < 2.3) k = mix(rgb(170.,66.,58.), rgb(194.,86.,70.), smoothstep(.35,.65,a));
  else if(m < 6.2) k = mix(rgb(232.,236.,234.), rgb(252.,250.,242.), a); else if(m < 6.9){ float t = smoothstep(-.05,-.17,p.x); k = mix(rgb(238.,240.,238.), rgb(96.,120.,148.), t*.9); k *= .92+.12*smoothstep(.3,.7,n3(vec3(p.x*18.-p.y*30.,1.,p.z*8.))); }
  else if(m < 10.5) k = mix(rgb(62.,82.,112.), rgb(98.,124.,152.), smoothstep(.3,.7,a)); else if(m < 11.5) k = mix(rgb(222.,150.,62.), rgb(248.,196.,104.), smoothstep(.1,.3,p.x));
  else { float l = dot(n,vec3(-.45,.80,-.40)) + (f3(p*9.)-.5)*.34; k = mix(rgb(186.,206.,232.), rgb(216.,228.,242.), smoothstep(-.25,.02,l)); k = mix(k, rgb(238.,241.,244.), smoothstep(.18,.34,l)); k = mix(k, rgb(255.,251.,242.), smoothstep(.52,.66,l)); }
  return k; }`;
const R = [-0.52, -0.12, 0.62, 1.78], N = [-0.78, -0.16, 0.52, 1.14], C = [-0.72, -0.04, 0.72, 0.86];
// name: [which, eyes shut, frame, size]
const list = { rower: [0, 0, R, 1024], rowerShut: [0, 1, R, 1024], sit: [1, 0, N, 512], sitShut: [1, 1, N, 512], stand: [2, 0, N, 512], asleep: [3, 1, [-0.62, -0.22, 0.62, 0.62], 512], follower: [5, 0, C, 512], followerShut: [5, 1, C, 512] };
// follow: where the follower floats behind the raft (wide and tall screens), its size, and where the rope is tied to it
export default { shapes, list, oar: false, follow: { wide: [-3.05, 1.95], tall: [-1.5, 3.6], size: 1.18, tie: null } };
