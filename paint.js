import * as T from "./vendor/three.module.min.js";
export { T };
export const { sin, cos, PI, abs, pow, sqrt, atan2, exp, min, max } = Math,
  TAU = 2 * PI;
export const mix = (a, b, t) => a + (b - a) * t;
export const lerp = (a, b, t) => a.map((x, i) => mix(x, b[i], t));
export const clamp = (x) => min(1, max(0, x));
export const rgb = (c) => [c >> 16, (c >> 8) & 255, c & 255];
export function blend(a, b, t) {
  const [r, g, l] = lerp(rgb(a), rgb(b), clamp(t));
  return (r << 16) | (g << 8) | l;
}
export function curve(p) {
  const c = new T.CatmullRomCurve3(p.map((v) => new T.Vector3(...v)));
  return (t) => c.getPoint(clamp(t)).toArray();
}
// Closed, tapered paint lozenge. Each ring is bent along its individual spine in the vertex shader.
function brushGeometry() {
  const g = new T.InstancedBufferGeometry(),
    p = [],
    ix = [];
  for (let i = 0; i <= 4; i++)
    for (let j = 0; j < 6; j++) {
      const a = (TAU * j) / 6,
        k = i * 6 + j,
        l = i * 6 + ((j + 1) % 6);
      p.push(i / 2 - 1, cos(a), sin(a));
      // At either end one triangle collapses onto the tip. Do not submit it.
      if (i > 0 && i < 4) ix.push(k, l, k + 6);
      if (i < 3) ix.push(l, l + 6, k + 6);
    }
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setIndex(ix);
  return g;
}
const vertexShader = `
 attribute vec3 center, axis, flank, pigment;
 attribute vec2 relief;
 varying vec3 col,uvw;
 varying float shade,dist,seed;
 void main(){
   vec3 normalDir=normalize(cross(axis,flank));
   float t=position.x, f=1.-t*t;
   seed=fract(dot(center,vec3(3.1,7.17,32.11)));
   float taper=pow(max(0.,f),.42)*(1.+t*(seed-.5)*.48);
   float ridges=1.+.13*sin(seed*172.+position.y*23.+t*4.);
   vec3 point=center+axis*t+flank*(position.y*taper*ridges+relief.y*f)
     +normalDir*relief.x*(position.z*taper+.14*f);
   vec3 norm=normalize(normalDir*position.z+normalize(flank)*position.y*.65+normalize(axis)*t*.36);
   vec4 mv=viewMatrix*vec4(point,1.);
   shade=dot(norm,vec3(-.44,.81,.39));
   uvw=vec3(t,position.y*taper,position.z);col=pigment;dist=-mv.z;
   gl_Position=projectionMatrix*mv;
 }`;
const fragmentShader = `
 varying vec3 col,uvw;
 varying float shade,dist,seed;
 uniform vec3 haze;
 uniform vec2 range;
 uniform float tooth;
 void main(){
   float h=uvw.y+.031*sin(uvw.x*6.+seed*26.)+.035*uvw.x;
   float groove=.56*sin(53.*h+seed*33.)+.27*cos(111.*h)+.17*sin(177.*h+uvw.x*8.);
   groove*=1.-smoothstep(.03,.19,fwidth(h));
   vec3 paint=col*(.94+tooth*(.19*shade+.115*groove))+.055*tooth*pow(max(shade,0.),5.);
   gl_FragColor=vec4(mix(paint,haze,smoothstep(range.x,range.y,dist)),1.);
 }`;
