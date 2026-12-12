import { atelier, blend, cos, sin, PI, TAU, sqrt } from "./paint.js";
export function circles() {
  const { oval, pen, leaf, r, j, pick, path, finish } = atelier(
    614,
    0x100f17,
    0x191722,
    37,
    78,
    0.56,
  );
  const blue = 0x2436ae,
    yellow = 0xffdb58,
    red = 0xf2413e,
    pink = 0xf792b1,
    white = 0xf3f3db,
    ink = 0x0b0913;
  for (let i = 0; i < 10300; i++) {
    let x = j(28),
      y = r(-12, 24);
    pen(
      x,
      y,
      -12 + j(0.9),
      r(0.54, 1.92),
      r(0.11, 0.44),
      0.41 * sin(0.42 * x + y * 0.12) + j(0.35),
      pick([0x151420, 0x22202d, 0x1b1820, 0x201b22, 0x101220]),
    );
  }
  // Stagger the orbits along Z, keeping a circular opening silhouette.
  function disc(x, y, z, k, c, rim) {
    let s = 1 - z / 20;
    x *= s;
    y = 5 + (y - 5) * s;
    k *= s;
    oval(x, y, z, k, k, k * 0.36, c);
    for (let i = 0; i < 80 + k * 395; i++) {
      let a = r(0, TAU),
        d = sqrt(r()),
        w = k * sqrt(1 - d * d) * 0.36;
      pen(
        x + k * d * cos(a),
        y + k * d * sin(a),
        z + w,
        r(0.04, 0.24) * k,
        r(0.023, 0.074) * k,
        a + PI / 2,
        blend(c, white, r(0, 0.082)),
        0.045 * k,
      );
    }
    if (rim)
      path(
        (t) => [x + k * cos(t * TAU), y + k * sin(t * TAU), z],
        96,
        0.046 + k * 0.026,
        rim,
        0.144,
      );
  }
  disc(-1.39, 5.42, -4.7, 4.94, 0xb8bac0, white);
  disc(-1.42, 5.35, -1.4, 4.42, blue, 0x7389eb);
  disc(-0.48, 6.47, 2.13, 2.88, ink, 0x141232);
  const colors = [
    red,
    0xb06698,
    0xe28e28,
    pink,
    0x618ed2,
    0x61ad92,
    blue,
    0x9658b5,
    yellow,
    white,
  ];
  for (let i = 0; i < 66; i++) {
    let a = i * 2.4,
      d = r(4.37, 10.6);
    disc(
      cos(a) * d,
      5 + sin(a) * d,
      r(-7, 4),
      r(0.064, 0.45),
      pick(colors),
      r() < 0.34 ? white : null,
    );
  }
  for (let args of [
    [-5.3, 8.67, 3.1, 1.39, 0xa3cbe0, blue],
    [-6.64, 5.28, 2.44, 0.83, red],
    [-3.56, 3.62, 3.7, 1.24, 0x6d5a9c, pink],
    [-2.18, 3.18, 5.2, 0.61, red],
    [-1.76, 4.28, 5.44, 0.24, white],
    [3.02, 3.89, 3.77, 1.71, 0x77548d, 0x40318b],
    [3.89, 4.51, 5.26, 1.08, yellow],
    [4.54, 3.63, 6.32, 0.5, red],
    [4.85, 8.75, 1.57, 1.04, 0xc97f97],
    [5.92, 8.31, 3, 0.56, white],
    [1.61, 9.36, 4, 0.34, yellow],
    [1.37, 2.01, 4.3, 0.57, 0x9cc9bf],
    [-0.76, 1.08, 5.59, 0.78, 0x3996ce],
    [6.91, 1.42, 2.01, 1.42, 0x26439b],
    [7.47, 1.97, 3.75, 0.79, pink],
  ])
    disc(...args);
  for (let i = 0; i < 71; i++) {
    let a = r(0, TAU),
      d = r(7, 19),
      z = r(9, 28);
    oval(d * cos(a), 5 + d * sin(a), z, 0.48, 0.48, 0.48, pick(colors));
  }
  return finish();
}
export function grid() {
  const { box, r, j, pick, line, pen, leaf, finish } = atelier(
    213,
    0xe6dfcf,
    0xeae3d2,
    31,
    64,
    0.62,
  );
  const black = 0x121418,
    red = 0xdf2018,
    ivory = 0xf1efe3,
    blue = 0x154694,
    yellow = 0xffcf1d;
  function panel(l, b, h, t, z, c) {
    let s = 1 - z / 20,
      x = (l + h) * 0.5 * s,
      y = 5 + ((t + b) * 0.5 - 5) * s,
      w = (h - l) * s,
      d = (t - b) * s;
    box(x, y, z - 0.54, w, d, 1.08, c);
    let dir = c === red || c === yellow;
    for (let i = 0; i < w * d * 67; i++) {
      let a = j(w / 2),
        u = j(d / 2);
      pen(
        x + a,
        y + u,
        z + j(0.036),
        r(0.24, 0.86),
        r(0.038, 0.122),
        dir ? 1.57 + j(0.076) : j(0.063),
        c,
        0.078,
      );
    }
  }
  panel(-7, 8, -3.42, 12, -2, ivory);
  panel(-7, 1.15, -3.42, 8, -3, ivory);
  panel(-3.42, 1.15, 7, 12, 0.89, red);
  panel(-7, -2, -3.42, 1.15, 3, blue);
  panel(-3.42, -2, 5.87, 1.15, -1.61, ivory);
  panel(5.87, -0.44, 7, 1.15, -1, ivory);
  panel(5.87, -2, 7, -0.44, 3.55, yellow);
  for (let [x, y, w, h] of [
    [-3.42, 5, 0.34, 14.33],
    [0, 1.15, 14.3, 0.34],
    [-5.21, 8, 3.79, 0.56],
    [5.87, -0.42, 0.36, 3.22],
    [6.46, -0.44, 1.29, 0.39],
  ]) {
    let s = 0.771;
    box(x * s, 5 + (y - 5) * s, 4.36, w * s, h * s, 0.43, black);
  }
  for (let k of [-1, 1])
    for (let i = 0; i < 9; i++) {
      let z = 5 + i * 4.4,
        x = k * 15,
        y = r(0, 10);
      box(
        x,
        y,
        z,
        0.59,
        r(4, 11),
        3.91,
        pick([ivory, red, ivory, blue, yellow]),
      );
      box(x - k * 0.2, 5, z + 2, 0.78, 17, 0.29, black);
    }
  box(0, -3.76, 6, 60, 0.32, 75, ivory);
  for (let i = 0; i < 5700; i++)
    leaf(
      j(17),
      -3.56,
      r(-9, 27),
      r(0.34, 1.44),
      r(0.04, 0.23),
      r() < 0.5 ? 0 : PI / 2,
      ivory,
    );
  return finish();
}
