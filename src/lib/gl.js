// Small helpers for WebGL, and the noise every painted surface shares.
export const NOISE = `precision highp float;
float h1(vec2 p){ p = mod(p, 289.); p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h2(vec2 p){ float n = h1(p); return vec2(n, h1(p + n + 3.1)); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
float fb(vec2 p){ return ns(p)*.53 + ns(p*2.03+7.)*.28 + ns(p*4.1+3.)*.13 + ns(p*8.3+1.)*.06; }
vec3 rgb(float r, float g, float b){ return vec3(r,g,b)/255.; }
`;
export function program(gl, vert, frag) {
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vert)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, NOISE + frag)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const at = {}; return { p, u: (n) => (at[n] ??= gl.getUniformLocation(p, n)) };
}
export const FULL = 'attribute vec2 a; varying vec2 v; void main(){ v = a*.5+.5; gl_Position = vec4(a, 0., 1.); }';
