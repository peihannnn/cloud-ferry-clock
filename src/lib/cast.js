import { FULL, program } from './gl.js';
import { LIB, LIT } from './sights.js';
// The travelers and their things. Each is sculpted and painted like the islands are, once, from the same slanted view the sea has (the eye is 6 m up and 14 m away),
// then lit live by the hour. Meters, standing on y = 0, the viewer toward -z.
const SHAPES = `
uniform float who, shut; uniform vec4 frame;
vec3 face(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(p.x*c - p.z*s, p.y, p.x*s + p.z*c); }
float sm(float a, float b, float k){ float h = clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h) - k*h*(1.-h); }
void eyes(inout vec2 o, vec3 h, vec3 c, vec3 r){ vec3 l = vec3(h.x,h.y,abs(h.z)); if(shut > .5) U(o, ell(l-c+vec3(-.004,.012,0.), vec3(r.x*.8,r.y*.20,r.z*1.05)), 4.); else { U(o, ell(l-c, r), 4.); U(o, ell(h-vec3(c.x+r.x*.75, c.y+r.y*.42, -c.z+r.z*.10), r*vec3(.42,.30,.32)), 5.); U(o, ell(h-vec3(c.x+r.x*.75, c.y+r.y*.42, c.z+r.z*.45), r*vec3(.42,.30,.32)), 5.); } }
void otterHead(inout vec2 o, vec3 h){ vec3 l = vec3(h.xy,abs(h.z)); float d = ell(h, vec3(.190,.168,.205)); d = sm(d, ell(l-vec3(.10,-.055,.065), vec3(.105,.078,.090)), .05); d = sm(d, ell(l-vec3(.03,-.06,.13), vec3(.11,.085,.075)), .05); d = sm(d, ell(l-vec3(-.03,.128,.140), vec3(.036,.052,.050)), .022); U(o, d, 1.); U(o, ell(h-vec3(.205,-.012,0.), vec3(.028,.027,.042)), 4.); eyes(o, h, vec3(.158,.042,.096), vec3(.024,.036,.030)); }
void scarf(inout vec2 o, vec3 q, float R, float r, float m){ vec2 t = vec2(length(q.xz)-R, q.y + .02*sin(atan(q.z,q.x)*2.)); U(o, (length(t*vec2(1.,.85))-r) - .006*sin(atan(q.z,q.x)*14.+q.y*50.), m); }
void orange_(inout vec2 o, vec3 p, float r){ U(o, ell(p, vec3(r,r*.88,r)), 3.); U(o, ell(p-vec3(r*.3,r*.95,0.), vec3(r*.55,r*.12,r*.28)), 7.); }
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
void puff(inout vec2 o, vec3 p){ float d = 1e3;
  d = length((p-vec3(0.,.28,0.))*vec3(.9,1.,1.))-.26; d = sm(d, length(p-vec3(-.28,.22,.03))-.19, .08); d = sm(d, length(p-vec3(.30,.22,.02))-.20, .08); d = sm(d, length(p-vec3(.12,.47,.05))-.175, .08); d = sm(d, length(p-vec3(-.13,.43,.02))-.155, .08); d = sm(d, length(p-vec3(-.47,.16,.04))-.115, .08); d = sm(d, length(p-vec3(.49,.17,.04))-.12, .08);
  for(int i=0;i<12;i++){ float k = float(i), a = k*.285-.02; vec3 c = vec3(cos(a)*.40, .30+sin(a)*.27 + .04*sin(k*2.7), .07+.04*sin(k*4.1)); d = sm(d, length(p-c)-(.082+.022*sin(k*3.3)), .075); }
  d = max(d, (.09+.02*sin(p.x*11.) - p.y)*.8); d -= (n3(p*9.)-.5)*.035; U(o, d*.75, 20.);
  vec3 e = p-vec3(.07,.31,-.262); e.x = abs(e.x)-.075; if(shut > .5) U(o, ell(e, vec3(.030,.006,.05)), 4.); else { U(o, ell(e, vec3(.018,.030,.05)), 4.); } }
vec2 map(vec3 p){ vec2 o = vec2(1e3,0.); if(who < .5) reed(o,p); else if(who < 1.5) nori(o,p,0.); else if(who < 2.5) nori(o,p,1.); else if(who < 3.5) doze(o,p); else if(who < 4.5) camp(o,p); else if(who < 5.5) puff(o,p); else if(who < 6.5) potted(o,p); else lamppost(o,p); return o; }
`;
const PAINT = `
vec3 color(float m, vec3 p, vec3 n){ float a = f3(p*7.), b = f3(p*19.+4.), c = n3(p*vec3(70.,26.,70.)); vec3 k;
  if(m < 1.5){ vec3 fur = mix(rgb(104.,76.,66.), rgb(130.,98.,80.), smoothstep(.34,.66,a*.75+c*.25)), pale = mix(rgb(226.,210.,184.), rgb(238.,226.,202.), b); float w = 0.;
    if(who > 2.5){ vec3 h = face(p-vec3(.31,.155,-.06),1.02); w = smoothstep(.0,.035, h.x*.55 - h.y - .035)*step(length(h),.27); }
    else { float up = step(1.5,who); vec3 q = face(p,.72), h = face(p-vec3(.02,.80+up*.05,-.01),.86); w = h.y > -.19 ? smoothstep(.0,.035, h.x*.55 - h.y - .035) : smoothstep(.02,.055, q.x - .055 - abs(q.z)*.42)*step(.09,q.y)*step(p.x,.4); }
    k = mix(fur, pale, m < 1.1 ? w : 0.); if(m > 1.1) k *= .86; }
  else if(m < 2.9){ k = m < 2.2 ? mix(rgb(170.,66.,58.), rgb(194.,86.,70.), smoothstep(.35,.65,a)) : mix(rgb(196.,146.,92.), rgb(214.,168.,112.), smoothstep(.35,.65,a)); }
  else if(m < 3.5) k = mix(rgb(222.,132.,52.), rgb(238.,162.,74.), smoothstep(.3,.7,a)); else if(m < 4.3) k = rgb(34.,26.,32.); else if(m < 4.9) k = rgb(92.,62.,50.); else if(m < 5.5) k = vec3(1.25);
  else if(m < 6.2) k = mix(rgb(232.,236.,234.), rgb(252.,250.,242.), a); else if(m < 6.9){ float t = smoothstep(-.05,-.17,p.x); k = mix(rgb(238.,240.,238.), rgb(96.,120.,148.), t*.9); k *= .92+.12*smoothstep(.3,.7,n3(vec3(p.x*18.-p.y*30.,1.,p.z*8.))); }
  else if(m < 7.5) k = rgb(96.,138.,72.);
  else if(m < 9.){ float s = m > 8.7 ? n3(vec3(atan(p.z+.02,p.x-.085)*13.,p.y*30.,2.)) : n3(vec3(atan(p.z,p.x)*17.,p.y*3.,m)); k = mix(rgb(158.,128.,82.), rgb(206.,178.,122.), smoothstep(.22,.74,s)); if(m < 8.2) k *= rgb(226.,214.,204.); if(m > 8.5) k = mix(k, rgb(250.,226.,164.), .35); }
  else if(m < 9.5) k = mix(rgb(104.,82.,66.), rgb(142.,112.,82.), a); else if(m < 10.5) k = mix(rgb(62.,82.,112.), rgb(98.,124.,152.), smoothstep(.3,.7,a)); else if(m < 11.5) k = mix(rgb(222.,150.,62.), rgb(248.,196.,104.), smoothstep(.1,.3,p.x));
  else if(m < 12.5){ k = mix(rgb(178.,146.,84.), rgb(218.,192.,122.), a); k *= 1.-.3*smoothstep(.05,.0,abs(fract(p.y*3.7+.2)-.5))*step(p.y,1.4); } else if(m < 12.9){ k = mix(rgb(142.,92.,60.), rgb(182.,126.,82.), n3(p*vec3(6.,40.,6.))); k = mix(k, rgb(96.,62.,46.), step(.43,abs(fract(p.x*4.3)-.5))); }
  else if(m < 14.){ float st = fract(p.x/.253+.5); vec3 cream = mix(rgb(240.,228.,204.), rgb(228.,212.,184.), a), blue = mix(rgb(82.,122.,146.), rgb(104.,144.,164.), a); k = mix(cream, blue, smoothstep(.47,.49,abs(st-.5)*2.)); if(m > 13.4) k *= .95; }
  else if(m < 14.5){ k = mix(rgb(204.,92.,62.), rgb(224.,126.,82.), smoothstep(-.12,.12,p.y-1.03)); k *= .9+.1*sin(atan(p.z,p.x+.28)*10.); } else if(m < 15.5) k = mix(rgb(82.,134.,142.), rgb(118.,170.,170.), m > 15.1 ? a : step(.5,fract(p.x*14.)));
  else if(m < 16.5){ k = mix(rgb(120.,88.,72.), rgb(164.,122.,94.), a); k = mix(k, rgb(74.,58.,62.), smoothstep(.22,.26,p.y+(a-.5)*.09)); } else if(m < 17.5){ k = mix(rgb(70.,112.,158.), rgb(110.,156.,192.), a); k = mix(k, rgb(236.,240.,232.), smoothstep(.018,.010,abs(p.y-.15))); }
  else if(m < 18.5){ float l = dot(n,vec3(-.5,.78,-.38))*.9 + (n3(p*42.)-.5)*.8; k = mix(rgb(196.,104.,138.), rgb(240.,158.,178.), smoothstep(-.1,.2,l)); k = mix(k, rgb(255.,206.,210.), smoothstep(.45,.6,l)); k = mix(k, rgb(255.,242.,236.), smoothstep(.85,1.,l)); if(n3(p*30.+7.) > .76) k = rgb(120.,164.,88.); }
  else { float l = dot(n,vec3(-.45,.80,-.40)) + (f3(p*9.)-.5)*.34; k = mix(rgb(186.,206.,232.), rgb(216.,228.,242.), smoothstep(-.25,.02,l)); k = mix(k, rgb(238.,241.,244.), smoothstep(.18,.34,l)); k = mix(k, rgb(255.,251.,242.), smoothstep(.52,.66,l)); }
  return k; }
void main(){ vec3 ro = vec3(mix(frame.xy, frame.zw, v), 0.), rd = normalize(vec3(0.,-.40,1.)); ro -= rd*2.2; float t = .4, thin = 9.; vec2 h; bool hit = false; for(int i=0;i<110;i++){ h = map(ro+rd*t); if(h.y > 19. && h.x > .0012) thin = min(thin, h.x); if(h.x < .0012){ hit = true; break; } t += h.x*.8; if(t > 4.2) break; }
  if(!hit){ float s = who > 4.5 ? smoothstep(.007,.0,thin)*.6 : 0.; gl_FragColor = mode < .5 ? vec4(vec3(.95,.96,.97)*s,s) : vec4(vec3(.42,.72,0.)*s,s); return; } vec3 p = ro+rd*t; vec2 e = vec2(h.y > 19. ? .02 : .0022,0.); vec3 n = normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x, map(p+e.yxy).x-map(p-e.yxy).x, map(p+e.yyx).x-map(p-e.yyx).x) + 1e-7);
  if(mode > .5){ if(h.y < 4. || h.y > 5.5) n = normalize(n + (vec3(f3(p*13.),f3(p*13.+5.),f3(p*13.+9.))-.5)*.42); gl_FragColor = vec4(n.xy*.5+.5, h.y > 13.9 && h.y < 14.5 ? 1. : 0., 1.); return; }
  float ao = 0.; for(int i=1;i<=4;i++){ float d = float(i)*.035; ao += max(0., d - map(p+n*d).x)/d*.24; } float sh = 1., u = .03; vec3 L = normalize(vec3(-.5,.78,-.38)); for(int i=0;i<18;i++){ float d = map(p+n*.012+L*u).x; sh = min(sh, 7.*d/u); u += clamp(d,.015,.10); if(sh < .02) break; }
  float k = clamp(1.-ao,0.,1.)*(.50+.50*smoothstep(0.,1.,sh)); if(h.y > 19.) k = mix(1.,k,.35); gl_FragColor = vec4(color(h.y,p,n)*mix(vec3(.46,.42,.60), vec3(1.), k), 1.); }`;
