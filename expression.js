import { air } from "./plein.js";
import {
  atelier,
  curve,
  lerp,
  blend,
  sin,
  cos,
  PI,
  abs,
  TAU,
  pow,
  max,
  min,
  sqrt,
  exp,
  atan2,
} from "./paint.js";
export function scream() {
  const { sky, pen, oval, line, path, sheet, box, figure, r, j, pick, finish } =
    air(611, 0xef7c3d, 0xb17759, 34, 90, 1);
  sky(
    [
      0x65434a, 0xe58037, 0xfdd15b, 0xd33319, 0xf56c27, 0xffb044, 0xba281a,
      0xf57127, 0x693434,
    ],
    2,
  );
  const dark = 0x161e24,
    water = [0x173048, 0x265979, 0x447694, 0x24425d, 0x356484],
    earth = [0x8a4821, 0xbf6b34, 0xd59851, 0x712e1d];
  const coast = (x, t) =>
    5.34 -
    t * 6.4 +
    1.08 * sin(x * 0.31 + t * 6) +
    0.49 * cos(x * 0.58 + 2 * t);
  sheet(
    (u, v) => [u * 58 - 29, coast(u * 58 - 29, v), -12 + v * 19],
    140,
    70,
    0x24405b,
  );
  for (let i = 0; i < 16200; i++) {
    let x = j(22),
      t = r(),
      y = coast(x, t),
      d = coast(x + 0.2, t) - y,
      band = sin(23 * t + sin(0.49 * x));
    let c = pick(
      t < 0.067
        ? [dark, 0x273438, 0x332e2b]
        : band > 0.78
          ? [0xd18b45, 0x92a0a4, 0xcd8444]
          : water,
    );
    pen(
      x,
      y + j(0.12),
      -11.91 + 19 * t,
      r(0.36, 1.93),
      r(0.069, 0.31),
      atan2(d, 0.2),
      c,
      undefined,
      j(0.58),
    );
  }
  for (let i = 0; i < 3800; i++) {
    let t = r(),
      x = 8 + 5 * sin(t * 7) + j(2);
    pen(
      x,
      2 - 4 * t + j(0.7),
      5 + t * 8,
      r(0.47, 1.54),
      r(0.09, 0.31),
      0.64 * cos(t * 7) + j(0.27),
      pick([dark, 0x27312d, 0x555739, 0x71361d]),
    );
  }
  const bridge = (t, s) => [
    -16 + 25 * t - s * 9,
    0.43 + 1.28 * (1 - t),
    -14 + 29 * t + s * 5,
  ];
  sheet(bridge, 30, 8, 0x813d23);
  for (let i = 0; i < 5800; i++) {
    let a = r(),
      b = r(),
      v = bridge(a, b),
      u = bridge(a + r(0.014, 0.118), b);
    v[1] += 0.068;
    u[1] += 0.068;
    line(v, u, r(0.08, 0.32), pick([...earth, dark]), 0.11, j(0.33), true);
  }
  function rail(t, y) {
    let [a, b, c] = bridge(t, 0);
    return [a, b + y, c];
  }
  for (let y of [0.1, 0.85, 1.69]) {
    path((t) => rail(t, y), 39, 0.31, dark, 0.4);
    path((t) => rail(t, y + 0.129), 45, 0.156, earth, 0.46);
  }
  for (let t = 0; t < 1; t += 0.12)
    line(rail(t, 0), rail(t, 1.81), 0.22, dark, 0.23);
  figure(-9.9, 1.36, -5.1, 4.47, dark, false, dark);
  figure(-8.67, 1.37, -5.7, 4.64, 0x242423, false, dark);
  // Torso, forearms and trembling contours are separate volumes, not a billboard.
  const spine = curve([
    [-0.43, -2, 6],
    [-0.69, 0.18, 6],
    [0.01, 1.51, 6],
    [-0.14, 2.72, 6],
    [-0.42, 3.21, 6],
  ]);
  for (let k = 0; k < 140; k++) {
    let q = k * 2.4,
      rad = r(0.75, 1.1);
    path(
      (t) => {
        let [x, y, z] = spine(t);
        let w = rad * (0.69 + 0.11 * sin(t * 18));
        return [x + w * cos(q), y, z + w * sin(q)];
      },
      16,
      0.19,
      pick([dark, 0x13232e, 0x272727, 0x1b1e22, 0x283039]),
    );
  }
  let face = [0xe3c385, 0xffd796, 0xdbac72, 0xefd8a9, 0xa88967];
  for (let s of [-1, 1]) {
    let arm = curve([
      [-0.17 + s * 0.49, 0.72, 6.22],
      [0.08 + s * 1.21, 1.78, 6.22],
      [-0.14 + s * 1.37, 2.29, 6.4],
      [-0.24 + s * 0.98, 3.35, 6.46],
      [-0.36 + s * 1.05, 4.34, 6.38],
    ]);
    for (let i = 0; i < 56; i++) {
      let [x, y, z] = arm(i / 56);
      oval(x, y, z, 0.303, 0.336, 0.32, dark);
      if (i > 13) oval(x, y, z + 0.28, 0.193, 0.223, 0.15, 0xe4b582);
    }
    path(
      (t) => {
        let [x, y, z] = arm(0.27 + 0.73 * t);
        return [x, y, z + 0.32];
      },
      12,
      0.39,
      face,
      0.24,
    );
    for (let i = 0; i < 5; i++)
      path(
        (t) => {
          let [x, y, z] = arm(0.63 + 0.37 * t);
          return [x + i * s * 0.068, y + 0.17 * t, z + 0.42];
        },
        16,
        0.076,
        0xebbc7b,
      );
  }
  for (let i = 0; i < 5300; i++) {
    let a = r(0, TAU),
      b = j(1),
      w = sqrt(1 - b * b) * (0.92 + 0.24 * sin(3 * b)),
      x = -0.36 + 0.17 * b + w * cos(a),
      y = 4.07 + 1.35 * b,
      z = 6.28 + w * sin(a);
    pen(
      x,
      y,
      z,
      r(0.12, 0.49),
      r(0.061, 0.21),
      atan2(x + 0.36, 4.07 - y),
      abs(cos(a)) > 0.957 ? pick([0x564035, dark, 0x643c23]) : pick(face),
    );
  }
  for (let s of [-1, 1]) {
    let x = -0.31 + s * 0.419,
      y = 4.31 + s * 0.038;
    oval(x, y, 7.25, 0.324, 0.284, 0.135, 0x48372d);
    oval(x, y, 7.35, 0.26, 0.217, 0.11, 0xeadab4);
    oval(x, y, 7.46, 0.088, 0.112, 0.052, dark);
    pen(-0.37 + s * 0.073, 3.93, 7.29, 0.093, 0.058, 0.43 * s, dark);
  }
  oval(-0.432, 3.39, 6.985, 0.358, 0.57, 0.29, 0x795244);
  oval(-0.432, 3.38, 7.127, 0.269, 0.473, 0.22, 0x211c1b);
  return finish();
}
export function flowers() {
  const { r, j, pick, line, pen, path, box, oval, sheet, leaf, finish } =
    atelier(414, 0xeac35d, 0xf4d36f, 38, 87, 1.12);
  const gold = [0xffc30f, 0xf99b08, 0xffda27, 0xf5ae13, 0xffce29, 0xfd8410],
    green = [0x455324, 0x80812a, 0x7b7516, 0x7c8d36],
    brown = [0x7d3810, 0x572704, 0xa9550d, 0xa56b14, 0x783d03];
  box(0, -0.34, 1, 78, 0.62, 65, 0xc59031);
  box(0, 10, -5, 73, 23, 0.48, 0xf6d56e);
  for (let i = 0; i < 13300; i++) {
    let x = j(19),
      y = r(0, 17),
      c = pick([0xf6d775, 0xffdf77, 0xffec94, 0xf9d160, 0xf2ce5c]);
    pen(
      x,
      y,
      -4.61 + j(0.14),
      r(0.27, 1.32),
      r(0.089, 0.34),
      sin(x * 0.33) + j(0.5),
      c,
    );
  }
  for (let i = 0; i < 7300; i++) {
    let x = j(17),
      z = r(-5, 19);
    leaf(
      x,
      r(0, 0.05),
      z,
      r(0.15, 0.95),
      r(0.06, 0.3),
      j(0.49),
      x * x * 0.44 + z * z < 7
        ? 0x815126
        : pick([0xedb443, 0xffcc55, 0xeab341, 0xe1ab4c]),
    );
  }
  line([-17, 0.012, -4.4], [17, 0.012, -4.4], 0.11, 0x896032);
  let radius = (t) =>
    1.12 + 0.83 * sin(t * PI) ** 0.71 - 0.48 * exp(-((t - 0.91) ** 2) / 0.016);
  const vase = (u, t) => [
    cos(u * TAU) * radius(t),
    t * 4.23,
    sin(u * TAU) * radius(t),
  ];
  sheet(vase, 72, 41, 0xe3a02a);
  for (let i = 0; i < 8600; i++) {
    let t = r(),
      a = r(),
      [x, y, z] = vase(a, t);
    pen(
      x,
      y,
      z,
      r(0.15, 0.52),
      r(0.063, 0.19),
      1.49 + j(0.42),
      pick(
        t < 0.495
          ? [0xffe09a, 0xffebae, 0xf8dc87, 0xffe698]
          : [0xe19316, 0xe79918, 0xd37e0e, 0xf1ae2b],
      ),
      0.13,
    );
  }
  for (let t of [0.023, 0.494, 1])
    path((u) => vase(u, t), 80, 0.093, 0x82632c, 0.21);
  for (let [x, y, z, k, mode] of [
    [-3.39, 8.76, -0.6, 1, 0],
    [-1.17, 9.2, -1.5, 1.31, 1],
    [1.53, 9.97, -0.7, 1.17, 0],
    [3.59, 8.36, -1, 1.23, 1],
    [4.46, 6.36, 0.29, 0.89, 2],
    [-4.6, 6.1, 0.16, 0.81, 2],
    [0.1, 7.93, 0.83, 0.97, 0],
    [-2.51, 6.59, 0.85, 1.06, 1],
    [2.16, 6.8, 1.16, 1.08, 0],
    [-1.03, 5.93, 1.34, 0.82, 2],
    [0.66, 5.2, 1.22, 0.71, 1],
    [3.47, 4.36, 1.1, 0.72, 2],
    [-3.41, 4.05, 1.26, 0.8, 0],
  ]) {
    const stem = curve([
      [j(0.81), 3.67, 0],
      [x * 0.54, 4.66 + (y - 4) * 0.49, z * 0.46],
      [x, y, z],
    ]);
    path(stem, 24, 0.149, green, 0.18);
    for (let i = 0; i < 5; i++) {
      let [a, b, c] = stem(r(0.21, 0.8)),
        s = pick([-1, 1]);
      pen(
        a + s * 0.34,
        b - 0.28,
        c,
        1.19,
        0.34,
        -0.77 * s,
        pick(green),
        0.17,
        j(0.87),
      );
    }
    let sz = mode === 2 ? 0.81 : 0.61;
    oval(x, y, z, k * sz, k * sz, k * 0.39, mode === 0 ? 0x803703 : 0xaf600b);
    for (let i = 0; i < 158; i++) {
      let a = i * 2.4,
        d = r(0.58, 1.07) * k,
        l = r(0.48, 1.23) * k,
        tilt = j(0.44),
        c = pick(mode === 2 ? [...green, 0xc37a0e, 0xd48704] : gold);
      pen(
        x + d * cos(a),
        y + d * sin(a) - (mode === 2 ? 0.38 : 0),
        z + j(0.34) * k,
        l,
        k * r(0.086, 0.28),
        a + tilt + (mode === 2 ? 0.63 : 0),
        c,
        k * 0.16,
        j(1.54),
      );
    }
    for (let i = 0; i < 686; i++) {
      let t = sqrt(i / 686),
        a = 2.39996 * i,
        d = t * sz * k;
      let c = pick(
        mode === 1
          ? [0xe39809, 0xe77706, 0xfbaf0c, 0xd86508]
          : t < 0.71
            ? brown
            : [0xb9750c, 0x9c6b08, 0xe99c0b],
      );
      pen(
        x + d * cos(a),
        y + d * sin(a),
        z + k * (0.53 - 0.18 * t * t + j(0.068)),
        k * r(0.079, 0.229),
        k * r(0.048, 0.156),
        a + 0.76,
        c,
        0.135,
      );
    }
  }
  return finish();
}
