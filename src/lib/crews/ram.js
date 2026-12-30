// The other travelers: an old ram who rows, a small red panda with a map, and a paper kite in the shape of a fish.
const shapes = `
// The rower: an old ram in a long faded coat. Grips are where its two paws hold the oar.
const vec3 LOW = vec3(.03,.555,-.36), HIGH = vec3(.33,.82,-.36);
const float TURN = .50, LOOK = .86; const vec3 TH = vec3(.20,1.115,-.10);
void ram(inout vec2 o, vec3 p){
  vec3 q = face(p,TURN), l = vec3(q.xy,abs(q.z)); float a = atan(q.z,q.x);
  U(o, ell(l-vec3(.09,.05,.115), vec3(.145,.062,.085)), 21.);
  float y = clamp((.86-q.y)/.72,0.,1.), hem = .125 + .012*sin(a*5.+1.); vec2 c = q.xz*vec2(1.,.96) - vec2(-.02+.05*(1.-y),0.);
  float b = max((length(c) - mix(.13,.285,pow(y,.62)) - .010*y*sin(a*9.+sin(q.y*7.)))*.72, max(hem-q.y, q.y-.90)*.8);
  U(o, b, 22.); U(o, length(vec2(length(q.xz-vec2(.055,0.))-.118, (q.y-.875+q.x*.25)*.75))-.040, 22.6);
  vec3 n0 = vec3(.02,.82,-.02), h = face(p-TH,LOOK), k = vec3(h.xy,abs(h.z)); float fz = (n3(h*36.)-.5)*.009, n = cap(p, n0, TH-vec3(.05,.05,-.03), .100,.095);
  n = sm(n, ell(h-vec3(.0,.01,0.), vec3(.125,.125,.112)), .05); n = sm(n, cap(h, vec3(.04,.0,0.), vec3(.185,-.070,0.), .092,.056), .05); U(o, n-fz*.5, 23.);
  vec4 w1 = tuft(h*15.); U(o, (min(ell(h-vec3(-.045,.090,0.), vec3(.125,.080,.118)), min(ell(h-vec3(-.07,-.02,0.), vec3(.105,.135,.125)), cap(p, n0, TH-vec3(.09,.05,-.03), .125,.120))) - (.34-dot(w1.xyz,w1.xyz))*.045)*.75, 23.2); U(o, (cap(h, vec3(.120,-.115,0.), vec3(.085,-.255,0.), .042,.010)-fz)*.8, 23.2);
  float horn = 1e3; vec3 was = vec3(.030,.115,.070); for(int i=1;i<10;i++){ float g = float(i)/9., an = 1.15+g*5.0, R = mix(.088,.066,g); vec3 now = vec3(-.045+cos(an)*R, .035+sin(an)*R, .100+.070*g); horn = sm(horn, cap(k, was, now, mix(.046,.013,g-.111), mix(.046,.013,g)), .012); was = now; } U(o, (horn-.0025*sin(atan(k.y-.035,k.x+.045)*26.))*.8, 23.6); vec3 e = k-vec3(-.005,-.055,.165); e.yz = mat2(.8,.6,-.6,.8)*e.yz; U(o, ell(e, vec3(.030,.022,.060)), 23.);
  U(o, ell(k-vec3(.232,-.060,.018), vec3(.012,.007,.010)), 4.); eyes(o, h, vec3(.100,.026,.082), vec3(.019,.025,.020)); if(shut < .5) U(o, ell(k-vec3(.092,.055,.080), vec3(.030,.011,.028)), 23.1);
  vec3 near = vec3(-.07,.76,-.20), elbow = vec3(-.12,.585,-.33); float w = cap(p, near, elbow, .098,.082); w = sm(w, cap(p, elbow, LOW-vec3(.055,.0,-.02), .082,.076), .05); U(o, w - .004*sin(p.x*50.+p.y*36.), 22.2);
  vec3 off = vec3(.17,.77,.08), bend_ = vec3(.31,.67,-.16); w = cap(p, off, bend_, .092,.080); w = sm(w, cap(p, bend_, HIGH-vec3(.0,.045,-.05), .080,.072), .05); U(o, w - .004*sin(p.x*50.+p.y*36.), 22.2); }
// Its paws are drawn once more over the oar, so that they close around it.
void hands(inout vec2 o, vec3 p){ for(int i=0;i<2;i++){ vec3 h = p - (i == 0 ? LOW : HIGH), k = h; float d = ell(h-vec3(-.005,-.005,-.03), vec3(.064,.058,.050)); for(int j=0;j<3;j++){ float f = float(j)-1.; d = sm(d, ell(h-vec3(f*.030+.012,.030+f*.020,-.055), vec3(.017,.030,.022)), .014); } U(o, d, 21.); } }
void oar(inout vec2 o, vec3 p){ // lies along x, the viewer sees it turned; its middle is the lower paw
  U(o, cap(p, vec3(.60,0.,0.), vec3(-1.45,0.,0.), .024,.027), 29.); U(o, cap(p, vec3(.595,0.,0.), vec3(.55,0.,0.), .036,.034), 29.); float w = .092*smoothstep(-1.30,-1.52,p.x)*(1.-.18*smoothstep(-1.8,-2.02,p.x));
  U(o, (length(max(vec3(abs(p.x+1.66)-.33, abs(p.y)-max(w-.02,.004), abs(p.z)-.006),0.))-.018)*.7, 29.); U(o, max(length(p.yz)-.034-.004*sin(p.x*260.), abs(p.x+1.29)-.055)*.8, 29.6); }
// The passenger: a small red panda in a rain cape.
const float PT = .86; const vec3 PH = vec3(.03,.855,-.03);
vec3 chart(vec3 p, float up){ if(up > .5){ vec3 q = face(p-vec3(.05,1.42,-.05),-.10); return vec3(q.x, -q.y, -q.z); } vec3 q = face(p,PT)-vec3(.335,.335,0.); return vec3(q.z, dot(q.xy,vec2(.62,-.785)), dot(q.xy,vec2(.785,.62))); }
void sheet(inout vec2 o, vec3 m){ float f = abs(fract(m.x/.25+.5)-.5)*2.; m.z += (f-.5)*.036; m.z -= m.x*m.x*.35; U(o, (length(max(abs(m)-vec3(.245,.160,.001),0.))-.005)*.75, 27.); }
void pandaHead(inout vec2 o, vec3 h){ vec3 l = vec3(h.xy,abs(h.z)); float d = ell(h, vec3(.192,.166,.212)); d = sm(d, ell(l-vec3(.045,-.050,.125), vec3(.115,.085,.095)), .05); d = sm(d, ell(h-vec3(.165,-.058,0.), vec3(.078,.052,.074)), .035); d -= (n3(h*34.)-.5)*.009;
  vec3 e = l-vec3(-.02,.150,.150); e.yz = mat2(.88,.475,-.475,.88)*e.yz; float ear = ell(e, vec3(.046,.098,.070)); U(o, d, 25.); U(o, ear-(n3(h*40.)-.5)*.010, 25.9); U(o, ell(h-vec3(.240,-.036,0.), vec3(.021,.018,.028)), 4.); eyes(o, h, vec3(.158,.012,.092), vec3(.023,.031,.027)); }
float cape(vec3 q, float top, float low, float R){ float a = atan(q.z,q.x), y = clamp((top-q.y)/(top-low),0.,1.); return max((length(q.xz) - mix(.115,R,pow(y,.66)) - .013*y*sin(a*8.+1.+sin(q.y*6.)*.7))*.70, max(low + .016*sin(a*8.+2.) - q.y, q.y-top-.02)*.8); }
void hood(inout vec2 o, vec3 q){ float a = atan(q.z,q.x); U(o, (length(vec2(length(q.xz)-.128, q.y*.85+.012*sin(a*3.)))-.046)*.9, 26.5); U(o, ell(q-vec3(-.165,-.035,0.), vec3(.085,.115,.150))*.9, 26.5); }
float brush_(vec3 p, vec3 a, vec3 b, vec3 c, float r){ float d = cap(p,a,b,r*.82,r); d = sm(d, cap(p,b,c,r,r*.66), .06); return (d - (n3(p*30.)-.5)*.015)*.9; }
void panda(inout vec2 o, vec3 p, float up){
  vec3 q = face(p,PT), l = vec3(q.xy,abs(q.z)); float lift = up*.12;
  U(o, brush_(p, vec3(-.18,.11,.10), vec3(-.45,.17,.06), vec3(-.60,.56,.04), .118), 25.6);
  U(o, cape(q-vec3(0.,lift,0.), .70, .075, .305), 26.); hood(o, q-vec3(0.,.690+lift,0.));
  if(up > .5){ U(o, cap(l, vec3(0.,.24,.10), vec3(.03,.05,.105), .072,.062), 25.3); U(o, ell(l-vec3(.075,.045,.11), vec3(.095,.045,.058)), 25.3); vec3 c = vec3(.05,1.42,-.05); for(int i=0;i<2;i++){ float s = i == 0 ? -1. : 1.; vec3 a = vec3(s*.15,.66,-.04), b = vec3(s*.27,.90,-.08), t = c+vec3(s*.215,-.145,-.03); U(o, cap(p, a, b, .082,.066), 26.2); float d = cap(p, b, t, .050,.044); U(o, sm(d, ell(p-t, vec3(.054,.052,.046)), .03), 25.3); } }
  else { U(o, ell(l-vec3(.300,.052,.125), vec3(.110,.052,.066)), 25.3); U(o, sm(cap(l, vec3(.17,.42,.215), vec3(.29,.305,.262), .056,.046), ell(l-vec3(.300,.300,.255), vec3(.046,.042,.044)), .03), 25.3); }
  sheet(o, chart(p,up)); pandaHead(o, face(p-PH-vec3(0.,lift,0.),PT)); }
const vec3 DH = vec3(.27,.185,-.08); const float DT = 1.05;
void doze(inout vec2 o, vec3 p){ float a = atan(p.z,p.x+.1); vec3 b = p-vec3(-.10,.10,.04); U(o, max(ell(b, vec3(.385,.255,.275)) - .010*sin(a*9.+p.y*9.), .012-p.y)*.75, 26.); hood(o, (p-vec3(.12,.18,.0)).yxz*vec3(1.,-1.,1.)); U(o, brush_(p, vec3(-.44,.105,-.06), vec3(-.16,.10,-.30), vec3(.20,.085,-.33), .104), 25.6);
  pandaHead(o, face(p-DH,DT)); U(o, ell(p-vec3(.40,.040,-.24), vec3(.090,.040,.050)), 25.3); vec3 m = p-vec3(.50,.018,-.02); m = face(m,.35); U(o, box(m, vec3(.075,.012,.115))-.004, 27.5); }
// The follower: a paper kite in the shape of a fish, bamboo ribs under thin paper. Its rope ends where the two bridle strings meet.
void kite(inout vec2 o, vec3 p){ vec3 q = face(p-vec3(0.,.30,0.),.22); float x = q.x;
  float rib = .005*smoothstep(.10,.0,abs(fract(x/.17+.38)-.5)), body = ell(q-vec3(.12,0.,0.), vec3(.50,.232,.088)); body = sm(body, ell(q-vec3(-.22,0.,0.), vec3(.26,.105,.045)), .06); U(o, body*.8 - rib, 28.);
  float w = .035*sin(x*9.+1.), sheet_ = abs(q.z-w*smoothstep(-.35,-.85,x))-.005;
  float t = -x-.36, half_ = .045+.30*smoothstep(.0,.55,t)*(.75+.25*t), notch = t-.36-.62*abs(q.y)-.04*sin(abs(q.y)*30.); U(o, max(sheet_, max(max(abs(q.y)-half_, notch), -t))*.55, 28.4);
  float s = x-.10, top = q.y-.17; U(o, max(sheet_, max(max(-top, top-.17+.9*pow(abs(s+.06),1.4)-.012*sin(s*50.)), abs(s)-.25))*.55, 28.4); vec2 f = vec2(x-.06+(q.y+.17)*.5, -q.y-.16); U(o, max(sheet_, max(max(-f.y, f.y-.12+.7*abs(f.x)), abs(f.x)-.16))*.55, 28.4);
  vec3 g = q-vec3(.22,-.055,-.075); g.yz = mat2(.90,.436,-.436,.90)*g.yz; g.x += .02; U(o, max(abs(g.z+.02)-.005, max(length(vec2((g.x+.10)*.75,g.y))-.092, g.x-.02))*.7, 28.4);
  U(o, cap(q, vec3(.36,-.13,0.), vec3(.50,-.36,0.), .0065,.0065), 28.8); U(o, cap(q, vec3(.02,-.21,0.), vec3(.50,-.36,0.), .0065,.0065), 28.8); U(o, length(q-vec3(.50,-.36,0.))-.017, 28.8); }
vec2 map(vec3 p){ vec2 o = vec2(1e3,0.); if(who < .5) ram(o,p); else if(who < 1.5) panda(o,p,0.); else if(who < 2.5) panda(o,p,1.); else if(who < 3.5) doze(o,p); else if(who < 5.5) kite(o,p); else if(who < 8.5) oar(o,p); else hands(o,p); return o; }
#define MINE(m) (m > 20.)
#define SOFT(m) false
vec3 own(float m, vec3 p, vec3 n, float a, float b, float c){ vec3 k;
    if(m < 22.){
      k = mix(rgb(96.,84.,78.), rgb(122.,106.,96.), a);
    }
    else if(m < 23.){ vec3 q = face(p,TURN); k = mix(rgb(88.,98.,128.), rgb(124.,134.,158.), smoothstep(.28,.70,a*.7+b*.3)); k = mix(k, rgb(150.,160.,178.), smoothstep(.30,.13,q.y)*.42*b*step(m,22.1)); if(m > 22.4) k = mix(k, rgb(146.,152.,164.), .5);
      if(m < 22.1 && q.x > 0.){ k = mix(k, rgb(60.,70.,102.), smoothstep(.010,.004,abs(q.z+.035))*.8); vec2 w = vec2(q.z+.035, (fract(q.y/.15+.1)-.5)*.15); if(q.y > .28) k = mix(k, rgb(196.,164.,116.), smoothstep(.024,.018,length(w*vec2(.62,1.4)))); }
      if(m < 22.1 && q.z < 0.){ vec2 w = vec2(q.x+.01+(q.y-.29)*.12, q.y-.29); float d = max(abs(w.x)-.062,abs(w.y)-.055); k = mix(k, mix(rgb(176.,150.,108.), rgb(196.,172.,128.), b), smoothstep(.004,-.002,d)); k = mix(k, rgb(226.,214.,184.), smoothstep(.006,.003,abs(d+.012))*step(.5,fract((w.x+w.y)*34.))); } }
    else if(m < 24.){ vec3 h = face(p-TH,LOOK), l = vec3(h.xy,abs(h.z)); float j = (c-.5)*.016;
      k = mix(rgb(150.,130.,114.), rgb(182.,162.,142.), smoothstep(.3,.7,a*.6+c*.4)); k = mix(k, rgb(112.,96.,90.), smoothstep(.12,.21,h.x)*.55); if(m > 23.15){ vec4 w = tuft(h*15.); k = mix(rgb(206.,194.,172.), rgb(242.,234.,216.), smoothstep(-.35,.45,w.y+.3*(b-.5))); } if(m > 23.5) k = mix(rgb(142.,116.,88.), rgb(190.,164.,126.), b);
      if(m < 23.05) k = mix(k, rgb(86.,70.,66.), smoothstep(.007,.003,abs(h.y+.094-.9*pow(max(0.,.20-h.x),2.)*3.))*step(.115,h.x)*.8);
      if(m > 23.05 && m < 23.15) k *= .92; }
    else if(m < 26.){ vec3 rust = mix(rgb(156.,92.,66.), rgb(186.,120.,86.), smoothstep(.32,.68,a*.6+c*.4)), cream = mix(rgb(230.,214.,188.), rgb(244.,232.,210.), b), dark = mix(rgb(70.,50.,46.), rgb(92.,66.,56.), a); bool nap = who > 2.5; float up = step(1.5,who)*(nap ? 0. : 1.); vec3 h = nap ? face(p-DH,DT) : face(p-PH-vec3(0.,up*.12,0.),PT), l = vec3(h.xy,abs(h.z)); k = rust;
      if(m < 25.2){ float j = (c-.5)*.016, muz = smoothstep(.012,-.010, length((l-vec3(.20,-.062,.0))/vec3(1.2,.92,1.))-.088+j), chk = smoothstep(.012,-.012, length((l-vec3(.075,-.045,.200))/vec3(1.25,.90,1.))-.066+j), brow = smoothstep(.010,-.010, length((l-vec3(.140,.082,.082))/vec3(1.,.62,1.))-.036+j); k = mix(k, rgb(128.,66.,48.), smoothstep(.05,.0,abs(l.z-.108-(.0-l.y)*.30))*smoothstep(.02,-.02,l.y)*step(.06,l.x)*.55); k = mix(k, cream, max(muz,max(chk,brow))); k = mix(k, dark, smoothstep(-.105,-.135,h.y)*.8); float lip = abs(length(vec2(h.y+.058,l.z-.026))-.026); k = mix(k, dark, smoothstep(.006,.002,lip)*step(h.y,-.060)*step(.18,h.x)*.8); }
      else if(m < 25.5) k = dark; else if(m < 25.8){ float r = nap ? atan(p.x+.10,-p.z+.10)*1.75 : length(p.xy-vec2(-.18,.05))*7.6; k = mix(rust, mix(rgb(222.,176.,128.), cream, .75), smoothstep(-.25,.25,sin(r*3.1416+(c-.5)*.9))); float tip = nap ? smoothstep(.12,.18,p.x) : smoothstep(.52,.57,p.y); k = mix(k, dark, tip); }
      else { float in_ = length(vec2(l.y-.158, l.z-.160)*vec2(.85,1.)); k = mix(dark, cream, smoothstep(.030,.044,in_+(c-.5)*.012)); if(h.x < -.022) k = mix(k, rust, .8); } }
    else if(m < 27.){ k = mix(rgb(182.,142.,68.), rgb(210.,172.,94.), smoothstep(.28,.70,a*.7+b*.3)); if(m > 26.4) k = mix(k, rgb(170.,124.,54.), .5); float low = who > 2.5 ? .03 : .085+step(1.5,who)*.12; k = mix(k, rgb(150.,108.,50.), smoothstep(.008,.003,abs(p.y-low-.040))*.5*step(m,26.1)); }
    else if(m < 28.){ k = mix(rgb(226.,214.,184.), rgb(242.,234.,210.), b); if(m < 27.3){ vec3 g = chart(p, step(1.5,who)); float land = f3(vec3(g.xy*9.,3.)); k = mix(k, rgb(152.,182.,184.), smoothstep(.49,.52,land)*.8); k = mix(k, rgb(168.,172.,122.), smoothstep(.40,.37,land)*.75); float path = abs(g.y-.045*sin(g.x*17.)-.01); k = mix(k, rgb(172.,82.,62.), smoothstep(.010,.006,path)*step(.35,fract(g.x*19.))*step(abs(g.x),.19)); k = mix(k, rgb(172.,82.,62.), smoothstep(.020,.014,length(g.xy-vec2(.19,-.01)))); k *= 1.-.16*smoothstep(.008,.0,abs(abs(fract(g.x/.125+.5)-.5)*.125)); k = mix(k, rgb(238.,228.,202.), smoothstep(.134,.142,abs(g.y))); } else k = mix(k, rgb(172.,82.,62.), smoothstep(.02,.01,abs(p.x-.50))*.5); }
    else if(m < 29.){ vec3 q = face(p-vec3(0.,.30,0.),.22); vec3 cream = mix(rgb(232.,220.,194.), rgb(246.,238.,218.), b), red = mix(rgb(176.,92.,82.), rgb(202.,122.,104.), smoothstep(.3,.7,a)), teal = mix(rgb(96.,132.,130.), rgb(128.,158.,150.), a);
      if(m < 28.2){ k = cream; k = mix(k, red, smoothstep(.02,.07, q.y - .015 + (a-.5)*.05)*step(q.x,.335)); float col = q.x*9., row = q.y*9.; vec2 g = vec2(fract(col)-.5, fract(row+.5*mod(floor(col),2.))-.5); float arc = abs(length(g-vec2(.45,0.))-.62); k = mix(k, mix(k,rgb(120.,70.,66.),.55), smoothstep(.10,.04,arc)*step(q.x,.25)*step(-.36,q.x)*.55); k = mix(k, teal, smoothstep(.012,.006,abs(q.x-.335-.10*q.y*q.y*6.)-.010)); k *= 1.-.13*smoothstep(.014,.004,abs(fract(q.x/.17+.38)-.5)*.17);
        vec2 e = vec2(q.x-.455, q.y-.035); if(q.z < 0.){ if(shut < .5){ k = mix(k, rgb(250.,246.,232.), smoothstep(.050,.046,length(e))); k = mix(k, rgb(52.,46.,54.), smoothstep(.030,.026,length(e-vec2(.004,0.)))); k = mix(k, vec3(1.1), smoothstep(.010,.007,length(e-vec2(.013,.012)))); } else k = mix(k, rgb(72.,58.,60.), smoothstep(.0085,.004,abs(length(e-vec2(0.,.022))-.040))*step(e.y,.004)); k = mix(k, rgb(120.,70.,66.), smoothstep(.007,.003,abs(length(q.xy-vec2(.565,-.015))-.045))*step(q.y,-.040)*.8); } }
      else if(m < 28.6){ float ray = q.x < -.28 ? atan(q.y,-q.x-.18)*16. : (q.x+q.y*.5)*26.; k = mix(red, cream, smoothstep(.35,.42,abs(fract(ray*.5)-.5))*.55); k = mix(k, teal, smoothstep(-.62,-.66,q.x+.25*abs(q.y))*.9); k *= .94+.1*b; } else k = rgb(150.,122.,84.); }
    else { k = mix(rgb(146.,104.,72.), rgb(188.,144.,102.), n3(p*vec3(5.,60.,60.))*.7+a*.3); k = mix(k, rgb(112.,82.,64.), smoothstep(-1.72,-1.95,p.x+(a-.5)*.1)*.6); if(m > 29.4) k = rgb(196.,170.,122.); } 
  return k; }`;
const R = [-0.62, -0.14, 0.62, 1.34], N = [-0.86, -0.24, 0.66, 1.18], K = [-1.12, -0.18, 0.74, 0.76];
// name: [which, eyes shut, frame, size]
const list = { rower: [0, 0, R, 1024], rowerShut: [0, 1, R, 1024], oar: [8, 0, [-2.08, -0.16, 0.7, 0.16], [2048, 256]], hands: [9, 0, R, 1024], sit: [1, 0, N, 1024], sitShut: [1, 1, N, 1024], stand: [2, 0, [-0.86, -0.16, 0.66, 1.7], 1024], asleep: [3, 1, [-0.68, -0.28, 0.72, 0.62], 512], follower: [5, 0, K, 1024], followerShut: [5, 1, K, 1024] };
// follow: where the follower floats behind the raft (wide and tall screens), its size, and where the rope is tied to it
export default { shapes, list, oar: true, follow: { wide: [-3.2, 1.95], tall: [-1.5, 2.75], size: 1.12, tie: [0.488, -0.104] } };
