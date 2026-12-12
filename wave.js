import {
  atelier,
  curve,
  lerp,
  blend,
  abs,
  PI,
  TAU,
  cos,
  sin,
  max,
  pow,
} from "./paint.js";
function mountain(p, x, y, z, w, h, red) {
  const { r, j, pen, line, sheet, leaf, pick } = p;
  const slope = (t) =>
    1 -
    pow(max(0, abs(t) - 0.076) * (t < 0 ? 1.09 : 1.54), 0.71) +
    0.013 * sin(22 * t) +
    0.008 * sin(54 * t);
  const spot = (u, v) => [
    x + w * u,
    y + h * (slope(u) - v),
    z + v * w * 0.11 - abs(u) * 1.3,
  ];
  sheet((u, v) => spot(2 * u - 1, v * 1.3), 200, 5, red ? 0xa4432d : 0x143966);
  for (let i = 0; i < (red ? 11200 : 1550); i++) {
    const u = j(1),
      v = r(0, 1.15),
      [a, b, c] = spot(u, v);
    let color = red
      ? blend(0xcd5936, 0x692e29, v + 0.26 * u)
      : pick([0x184377, 0x123764, 0x244a74]);
    const snow =
      (red ? 0.05 : 0.24) +
      0.043 * cos(u * 89) +
      0.093 * sin(u * 44) +
      0.017 * cos(u * 134);
    if (v < snow && abs(u) < (red ? 0.23 : 0.45))
      color = pick([0xfff6dd, 0xf6eacb, 0xf2e9d2]);
    pen(
      a,
      b,
      c + r(0.018, 0.14),
      r(0.015, 0.077) * w,
      h * r(0.004, 0.022),
      j(0.12),
      color,
    );
  }
  if (red) {
    for (let i = 0; i < 2800; i++) {
      let a = j(24),
        b = r(-2, 2.4) + 0.5 * sin(a * 0.51);
      pen(
        a,
        b,
        1 + j(2),
        r(0.35, 1.57),
        r(0.05, 0.35),
        r(0.98, 2.1),
        pick([0x142e37, 0x225245, 0x113c3d, 0x316046]),
      );
    }
  }
}
export function fuji() {
  const p = atelier(904, 0x136195, 0x9cc4d0, 36, 87, 0.53),
    { r, j, pick, pen, leaf, line, box, finish } = p;
  for (let i = 0; i < 10600; i++) {
    let x = j(36),
      y = r(-4, 26);
    pen(
      x,
      y,
      -16 + j(0.85),
      r(0.6, 3.8),
      r(0.11, 0.6),
      j(0.047),
      blend(0xbfdcc7, 0x09538a, y / 20),
    );
  }
  for (let i = 0; i < 148; i++) {
    let x = j(26),
      y = r(4, 21);
    if (x > 2 && y < 20 && r() < 0.74) continue;
    for (let k = 0; k < 29; k++)
      pen(
        x + j(1.65),
        y + j(0.46),
        -13 + j(0.3),
        r(0.31, 1.61),
        r(0.05, 0.17),
        j(0.06),
        pick([0xf8efda, 0xe3e6d8, 0xfff9e6]),
      );
  }
  mountain(p, 4.28, -2.1, -3, 25, 13.29, true);
  box(0, -0.42, 4, 100, 1, 90, 0x123f3b);
  for (let i = 0; i < 7900; i++) {
    let x = j(25),
      z = r(1, 29),
      y = r(0.15, 0.91);
    pen(
      x,
      y,
      z,
      r(0.29, 1.18),
      r(0.06, 0.31),
      r(0.99, 2.14),
      pick([0x153541, 0x2e5843, 0x295344, 0x406445]),
    );
  }
  return finish();
}
export function wave() {
  const p = atelier(99, 0xeadbc0, 0xe8dabe, 36, 78, 0.39),
    { r, j, pick, pen, leaf, dab, line, path, box, oval, sheet, finish } = p;
  const ink = 0x102f55,
    sea = 0x10457d,
    white = 0xfff9e8,
    light = 0x89bed1,
    water = [ink, 0x174f88, 0x0c366a, 0x235f93, 0x12417d];
  for (let i = 0; i < 6400; i++) {
    let x = j(37),
      y = r(-2, 26);
    pen(
      x,
      y,
      -22 + j(0.5),
      r(0.7, 4),
      r(0.053, 0.49),
      j(0.045),
      blend(0x988373, 0xe3cfae, 0.098 * abs(y - 7) + j(0.12)),
    );
  }
  mountain(p, 4.7, 1.32, -13, 7.1, 4.3, false);
  const level = (x, z) =>
    0.26 +
    0.47 * cos(1.1 * x + 0.55 * z) +
    0.77 * sin(z * 1.4 + 0.37 * x) +
    0.26 * cos(2.5 * z + x * 0.59);
  sheet(
    (u, v) => {
      let x = u * 74 - 37,
        z = v * 60 - 29;
      return [x, level(x, z), z];
    },
    160,
    180,
    sea,
  );
  for (let i = 0; i < 13900; i++) {
    let x = j(25),
      z = r(-19, 22),
      y = level(x, z);
    let a = Math.atan2(level(x + 0.21, z) - y, 0.21);
    pen(
      x,
      y + 0.043,
      z,
      r(0.25, 1.63),
      r(0.046, 0.24),
      a + j(0.052),
      y > 1.23 ? pick([light, white, white]) : pick([...water, light]),
    );
  }
  // A curling sheet of water lofted between a concave inner edge and the back of the breaker.
  function swell(outside, inside, depth, scale) {
    const A = curve(outside),
      B = curve(inside);
    function surf(t, v) {
      const [x, y] = lerp(A(t), B(t), v);
      return [
        x,
        y,
        depth +
          scale *
            (1.8 * Math.sin(v * PI) + 0.38 * sin(6 * t + v * 5) + 1.2 * t),
      ];
    }
    sheet(surf, 99, 44, sea);
    for (let i = 0; i <= 90; i++) {
      const v = i / 90,
        c =
          i === 90 || !i
            ? ink
            : pick([
                ink,
                sea,
                0x163e72,
                0x266298,
                0x1d568c,
                light,
                light,
                0xd9e6df,
              ]);
      const width = r(0.052, 0.196) * scale;
      path(
        (t) => {
          const q = surf(t, v + 0.009 * sin(t * 14 + i));
          q[2] += 0.07 + j(0.022);
          return q;
        },
        55,
        width,
        c,
        width * 1.6,
      );
    }
    function froth(a, dir, len, w, steps) {
      let [x, y, z] = a;
      for (let i = 0; i < 6; i++) {
        let d = dir - i * 0.206,
          n = [x + (cos(d) * len) / 6, y + (sin(d) * len) / 6, z + 0.036];
        line([x, y, z], n, w * (1 - i * 0.106), white, w * 0.65);
        [x, y, z] = n;
        if (steps && i % 3 === 1)
          froth(n, d + r(0.44, 1.46), len * r(0.28, 0.62), w * 0.54, steps - 1);
      }
      pen(x, y, z, w * 0.94, w * 0.87, 0, white);
    }
    for (let i = 0; i < 215; i++) {
      const v = r(),
        t = r(0.86, 1),
        [x, y, z] = surf(t, v),
        w = r(0.12, 0.46) * scale;
      let a = [x + j(0.4 * scale), y + j(0.38 * scale), z + 0.27];
      pen(...a, w * 2.24, w, r(-0.88, 1.63), white, w);
      if (i % 4 === 0)
        froth(a, r(-0.77, 1.4), scale * r(0.42, 1.89), w * 0.72, 2);
    }
    for (let i = 0; i < 1950; i++) {
      let t = r(0.4, 1),
        v = r() < 0.55 ? r(-0.047, 0.069) : r(0.83, 1.02);
      let [x, y, z] = surf(t, v),
        w = r(0.035, 0.195) * scale;
      pen(
        x + j(0.37 * scale),
        y + j(0.35 * scale),
        z + 0.24,
        w * 1.46,
        w,
        j(PI),
        pick([light, white, white, white]),
      );
    }
    for (let i = 0; i < 590; i++) {
      let [x, y, z] = surf(r(0.8, 1), r());
      let w = scale * r(0.021, 0.103);
      pen(
        x + j(3.2 * scale),
        y + j(2.56 * scale),
        z + r(0.34, 2.6),
        w * 1.24,
        w,
        j(PI),
        white,
        w,
      );
    }
  }
  swell(
    [
      [-17, -2],
      [-12, 3],
      [-9, 7.6],
      [-5.1, 10.22],
      [-2.4, 10.44],
      [-0.09, 9.7],
      [0.7, 9],
    ],
    [
      [-2, -1],
      [1, 0.7],
      [-2.6, 2.9],
      [-3.85, 5.63],
      [-2.8, 7.57],
      [-1.17, 8.14],
      [-0.26, 7.55],
    ],
    -1.46,
    1,
  );
  swell(
    [
      [16, -2],
      [15, 3],
      [11, 4.36],
      [9.58, 4.5],
    ],
    [
      [6, -1],
      [11, 0.7],
      [11.4, 2.6],
      [10, 3.66],
    ],
    -2,
    0.6,
  );
  function boat(x, y, z, k, a) {
    let q = (t, v) => [
      x + t * 5.61 * k,
      y + k * (t * t * 1.38 + t * a - v * (1 - t * t) * 0.68),
      z + v * 0.36,
    ];
    sheet((u, v) => q(2 * u - 1, v), 55, 4, 0xd59851);
    for (let i = 0; i < 11; i++)
      path(
        (t) => q(t * 2 - 1, i / 10),
        39,
        0.096 * k,
        i % 5 === 0 ? ink : pick([0xe4b662, 0xffdd90, 0xbb7837]),
      );
    for (let i = -4; i < 5; i++) {
      let [a, b, c] = q(i / 6, 0);
      pen(a, b + 0.17 * k, c, 0.81 * k, 0.44 * k, -0.55, ink);
      oval(
        a + 0.32 * k,
        b + 0.185 * k,
        c + 0.02,
        0.113 * k,
        0.12 * k,
        0.17 * k,
        0xeedcb6,
      );
    }
  }
  boat(4.28, 1.69, 0.46, 0.95, 0.26);
  boat(-3.82, 0.98, 4.13, 0.82, -0.93);
  boat(7.3, 2.48, -7, 0.83, 0.1);
  swell(
    [
      [-14, -2],
      [-8, 0.45],
      [-5, 3.26],
      [-3.31, 4.16],
      [-2.1, 3.81],
    ],
    [
      [1, -1],
      [-2, 0.23],
      [-3.35, 1.98],
      [-2.99, 3.29],
      [-2.27, 3.09],
    ],
    5,
    0.58,
  );
  return finish();
}