export function atelier(seed, sky, fog, start, end, tooth = 1) {
  const scene = new T.Scene();
  scene.background = new T.Color(sky);
  scene.fog = new T.Fog(fog, start, end);
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const r = (a = 0, b = 1) => mix(a, b, rand()),
    j = (a) => r(-a, a),
    pick = (a) => a[Math.floor(rand() * a.length)];
  const data = [];
  function dab(x, y, z, dx, dy, dz, w, c, thick, bend = 0, flat = false) {
    let a, b, d;
    if (flat) {
      a = -dz;
      b = 0;
      d = dx;
    } else {
      a = -dy;
      b = dx;
      d = 0;
    }
    const s = (0.5 * w) / (Math.hypot(a, b, d) || 1);
    if (!a && !b && !d) {
      a = 1;
    }
    const f = r(0.89, 1.1) / 255;
    data.push(
      x,
      y,
      z,
      dx * 0.5,
      dy * 0.5,
      dz * 0.5,
      a * s,
      b * s,
      d * s,
      (c >> 16) * f,
      ((c >> 8) & 255) * f,
      (c & 255) * f,
      (thick ?? w * 0.38) * 0.5,
      bend,
    );
  }
  function pen(x, y, z, len, w, a, c, thick, bend = j(0.34)) {
    dab(x, y, z, len * cos(a), len * sin(a), 0, w, c, thick, bend);
  }
  function leaf(x, y, z, len, w, a, c, thick, bend = j(0.3)) {
    dab(x, y, z, len * cos(a), 0, len * sin(a), w, c, thick, bend, true);
  }
  function line(a, b, w, c, thick, bend = 0, flat = false) {
    const [x, y, z] = lerp(a, b, 0.5);
    dab(
      x,
      y,
      z,
      (b[0] - a[0]) * 1.16,
      (b[1] - a[1]) * 1.16,
      (b[2] - a[2]) * 1.16,
      w,
      c,
      thick,
      bend,
      flat,
    );
  }
  function path(fn, n, w, c, d, flat = false) {
    let a = fn(0);
    for (let i = 1; i <= n; i++) {
      const t = i / n,
        b = fn(t);
      line(
        a,
        b,
        typeof w === "function" ? w(t) : w,
        Array.isArray(c) ? pick(c) : c,
        d,
        0,
        flat,
      );
      a = b;
    }
  }
  const mats = new Map();
  function mesh(g, c, x = 0, y = 0, z = 0) {
    if (!mats.has(c))
      mats.set(c, new T.MeshBasicMaterial({ color: c, side: T.DoubleSide }));
    const m = new T.Mesh(g, mats.get(c));
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }
  const cube = new T.BoxGeometry(),
    ball = new T.SphereGeometry(1, 16, 12);
  function box(x, y, z, l, h, w, c) {
    let m = mesh(cube, c, x, y, z);
    m.scale.set(l, h, w);
    return m;
  }
  function oval(x, y, z, l, h, w, c) {
    let m = mesh(ball, c, x, y, z);
    m.scale.set(l, h, w);
    return m;
  }
  function sheet(fn, n, m, c) {
    const p = [],
      ix = [];
    for (let i = 0; i <= m; i++)
      for (let k = 0; k <= n; k++) {
        p.push(...fn(k / n, i / m));
        let a = i * (n + 1) + k;
        if (i * k) ix.push(a, a - 1, a - n - 1, a - 1, a - n - 2, a - n - 1);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setIndex(ix);
    return mesh(g, c);
  }
  // Continue the painted atmosphere behind the opening view. The tangent of
  // each dab follows a latitude, so it has thickness even from the side.
  function surround() {
    const midnight = sky === 0x10285c;
    const palette = midnight
      ? [0x17366b, 0x26518b, 0x225192, 0x19346c, 0x416693]
      : [
          sky,
          blend(fog, sky, 0.75),
          blend(sky, 0xffffff, 0.12),
          blend(sky, fog, 0.43),
        ];
    for (let i = 0; i < 8700; i++) {
      const a = r(0.724, TAU - 0.724),
        h = j(1),
        radius = r(36, 41),
        xy = radius * sqrt(1 - h * h),
        x = xy * sin(a),
        z = 20 - xy * cos(a),
        y = 5 + radius * h,
        s = r(1.5, 5.2),
        swirl = 0.26 * sin(8 * a + 6 * h) + 0.19 * sin(12 * h + a);
      const star = midnight && h > 0 && r() < 0.009;
      dab(
        x,
        y,
        z,
        s * cos(a),
        s * swirl,
        s * sin(a),
        r(0.32, 1.2),
        star ? 0xffda61 : pick(palette),
        0.53,
        j(0.63),
      );
    }
    if (midnight) {
      for (let i = 0; i < 3100; i++) {
        const x = j(29),
          z = r(18, 42),
          y = 0.62 + 0.085 * (z - 18) + 0.36 * cos(0.55 * x + 0.7 * z);
        leaf(
          x,
          y + j(0.12),
          z,
          r(0.6, 2.56),
          r(0.18, 0.65),
          j(0.46),
          pick([0x132949, 0x1f3d47, 0x2e4b5c, 0x385150]),
        );
      }
    }
  }
  function finish() {
    surround();
    const g = brushGeometry(),
      buf = new T.InstancedInterleavedBuffer(new Float32Array(data), 14);
    let o = 0;
    for (const name of ["center", "axis", "flank", "pigment", "relief"]) {
      const size = name === "relief" ? 2 : 3;
      g.setAttribute(name, new T.InterleavedBufferAttribute(buf, size, o));
      o += size;
    }
    g.instanceCount = buf.count;
    scene.userData.count = buf.count;
    const paint = new T.Mesh(
      g,
      new T.ShaderMaterial({
        vertexShader,
        fragmentShader,
        side: T.DoubleSide,
        uniforms: {
          haze: { value: rgb(fog).map((x) => x / 255) },
          range: { value: [start, end] },
          tooth: { value: tooth },
        },
      }),
    );
    paint.frustumCulled = false;
    scene.add(paint);
    return scene;
  }
  return {
    scene,
    r,
    j,
    pick,
    pen,
    leaf,
    dab,
    line,
    path,
    mesh,
    box,
    oval,
    sheet,
    finish,
  };
}