const SHOWV = `attribute vec2 a; varying vec2 v; uniform vec4 spot; uniform vec4 frame; uniform vec2 screen; uniform vec2 bend; uniform float flip; void main(){ v = clamp(a,-1.,1.)*.5+.5; vec2 q = mix(frame.xy, frame.zw, v); float k = max(q.y,0.); q.x += bend.x*k*k; q.y *= 1.+bend.y; float c = cos(spot.w), s = sin(spot.w); q = vec2(c*q.x+s*q.y, -s*q.x+c*q.y); vec2 px = spot.xy + vec2(q.x,-q.y*flip)*spot.z; gl_Position = vec4(px.x/screen.x*2.-1., 1.-px.y/screen.y*2., 0., 1.); }`;
const SHOW = LIT + `varying vec2 v; uniform sampler2D col, dir; uniform vec3 mul, hor, sunC, L; uniform vec4 frame, lamp; uniform float night; void main(){ vec4 c = texture2D(col,v), d = texture2D(dir,v); if(c.a < .01) discard; c.rgb /= c.a; d.rgb /= max(d.a,.01); vec4 e = vec4(d.xy, .03, d.z); vec3 n = vec3(d.xy*2.-1.,0.); n.z = -sqrt(max(0.,1.-dot(n.xy,n.xy))); float l = dot(n,L); l = smoothstep(.02,.20,l)*.80 + smoothstep(-.6,.9,l)*.20; vec3 r = c.rgb*mul*mix(mix(vec3(.60,.62,.80), vec3(.44,.52,.80), night), vec3(1.06,1.01,.93), l); r = mix(r, vec3(1.,.72,.38)*(.62+.6*c.g), d.z*smoothstep(0.,.45,night)*.95);
  float rim = pow(1.-abs(n.z),3.)*clamp(dot(n,normalize(vec3(L.xy,.5))),0.,1.); r += sunC*mul*rim*.16*(1.-night*.7); vec2 g = lamp.xy - mix(frame.xy, frame.zw, v); float g2 = dot(g,g), f = .80/(1.+g2*2.0) + .46/(1.+g2*.30), face_ = smoothstep(-.35,1., dot(n,normalize(vec3(g,-.45)))); /* a soft fall: bright near the lantern, still warm across the deck */ r += (c.rgb*.92+.05)*vec3(1.5,.88,.44)*f*(.20+.95*face_)*lamp.w*(1.-d.z); r += vec3(1.,.62,.30)*pow(1.-abs(n.z),2.)*face_*f*lamp.w*(1.-d.z)*.42; gl_FragColor = vec4(r*c.a, c.a); }`;
