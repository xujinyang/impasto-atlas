import {
  T,
  atelier,
  curve,
  blend,
  sin,
  cos,
  PI,
  TAU,
  abs,
  exp,
  max,
  atan2,
} from "./paint.js";
export function night() {
  const { r, j, pick, pen, leaf, line, path, mesh, oval, box, sheet, finish } =
    atelier(341, 0x10285c, 0x38588b, 36, 86, 1.18);
  const blue = [0x143a83, 0x2057ac, 0x214492, 0x122e72, 0x3071b5, 0x1c4e9f],
    foam = [0x86bfcf, 0x6caed1, 0xb7d6cc, 0x5699ce, 0x4784c4, 0x98c9d6];
  // The star field wraps all the way around the village. Cylindrical coordinates are projected
  // from the opening viewpoint only to locate the original constellations.
  function sky(x, y, k, l, w, a, c, b) {
    pen(
      x * k,
      5 + (y - 5) * k,
      20 - 20 * k,
      l * k,
      w * k,
      a,
      c,
      w * k * 0.52,
      b,
    );
  }
  const stars = [
    [-14.17, 11.25, 0.98],
    [-12.11, 7.7, 0.48],
    [-9.3, 10, 0.67],
    [-7.4, 11.35, 0.49],
    [-4.95, 9.98, 0.8],
    [-3.3, 11.7, 0.42],
    [-0.25, 11.15, 0.64],
    [2.9, 10.15, 0.48],
    [4.8, 11.7, 0.37],
    [7.3, 9.87, 1.33],
    [-4.61, 6.12, 1.03],
    [-8.7, 7, 0.54],
    [4.4, 6.8, 0.3],
    [9.85, 7, 0.52],
    [13.38, 10.1, 0.91],
    [11.76, 8.77, 0.6],
    [14.6, 6.54, 0.41],
  ];
  for (let i = 0; i < 18300; i++) {
    const x = r(-17, 17),
      y = r(2, 16),
      k = r(2.14, 2.27);
    let a = 0.23 * sin(0.83 * x + y) + 0.27 * cos(x * 0.4 - y),
      c = pick(blue),
      d = 9;
    for (let [u, v, s] of stars) {
      let q = Math.hypot(x - u, y - v) / s;
      if (q < d) {
        d = q;
        if (d < 2.28) a = atan2(y - v, x - u) + PI / 2;
      }
    }
    if (d < 1.83) c = pick([0x3884be, 0x4c96c2, 0x2863b1, 0x63add1]);
    if (y < 5.6 + 0.29 * sin(1.8 * x))
      c = pick([0x96c3ca, 0x6cadd6, 0x5695c1, 0xbccfc4, 0xcddd98]);
    sky(x, y, k, r(0.19, 0.69), r(0.045, 0.156), a + j(0.17), c, j(0.43));
  }
  for (let i = 0; i < 6100; i++) {
    let a = r(0.6, TAU - 0.6),
      y = r(1, 28);
    let x = 36 * sin(a),
      z = 20 - 36 * cos(a);
    let l = r(0.5, 2);
    line(
      [x, y, z],
      [x + l * cos(a), y + j(0.63), z + l * sin(a)],
      r(0.08, 0.38),
      r() < 0.016 ? 0xffda70 : pick(blue),
    );
  }
  // Twisting filaments form a single rolling cloud with two different eddies.
  const clouds = [
    [
      [-17, 6.6],
      [-10, 8.8],
      [-7.6, 8.35],
      [-5.5, 7.6],
      [-3, 7.05],
      [-0.9, 7.4],
      [-0.38, 8.65],
      [-1.6, 9.44],
      [-3.16, 9.08],
      [-3.56, 8.22],
      [-2.6, 7.94],
      [-1.8, 8.43],
      [-2.23, 8.76],
      [-2.8, 8.55],
    ],
    [
      [-14, 4.7],
      [-8, 5.64],
      [-5.1, 5.39],
      [-2.6, 5.97],
      [-0.5, 6.35],
      [1.26, 7.74],
      [2.86, 8.52],
      [4.35, 8.43],
      [4.84, 7.67],
      [3.72, 7.2],
      [2.61, 7.39],
      [2.87, 7.96],
      [3.84, 7.97],
    ],
    [
      [-1, 5.32],
      [1.5, 6.04],
      [3.63, 5.95],
      [5.7, 6.43],
      [7.41, 7.34],
      [9.42, 7.65],
      [15, 8.98],
    ],
  ];
  clouds.forEach((p, m) => {
    let f = curve(p);
    for (let i = 0; i < 1900; i++) {
      let t = r(),
        [x, y] = f(t),
        [u, v] = f(t + 0.003),
        a = atan2(v - y, u - x),
        off = (j(1) + j(1)) * (1 - t * 0.74) * (m === 2 ? 0.39 : 0.66);
      let c = abs(off) < 0.4 ? pick(foam) : pick(blue);
      if (r() < 0.1) c = 0xd9e1bd;
      sky(
        x - sin(a) * off,
        y + cos(a) * off,
        r(1.956, 2.115),
        r(0.19, 0.59),
        r(0.047, 0.13),
        a + j(0.12),
        c,
        j(0.6),
      );
    }
  });
  stars.forEach(([x, y, s], n) => {
    for (let i = 0; i < 480 * s; i++) {
      let a = r(TAU, 0),
        d = r(0.05, 1.31),
        c = pick(
          d < 0.41
            ? [0xffef8f, 0xffd437, 0xfff6ca]
            : d < 0.78
              ? [0xf9da54, 0xe1cf6c, 0xffee99, 0xf5b935]
              : d < 1
                ? [0xd8df9a, 0x93c2bd, 0xf2db64]
                : [0x69a6d2, 0x81bdd2, 0xbdd2a3],
        );
      if (n === 7 && Math.hypot(cos(a) * d + 0.24, sin(a) * d - 0.22) < 0.72)
        c = pick([0x618ebe, 0x528aba, 0x89b2b7]);
      sky(
        x + cos(a) * d * s,
        y + sin(a) * d * s,
        1.79 + d * 0.082 + j(0.029),
        r(0.13, 0.36) * s,
        r(0.04, 0.14) * s,
        a + PI / 2 + j(0.22),
        c,
        0.45,
      );
    }
    if (n !== 7)
      oval(
        x * 1.74,
        5 + (y - 5) * 1.74,
        -14.8,
        0.42 * s,
        0.45 * s,
        0.26 * s,
        0xffefa0,
      );
  });
  const ground = (x, z) =>
    0.07 +
    0.26 * sin(x * 0.37 + z * 0.43) +
    0.16 * cos(x * 0.9 - z * 0.35) +
    max(0, z - 6) * 0.081;
  sheet(
    (u, v) => {
      let x = u * 70 - 35,
        z = v * 59 - 25;
      return [x, ground(x, z), z];
    },
    100,
    90,
    0x132942,
  );
  for (let row = 0; row < 3; row++) {
    const z = -15 + row * 5.1,
      base = [0x23467c, 0x152f5a, 0x102748][row];
    function ridge(x) {
      return (
        4.3 -
        row * 1.19 +
        sin(x * 0.27 + row * 2) * 0.68 +
        0.33 * cos(x * 0.73 + row) +
        0.26 * sin(x * 1.18) +
        1.78 * exp(-((x - 11) ** 2) / 18)
      );
    }
    sheet(
      (u, v) => {
        let x = u * 68 - 34;
        return [x, ridge(x) * v - 0.15 * (1 - v), z + 1 - v];
      },
      175,
      2,
      base,
    );
    for (let i = 0; i < 3400; i++) {
      let x = r(-30, 30),
        t = r(),
        h = ridge(x),
        a = atan2((ridge(x + 0.2) - h) * t, 0.2);
      pen(
        x,
        h * t,
        z + 1.14 - t + j(0.126),
        r(0.37, 1.44),
        r(0.07, 0.24),
        a + j(0.17),
        pick([base, base, 0x245390, 0x3873a9, 0x172d57, 0x1f3a75]),
      );
    }
    path(
      (t) => [t * 52 - 26, ridge(t * 52 - 26), z + 0.1],
      210,
      0.114,
      0x0a2241,
    );
  }
  for (let i = 0; i < 13600; i++) {
    let x = j(23),
      z = r(-6, 20),
      a = 0.17 * sin(x + z);
    let c = pick([
      0x2f4950, 0x10283c, 0x173e59, 0x39604f, 0x315066, 0x17323a, 0x627449,
    ]);
    if (abs(x - 1 - 2 * sin(0.6 * z)) < 0.87)
      c = pick([0x817742, 0x939162, 0xa98c49, 0x475859]);
    leaf(
      x,
      ground(x, z) + r(0.03, 0.18),
      z,
      r(0.26, 1.2),
      r(0.11, 0.32),
      a + j(0.35),
      c,
    );
  }
  function house(x, z, w, h, church = false) {
    let y = ground(x, z) - 0.29,
      b = y + h,
      d = w * 0.87,
      c = church
        ? 0xc4cfbd
        : pick([0x6a8e9d, 0xb4b89d, 0x637e8c, 0x57717d, 0x91a1aa]);
    box(x, y + h / 2, z, w, h, d, c);
    let roof = church
      ? 0x16223b
      : pick([0x182339, 0x263956, 0x553435, 0x222938, 0x674734]);
    for (let s of [-1, 1]) {
      box(
        x + s * w * 0.26,
        b + 0.16 * w,
        z,
        w * 0.73,
        0.084,
        d + 0.16,
        roof,
      ).rotation.z = -s * 0.61;
      for (let i = 0; i < 28; i++) {
        let l = r(0, 0.54);
        pen(
          x + s * w * l,
          b + (0.385 - l * 0.7) * w + 0.015,
          z + j(d * 0.59),
          w * r(0.15, 0.44),
          0.06,
          -s * 0.61,
          blend(roof, 0xc09256, r(0, 0.38)),
        );
      }
    }
    for (let i = 0; i < 155; i++)
      pen(
        x + j(w * 0.46),
        y + r(0.13, h),
        z + d / 2 + r(0.01, 0.045),
        r(0.12, 0.49),
        0.095,
        1.55 + j(0.2),
        blend(c, 0x21364a, r(0, 0.61)),
      );
    for (let k of [-1, 1]) {
      let l = x + w * 0.23 * k;
      box(l, y + h * 0.61, z + d / 2 + 0.033, 0.184, 0.255, 0.042, 0x152738);
      if (r() < 0.64)
        box(l, y + h * 0.62, z + d / 2 + 0.062, 0.12, 0.185, 0.036, 0xffcf51);
    }
    if (church) {
      let t = x - 0.56;
      box(t, b + 0.53, z + 0.6, 0.73, 1.82, 0.75, 0xaab7a8);
      mesh(
        new T.ConeGeometry(0.64, 2.68, 4),
        0x0c2037,
        t,
        b + 2.73,
        z + 0.6,
      ).rotation.y = PI / 4;
      for (let i = 0; i < 48; i++) {
        let off = j(0.43);
        line(
          [t + off, b + 1.4, z + 1.051],
          [t, b + 4.1, z + 0.6],
          r(0.034, 0.1),
          pick([0x152640, 0x0b1526, 0x263d51]),
        );
      }
      pen(t, b + 0.98, z + 1, 0.49, 0.18, PI / 2, 0x182e43);
    }
  }
  for (let l = 0; l < 3; l++)
    for (let x = -14; x < 14; x += r(1.64, 2.58)) {
      let z = -3 + l * 2.24 + j(0.42);
      if (abs(x - 1.41) < 2.07) continue;
      house(x, z, r(1.03, 1.72), r(0.87, 1.63));
    }
  house(1.68, -0.99, 2.25, 1.57, true);
  function cypress(x, z, h, rad) {
    let y0 = ground(x, z) - 0.43;
    for (let k = 0; k < 9; k++) {
      let off = k ? j(0.85) : 0,
        hi = k ? r(0.39, 0.95) - abs(off) * 0.29 : 1,
        phase = r(0, 6),
        w = rad * r(0.19, 0.48);
      let spine = (t) =>
        x +
        rad * off * (0.6 + t * 0.67) +
        rad *
          (0.105 * sin(t * 12 + phase) +
            0.078 * sin(t * 20 + phase) +
            0.14 * sin(t * 4.8));
      for (let i = 0; i < 28; i++) {
        let t = i / 28,
          s = (1 - t ** 3) * (1 - 0.66 * t),
          y = y0 + h * t * hi;
        if (i % 3 === 0)
          oval(spine(t), y, z, w * s, h * 0.082 * hi, w * s, 0x0a1821);
        for (let a = 0; a < (h > 5 ? 9 : 2); a++) {
          let u = r(0, TAU),
            q = w * s * r(0.63, 1.22);
          let c = pick([
            0x071220, 0x0d1e25, 0x0d1b21, 0x162827, 0x273528, 0x101c28,
            0x112132, 0x354329,
          ]);
          if (cos(u) < -0.72 && r() < 0.22) c = 0x606238;
          pen(
            spine(t) + q * cos(u),
            y + j(0.032 * h),
            z + q * sin(u),
            h * r(0.052, 0.147) * hi,
            w * r(0.14, 0.44) * (0.25 + s),
            atan2(0.06 * h * hi, spine(t + 0.06) - spine(t)) + j(0.21),
            c,
            undefined,
            j(0.95),
          );
        }
      }
    }
  }
  for (let i = 0; i < 13; i++)
    cypress(j(17), r(-4.5, -3.4), r(1.4, 2.82), r(0.23, 0.53));
  cypress(-4.19, 5.5, 9.88, 1.17);
  cypress(-3.18, 5.69, 5.07, 0.61);
  cypress(9, 4, 4.13, 0.9);
  cypress(6, 15, 8.2, 1.2);
  return finish();
}
