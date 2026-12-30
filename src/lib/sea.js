import { program, FULL } from './gl.js';
import { LIT } from './sights.js';
// Sky and sea in one pass. The camera looks straight ahead with a shifted lens, as background painters do, so upright things stay upright.
const FRAG = LIT + `varying vec2 v; uniform sampler2D sky, col, dir, shore; uniform sampler2D self; uniform vec4 view; uniform vec3 L; uniform float shift, there; uniform vec2 half_; uniform float hz, h, t, yaw, speed, pan, skyTall; uniform vec2 at, trip; uniform vec3 zen, mid, hor, cl, cs, mul, sunC; uniform vec2 sun, moon; uniform vec4 words, lamp; uniform vec3 lampS; uniform float night, phase;
const float SIZE = 1.35;
// The air above the far water: sky, sea and hills all melt into it, so the horizon is never a line
vec3 haze(){ return mix(hor,mid,.34); }
vec3 heaven(vec2 n){ float asp = half_.x/half_.y, y = (n.y-hz)*.5, u = y/skyTall; vec2 e = vec2(n.x*asp*.5 + shift/(2.*half_.y), y); vec3 c = mix(hor, mid, smoothstep(0.,.34,u)); c = mix(c, zen, smoothstep(.24,.92,u)); c *= .985+.03*fb(e*vec2(4.,12.));
  vec4 T = texture2D(sky, vec2(e.x/skyTall*.125 + pan, u)); float ss = min(asp,1.6)*.5; vec2 S = e - sun*vec2(ss,skyTall), M = e - moon*vec2(ss,skyTall)*1.;
  // The sky keeps quiet where the time is written: clouds thin out and the blue goes a little deeper
  float Tg = T.g, qd = length(max(abs(n - words.xy) - words.zw*.8, 0.)*vec2(asp,1.)) + (fb(e*3.5)-.5)*.34, still_ = smoothstep(.40,.0,qd); T.g *= 1.-still_*.92; T.b *= 1.-still_*.8;
  float ds = length(S), day = 1.-night; c *= mix(vec3(1.), vec3(.58,.74,.88), still_*day*.8); T.g *= mix(1., smoothstep(.02,.09,ds), day*still_); c = mix(c, sunC, exp(-ds*3.4)*.30*day); c += sunC*(exp(-ds*9.)*.26 + exp(-ds*24.)*.5)*day; c = mix(c, vec3(1.,.99,.95), smoothstep(.034,.022,ds)*day);
  if(night > .01){ for(int i=0;i<2;i++){ float g = i==0 ? 52. : 110.; vec2 q = (e+vec2(t*.0004,0.))*g, k = floor(q); float r = h1(k+float(i)*7.); vec2 o = h2(k+3.)*.7+.15; float b = smoothstep(.16*(.4+r), .0, length(fract(q)-o)) * step(.80,r); c += b*mix(vec3(.75,.85,1.), vec3(1.,.9,.75), h1(k+5.))*(.55+.45*sin(t*(1.+r*2.)+r*90.))*night*smoothstep(.02,.3,u)*(i==0?1.:.55); } float band = fb(vec2(e.x*2.-e.y*2.6, e.x*1.2+e.y*1.4)*2.6); float way = exp(-pow((e.x*.75-e.y+.24)*4.6,2.)); c += vec3(.20,.24,.36)*way*smoothstep(.36,.72,band)*night*.75;
    float dm = length(M); vec2 m = M/.034; float inside = smoothstep(.034,.0325,dm); vec3 mn = vec3(m, sqrt(max(0.,1.-dot(m,m)))); float ph = phase*6.2832; float ml = smoothstep(-.06,.10, dot(mn, vec3(sin(ph),0.,-cos(ph)))); vec3 mc = vec3(.97,.95,.86)*(.82+.24*fb(m*2.2+4.)); c += vec3(.30,.36,.48)*exp(-dm*9.)*night*(.35+.65*(.5-.5*cos(ph))); c = mix(c, mix(c*1.12, mc, ml), inside*night); }
  c = mix(c, mix(cl,c,.25), T.b*.55*(1.-night*.6)); float tone = T.r/max(Tg,.05); vec3 k = mix(cs, cl, clamp(tone,0.,1.)); k += sunC*exp(-ds*4.)*.20*day; k = mix(k, k*vec3(1.05,1.0,.95), day*tone); k = mix(k, hor, (1.-smoothstep(.0,.2,u))*.38); c = mix(c, k, clamp(T.g,0.,1.)); return mix(c, haze() + sunC*exp(-ds*3.4)*.24*day, exp(-max(u,0.)*15.)*.88); }
vec2 spin(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c*p.x + s*p.y, -s*p.x + c*p.y); }
// Cells: distance to the nearest edge between them, and a number for each one. Foam is a lace drawn along those edges.
vec2 lace(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9., id = 0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g = vec2(x,y), o = h2(i+g); vec2 d = g + .1 + o*.8 - f; float l = dot(d,d); if(l < a){ b = a; a = l; id = o.x; } else b = min(b,l); } return vec2(sqrt(b)-sqrt(a), id); }
// Sparkles: small soft dashes lying on the water, one to a cell, each with its own slow blink. They get smaller and closer with distance, and rarer toward the edge of the light.
float glints(float x, float dp, float o, float lane){ float y = log(dp+.12)*42. + o*.37 - t*.10, row = floor(y); float far = exp((row + .5 + t*.10 - o*.37)/42.); float X = x*4.3/far + fract(sin(row*12.9898 + o*4.1)*4375.85)*60.; vec2 id = vec2(floor(X), row+o); float r = h1(id), r2 = h1(id+31.7); vec2 d = vec2(fract(X)-.5-(r2-.5)*.34, fract(y)-.5-(r-.5)*.3); d.y += d.x*d.x*.8 + sin(d.x*9.+r*20.)*.035; float len = mix(.12,.30,h1(id+7.3)*h1(id+2.1)*1.6); return exp(-dot(d*d, vec2(1./(len*len*.30), 130.)))*smoothstep(.5,.40,abs(fract(X)-.5))*step(r, lane*.92)*1.7*pow(.5+.5*sin(t*(.9+r2*1.3) + r2*40.),2.); }
void main(){
  vec2 n = v*2.-1.; float drop = hz - n.y;
  if(drop <= 0.){ gl_FragColor = vec4(heaven(n), 1.); return; }
  float z = h / (drop*half_.y), x = (n.x*half_.x + shift)*z; vec2 w = vec2(x, z) + trip; float near = smoothstep(40., 5., z);
  float asp = half_.x/half_.y, big = fb(w*vec2(.045,.09)+3.), lz = log(z);
  vec3 c = mix(rgb(10.,96.,142.), rgb(18.,132.,172.), smoothstep(10., 24., z)); c = mix(c, rgb(62.,164.,200.), smoothstep(26., 90., z)); c = mix(c, rgb(140.,206.,222.), smoothstep(80., 460., z));
  // Clear green water over sand in some places, deep blue in others
  c = mix(c, rgb(44.,176.,182.), smoothstep(.50,.72,big)*.62*smoothstep(130.,20.,z)); c = mix(c, rgb(10.,82.,136.), smoothstep(.48,.30,big)*.55*smoothstep(160.,20.,z));
  // Small waves: a lit face and a darker back, brushed sideways, always about the same size on the picture
  vec2 r = w*vec2(.55,1.7) + (vec2(fb(w*.5 + t*.06), fb(w*.5+4. - t*.05))-.5)*1.3; float a = fb(r + vec2(t*.10,-t*.05)), b = fb(r*2.3 + vec2(-t*.16, t*.08));
  c *= 1. + (smoothstep(.40,.62,a)-.5)*.13*near + (smoothstep(.42,.60,b)-.5)*.07*near;
  vec2 br = vec2((n.x*asp + shift/half_.y)*13. + trip.x*.35, lz*21. + trip.y*.4); br.x += (fb(br*.23 + t*.05)-.5)*5.; br.y += (ns(br*vec2(.35,.5))-.5)*1.3; float s1 = ns(br*vec2(.55,1.6) + vec2(t*.22,-t*.12)), s2 = ns(br*vec2(1.3,3.1) + vec2(-t*.30,t*.10) + 9.); float str = s1*.62 + s2*.38;
  c = mix(c, mix(rgb(120.,206.,224.), c*1.25, .35), smoothstep(.66,.74,str)*.42*smoothstep(500.,60.,z)); c = mix(c, c*vec3(.72,.84,.92), smoothstep(.34,.25,str)*.42*smoothstep(400.,40.,z));
  // The shore: shallows, a wet dark edge, then foam that comes and goes
  vec2 sk = vec2((x+36.)/72., (z-6.)/72.); float sd = 8.; if(there > .5 && sk.x > 0. && sk.x < 1. && sk.y < 1.) sd = mix(texture2D(shore, sk).r*8., 8., smoothstep(.9,1.,max(abs(sk.x*2.-1.), sk.y)));
  float sn = fb(w*.9 + t*.07), sm = fb(vec2(x,z)*2.2 - t*.05); c = mix(c, rgb(64.,176.,178.), exp(-max(sd-.2,0.)/1.7)*.62); c = mix(c, c*vec3(.55,.66,.74), exp(-sd/.35)*.5);
  float lapd = sd - .10 - sn*.42 - .16*sin(t*.55 + fb(vec2(x,z)*.25)*9.); float ring_ = smoothstep(.05,-.05,lapd + (sm-.5)*.3); float wave = smoothstep(.10,.0,abs(sd - .95 - sn*.9 - .3*sin(t*.4+sn*5.))) * smoothstep(.46,.60,sm)*.55; vec2 so = lace(vec2(x,z)*vec2(1.5,2.1) + (sn-.5)*1.4); float shoreFoam = max(ring_*(1.-smoothstep(.10,.26,so.x)*.7), wave*smoothstep(.24,.06,so.x));
  // Around the raft
  vec2 q = spin(vec2(x,z) - at, yaw)/SIZE; vec2 hull = abs(q) - vec2(2.35,1.35); float box = length(max(hull,0.)) + min(max(hull.x,hull.y),0.);
  float back = max(-q.x - 1.9, 0.), reach = 5. + speed*7., age = back/reach; vec2 fw = spin(w, yaw); float wn = fb(fw*.9 + t*.10)-.5, wf = fb(fw*3.1 - t*.12)-.5;
  c = mix(c, rgb(6.,64.,104.), smoothstep(.75,-.25, length(max(abs(q - vec2(.15,-.30)) - vec2(2.2,1.3),0.)))*.55);
  float arm = abs(abs(q.y + wn*.5) - (1.30 + back*.34)), armW = .13 + back*.05; float inside = smoothstep(.25,-.35, abs(q.y) - (1.30 + back*.34) + wn*.8)*step(.001,back);
  vec2 lc = lace(fw*vec2(.95,1.45) + vec2(wn,wf)*1.1); float thin = mix(.20,.05,clamp(age,0.,1.));
  float net = smoothstep(thin,thin*.35,lc.x)*inside*(1.-smoothstep(.45,1.,age + wn*.5)); net *= smoothstep(-.18,.10, wf + .16 - age*.25);
  float edges = smoothstep(armW,armW*.35, arm + wf*.30)*step(.001,back)*(1.-smoothstep(.35,.95,age + wn*.7));
  float skirt = smoothstep(.02,-.05, box - .13 - wn*.35 - wf*.22), bow = smoothstep(.05,-.05, abs(length((q - vec2(1.75,-.1))*vec2(1.,.62)) - 1.02 - wn*.4) - .09 - wf*.22)*smoothstep(1.7,2.3,q.x);
  float churn = inside*exp(-back*.9)*smoothstep(-.12,.12,wf + .05); float foamA = clamp(max(max(net*.58,edges*.8), max(max(skirt,bow),churn)),0.,1.);
  vec3 white = rgb(248.,250.,244.), pale = rgb(190.,228.,232.); c = mix(c, rgb(72.,190.,200.), max(inside*(1.-smoothstep(.2,1.,age))*.55, smoothstep(.7,.0,box)*.5));
  c = mix(c, mix(pale, white, smoothstep(-.16,.06,wf)), foamA); float covered = max(shoreFoam, foamA);
  c = mix(c, mix(pale, white, smoothstep(.4,.7,sm)), shoreFoam);
  c *= mul*mix(1.,.80,night); c = mix(c, mix(mid,hor,.72), smoothstep(16.,380.,z)*.66*(1.-covered)); c = mix(c, mix(mid,hor,.5), .10*near*(1.-covered)*(1.-night*.5));
  if(there > .5){ vec2 wob = (vec2(ns(vec2(x*1.1, z*1.7) + vec2(t*.3,-t*.5)), ns(vec2(x*.9+7., z*2.3) - vec2(t*.2,t*.6)))-.5)*vec2(.010,.022)*(.5 + 9./z) + vec2(sin(z*3.1-t*1.4)*.0012,0.); vec2 k = vec2((n.x*half_.x + shift - view.x)/view.y*.5+.5, v.y) + wob; k.y = min(k.y, (hz+1.)*.5-.002); vec4 rc = texture2D(col,k), rd = texture2D(dir,k); float ra = clamp(rc.a*2.,0.,1.)*smoothstep(.80,.62,rc.a); /* a thing itself is not its own reflection */ vec3 rr = lit(rc,rd,L,mul,mix(hor,mid,.45),sunC,night); ra *= 1.-smoothstep(.42,.85,rd.z)*.85; float glow = rd.a*night; float fres = mix(.42,.66,smoothstep(10.,60.,z)); c = mix(c, mix(rr*vec3(.80,.94,1.0), rr, glow), ra*fres*(1.-covered)*(.72+.28*smoothstep(.35,.6,b))); }
  // The raft and its travelers, mirrored and drawn out by the ripples
  vec2 mw = (vec2(ns(vec2(x*1.5, z*5.) + vec2(t*.35,-t*.6)), ns(vec2(x*1.1+7., z*3.6) - vec2(t*.25,t*.5)))-.5)*vec2(.018,.026) + vec2(sin(z*11.-t*1.7)*.0016,0.); vec4 me = texture2D(self, v + mw)*.5 + texture2D(self, v + mw*1.5 + vec2(.0016,.003))*.25 + texture2D(self, v + mw*.6 - vec2(.0016,.003))*.25; me *= .78 + .22*smoothstep(.35,.6,b); c = mix(c, me.rgb/max(me.a,.01)*vec3(.70,.86,.94), me.a*.66*(1.-covered*.8));
  { float hb = exp(-drop*15.), wisp = fb(vec2(n.x*asp*3.+shift*4.+t*.006, drop*26.)); vec2 sp_ = vec2(n.x*asp*.5+shift/(2.*half_.y),0.) - sun*vec2(min(asp,1.6)*.5,skyTall); c = mix(c, haze() + sunC*exp(-length(sp_)*3.4)*.24*(1.-night), clamp(hb*(.88+.5*(wisp-.5)*smoothstep(0.,.04,drop)),0.,1.)); }
  // The lantern on the raft: a warm pool on the water around it, and its own light drawn out toward us in broken strokes
  if(lampS.z > .01){ float d2 = dot(vec2(x,z)-lamp.xy, vec2(x,z)-lamp.xy), pool = 1./(1.+d2*.20), rip = smoothstep(.36,.66, ns(vec2(x*1.7 + t*.25, z*6.5 - t*.5))*.6 + ns(vec2(x*3.4 - t*.3, z*13. + t*.4))*.4); c += (c*.9 + vec3(.035))*vec3(1.5,.82,.36)*pool*(.30+.85*rip)*lampS.z*.62;
    float dx = (n.x - lampS.x)*asp + (rip-.5)*.05, dy = n.y - lampS.y, wide = .045 + max(-dy,0.)*.12; c += vec3(1.,.60,.26)*exp(-dx*dx/(wide*wide))*(dy > 0. ? exp(-dy*dy*60.) : exp(dy*2.6))*(.10+.90*rip)*lampS.z*.62*(1.-covered*.4); }
  // The path of light under the sun or the moon
  float dp = drop*.5, ss = min(asp,1.6)*.5; vec2 who = night > .5 ? moon : sun; float low = 1.-smoothstep(.1,.8,who.y), X = n.x*asp*.5 - who.x*ss + shift/(2.*half_.y); float lane = exp(-pow(X/(.03+dp*.34+.03*low),2.)); float glit = glints(n.x*asp + shift/half_.y, dp, 0., lane)*.8 + glints(n.x*asp + shift/half_.y + .37, dp, 17., lane*.85)*.7; vec3 gc = night > .5 ? vec3(.62,.72,.86)*(.25+.75*(.5-.5*cos(phase*6.2832))) : mix(sunC,vec3(1.),.35); c += gc*lane*(glit + .13)*(1.-me.a*.75)*(.45+.5*low)*smoothstep(-.03,.06,who.y)*(1.-covered*.7)*mix(1., smoothstep(0.,1.,1.-(there > .5 ? clamp(texture2D(col, vec2((n.x*half_.x + shift - view.x)/view.y*.5+.5, v.y)).a*2.,0.,1.) : 0.)), .85);
  gl_FragColor = vec4(c, 1.);
}`;
export const makeSea = (gl) => program(gl, FULL, FRAG);