// name: [which, eyes shut, frame, size]
const F = { reed: [-0.52, -0.12, 0.62, 1.78], nori: [-0.78, -0.16, 0.52, 1.14], doze: [-0.62, -0.22, 0.62, 0.62], camp: [-1.15, -0.26, 1.02, 1.66], tree: [-0.36, -0.12, 0.42, 1.0], puff: [-0.72, -0.04, 0.72, 0.86], lamp: [-0.62, -0.14, 0.38, 1.56] };
const LIST = { reed: [0, 0, F.reed, 1024], reedShut: [0, 1, F.reed, 1024], nori: [1, 0, F.nori, 512], noriShut: [1, 1, F.nori, 512], stand: [2, 0, F.nori, 512], doze: [3, 1, F.doze, 512], camp: [4, 0, F.camp, 1024], tree: [6, 0, F.tree, 512], lamp: [7, 0, F.lamp, 1024], puff: [5, 0, F.puff, 512], puffShut: [5, 1, F.puff, 512] };
export function makeCast(gl) {
  const strip = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, strip); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const quad = (P) => { gl.bindBuffer(gl.ARRAY_BUFFER, strip); const l = gl.getAttribLocation(P.p, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const P = program(gl, FULL, '#define HUE(s) 0.\n' + LIB + SHAPES + PAINT), S = program(gl, SHOWV, SHOW), done = {}; gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE0);
  for (const [name, [who, shut, frame, size]] of Object.entries(LIST)) done[name] = { frame, tex: [0, 1].map((mode) => {
    const tex = gl.createTexture(), fb = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.viewport(0, 0, size, size); gl.useProgram(P.p); for (const [k, v] of [['mode', mode], ['seed', 0], ['who', who], ['shut', shut]]) gl.uniform1f(P.u(k), v); gl.uniform4f(P.u('frame'), ...frame); quad(P); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.bindTexture(gl.TEXTURE_2D, tex); gl.generateMipmap(gl.TEXTURE_2D); return tex; }) };
  gl.deleteProgram(P.p);
  return {
    begin(L, light, W, H, flip) { gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(S.p); for (const k of ['mul', 'hor', 'sunC']) gl.uniform3f(S.u(k), ...light[k]); gl.uniform3f(S.u('L'), ...L); gl.uniform1f(S.u('night'), light.night); gl.uniform2f(S.u('screen'), W, H); gl.uniform1f(S.u('flip'), flip); gl.uniform1i(S.u('col'), 0); gl.uniform1i(S.u('dir'), 1); },
    // x, y: where its feet are on the page. m: how many page pixels one meter is. lamp: where the lantern is, seen from its feet, in meters
    put(name, { x, y, m, turn = 0, sway = 0, breath = 0, lamp = [0, 0, 0] }) { const o = done[name]; o.tex.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.activeTexture(gl.TEXTURE0); gl.uniform4f(S.u('spot'), x, y, m, turn); gl.uniform4f(S.u('frame'), ...o.frame); gl.uniform2f(S.u('bend'), sway, breath); gl.uniform4f(S.u('lamp'), lamp[0], lamp[1], 0, lamp[2]); quad(S); },
    end() { gl.disable(gl.BLEND); }
  };
}
