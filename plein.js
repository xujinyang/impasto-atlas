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
export function air(...params) {
  const p = atelier(...params),
    { r, j, pick, pen, line, path, box, oval, leaf, sheet } = p;
  function sky(colors, style = 0) {
    for (let i = 0; i < 16000; i++) {
      let x = j(39),
        y = r(-4, 28),
        w = sin(x * 0.31 + y * 0.53) + 0.39 * sin(1.03 * x + 0.35 * y);
      let t =
          max(
            0,
            min(
              0.999,
              (y - 2 + w * (style === 2 ? 1.45 : 0.62) + j(0.47)) / 21,
            ),
          ) *
          (colors.length - 1),
        idx = Math.floor(t),
        c = blend(colors[idx], colors[idx + 1], t - idx);
      let a =
        style === 2
          ? -0.32 * cos(0.31 * x + 0.53 * y) - 0.12 * cos(1.03 * x + 0.35 * y)
          : style === 1
            ? -0.49 + j(0.56)
            : j(0.1);
      pen(
        x,
        y,
        -20 + j(0.79),
        style === 2 ? r(0.83, 3.6) : r(0.35, 1.97),
        r(0.11, 0.52),
        a,
        c,
        undefined,
        style === 2 ? w * 0.66 : j(0.39),
      );
    }
  }
  function tree(
    x,
    y,
    z,
    h,
    slim = 1,
    pal = [0x203e30, 0x345236, 0x42623a, 0x607636, 0x7c903c],
    count = 320,
  ) {
    let w = slim * h * 0.29,
      wood = 0x493d2b;
    line(
      [x, y, z],
      [x + 0.04 * h, y + h * 0.81, z],
      h * 0.062,
      wood,
      h * 0.059,
    );
    for (let k = 0; k < 7; k++) {
      let a = k * 2.4,
        f = r(0.26, 0.71),
        u = x + w * cos(a) * f,
        v = y + h * r(0.52, 0.83),
        b = z + sin(a) * w * f;
      line([x, y + h * 0.36, z], [u, v, b], h * 0.024, wood, h * 0.025);
      oval(u, v, b, w * 0.58, h * 0.18, w * 0.57, pick(pal));
      for (let i = 0; i < count / 7; i++) {
        let q = r(0, TAU),
          d = j(1),
          s = sqrt(1 - d * d) * w * r(0.47, 0.94);
        pen(
          u + cos(q) * s,
          v + d * h * 0.228,
          b + sin(q) * s,
          h * r(0.031, 0.121),
          h * r(0.016, 0.061),
          r(0.45, 2.36),
          pick(pal),
        );
      }
    }
  }
  function figure(x, y, z, h, col, dress = false, hat = 0, parasol = false) {
    const at = (a, b, c = 0) => [x + a * h, y + b * h, z + c * h];
    for (let s of [-1, 1]) {
      line(
        at(s * 0.043, 0.44),
        at(s * 0.052, 0.02),
        0.074 * h,
        0x282932,
        0.086 * h,
      );
      pen(...at(s * 0.054, 0.02), h * 0.15, h * 0.056, 0.04, 0x242638, h * 0.1);
    }
    oval(...at(0, 0.61), 0.116 * h, 0.248 * h, h * 0.103, col);
    if (dress) oval(...at(0, 0.31), 0.184 * h, 0.294 * h, 0.166 * h, col);
    for (let i = 0; i < 175; i++) {
      let t = r(dress ? 0.07 : 0.39, 0.85),
        w = dress ? 0.085 + 0.112 * (1 - t) ** 2 : 0.083,
        a = r(0, TAU);
      pen(
        ...at(w * cos(a), t, w * sin(a)),
        h * r(0.049, 0.15),
        h * r(0.017, 0.067),
        PI * 0.5 + j(0.26),
        blend(col, 0xffe5aa, r(0.01, 0.18)),
      );
    }
    oval(...at(-0.018, 0.91), 0.073 * h, 0.097 * h, h * 0.082, 0xca9363);
    oval(
      ...at(0.015, 0.946, -0.007),
      0.076 * h,
      0.072 * h,
      0.087 * h,
      0x412f26,
    );
    if (hat) {
      oval(...at(0, 0.997), 0.162 * h, 0.019 * h, h * 0.132, hat);
      oval(...at(0.004, 1.018), 0.087 * h, 0.054 * h, h * 0.081, hat);
    }
    if (parasol) {
      line(at(-0.1, 0.58, 0.09), at(-0.22, 1.26), h * 0.014, 0x352921);
      oval(
        ...at(-0.22, 1.2),
        h * 0.397,
        h * 0.106,
        h * 0.38,
        parasol,
      ).rotation.z = 0.28;
      for (let i = 0; i < 150; i++) {
        let a = r(0, TAU),
          s = r(0, 0.4);
        pen(
          ...at(
            -0.22 + s * cos(a),
            1.312 + s * 0.28 * cos(a) - 0.68 * s * s,
            s * sin(a),
          ),
          0.092 * h,
          0.029 * h,
          j(0.5),
          blend(parasol, 0xffeabe, r(0, 0.34)),
        );
      }
    }
  }
  return { ...p, sky, tree, figure };
}
export function sunrise() {
  const { sky, r, j, pick, pen, line, oval, box, leaf, path, finish } = air(
    503,
    0xa7acb1,
    0x99adb2,
    14,
    65,
    0.58,
  );
  sky([0x627884, 0xadb0aa, 0xe8ac89, 0xe1b194, 0x99b2b3, 0x8c9ca7]);
  const dark = 0x263947,
    orange = 0xff541b;
  for (let i = 0; i < 64; i++) {
    let x = j(23),
      z = r(-15, -8),
      y = r(2.8, 4.18),
      c = pick([0x415667, 0x536574, 0x617886, 0x485969]);
    pen(x, y, z, r(1.6, 6), r(0.3, 1.1), j(0.07), c, 1.73);
    if (abs(x - 5) < 4) continue;
    let h = r(0.6, 4.75);
    line([x, y, z], [x + j(0.17), y + h, z], r(0.05, 0.27), c);
    if (i % 4 === 0)
      line([x, y + h - 0.1, z], [x + 2, y + h - 1.68, z], 0.089, c);
    if (i % 6 === 0)
      for (let k = 0; k < 90; k++) {
        let t = r();
        pen(
          x - t * 4 + j(0.44),
          y + h + t * 1.66 + j(0.45),
          z,
          r(0.39, 1.43),
          r(0.085, 0.36),
          -0.22 + j(0.24),
          pick([0x8f9197, 0x8b9291, 0x908994]),
        );
      }
  }
  oval(5.18, 9.5, -11, 1.04, 1.04, 0.48, orange);
  for (let i = 0; i < 480; i++) {
    let a = r(0, TAU),
      d = r(0, 1.04);
    pen(
      5.18 + d * cos(a),
      9.5 + d * sin(a),
      -10.68 + j(0.23),
      r(0.09, 0.36),
      r(0.05, 0.15),
      j(0.5),
      pick([orange, 0xff611d, 0xff7b32]),
    );
  }
  box(0, 0.94, 2, 99, 0.4, 96, 0x648291);
  for (let i = 0; i < 17700; i++) {
    let x = j(25),
      z = r(-16, 20),
      q = sin(x * 0.68 + sin(3 * z) * 0.3) + 0.3 * cos(4 * z),
      c = blend(0x3a606f, 0xa7b7b5, 0.49 + 0.22 * q + j(0.37) - z * 0.013);
    if (abs(x - 0.167 * (20 - z)) < r(0.05, 1.9) && r() < 0.41)
      c = pick([0xff6328, 0xff9564, 0xfab376]);
    else if (r() < 0.11) c = pick([0x345875, 0xd3ada0, 0x2b5067]);
    pen(
      x,
      1.2 + j(0.073),
      z,
      r(0.14, 1.63),
      r(0.039, 0.155),
      j(0.069),
      c,
      r(0.086, 0.36),
    );
  }
  for (let [x, z, s] of [
    [-1.75, 7, 0.97],
    [1, 0.4, 0.71],
    [3.5, -5, 0.62],
  ]) {
    for (let k = 0; k < 8; k++)
      path(
        (t) => [
          x + (t - 0.5) * 3.58 * s,
          1.29 + s * (0.049 * k + 1.72 * (t - 0.5) ** 2),
          z + 0.09 * sin(k * 0.53),
        ],
        17,
        0.139 * s,
        dark,
        0.45 * s,
      );
    for (let k of [-0.62, 0.55]) {
      let a = x + s * k;
      pen(a, 1.99, z, 0.95 * s, 0.39 * s, 1.49, dark, 0.49 * s);
      oval(a, 1.99 + 0.55 * s, z, 0.16 * s, 0.2 * s, 0.16 * s, dark);
    }
    line([x + 0.64, 2.03, z + 0.2], [x + 2 * s, 1.17, z + 0.85], 0.064, dark);
    for (let i = 0; i < 190; i++)
      pen(
        x + j(1.38 * s),
        1.31,
        z + r(0.06, 2.3),
        r(0.08, 0.58),
        r(0.02, 0.08),
        j(0.08),
        pick([dark, 0x375971, 0x4f686d]),
      );
  }
  return finish();
}
function field(crows) {
  const { sky, r, j, pick, pen, line, leaf, box, sheet, tree, figure, finish } =
    air(
      crows ? 81 : 675,
      crows ? 0x163873 : 0xa9cad7,
      crows ? 0x2a4d72 : 0xb9d2c6,
      23,
      69,
      1.13,
    );
  sky(
    crows
      ? [0x4d8fc1, 0x3770ae, 0x174789, 0x112c6e, 0x0b2057]
      : [0xb2ccbd, 0xdae1c6, 0xbfd6d9, 0x8ab8d4, 0x77acc8],
    crows ? 2 : 1,
  );
  for (let i = 0; i < 10; i++) {
    let x = j(24),
      y = r(9, 21);
    for (let k = 0; k < 154; k++) {
      let a = j(5);
      pen(
        x + a,
        y + j(1.46) * cos(a * 0.3),
        -16 + j(1),
        r(0.32, 2.33),
        r(0.16, 0.68),
        j(0.28),
        pick(
          crows
            ? [0x3378ac, 0x6b9db7, 0x5892bc]
            : [0xfff2d8, 0xf6f4e9, 0xdce5dc, 0xf5e5cf],
        ),
      );
    }
  }
  const height = (x, z) =>
    1.1 -
    0.163 * z +
    0.51 * sin(0.49 * x + 0.26 * z) +
    (crows
      ? 0.42 * cos(x * 0.71 - z * 0.17)
      : 1.14 * sin(-x * 0.19 + 0.48) + 0.6);
  sheet(
    (u, v) => {
      let x = u * 75 - 37,
        z = v * 55 - 17;
      return [x, height(x, z), z];
    },
    175,
    130,
    crows ? 0xb88a26 : 0x808f46,
  );
  if (crows) {
    for (let i = 0; i < 63; i++) {
      let x = j(12),
        y = r(5.71, 10.83),
        z = r(-9, 4),
        s = r(0.3, 1.13),
        a = j(0.53);
      if (x < -4 && r() < 0.8) continue;
      for (let q of [-1, 1]) {
        let b = [x + q * s * 0.46, y + s * (0.21 + q * a), z + 0.09];
        line([x, y, z], b, s * 0.126, 0x101622, 0.078);
        line(
          b,
          [x + s * 0.89 * q, y + s * (0.2 + q * a * 2 + j(0.23)), z],
          s * 0.078,
          0x101625,
        );
      }
    }
  } else {
    for (let i = 0; i < 32; i++) {
      let x = j(20),
        z = r(-11, -6);
      tree(x, height(x, z) - 0.32, z, r(2.25, 5.48), r(0.45, 1.2));
    }
    box(2.8, 4.39, -5.2, 2.74, 2.31, 1.91, 0xffdfb1);
    box(2.8, 5.6, -5.2, 2.93, 0.47, 2.04, 0xbb6442);
    for (let i = 0; i < 355; i++) {
      let x = r(1.46, 4.11),
        y = r(3.37, 5.36);
      pen(
        x,
        y,
        -4.23,
        r(0.11, 0.43),
        r(0.054, 0.22),
        1.55 + j(0.32),
        pick([0xe0bc85, 0xffe0b2, 0xecca8b]),
      );
    }
    for (let i of [1.97, 2.79, 3.62])
      box(i, 4.8, -4.15, 0.32, 0.49, 0.08, 0x574434);
    tree(4.27, 2.1, -3.62, 4.46, 0.72);
    tree(1.07, 2.69, -3.95, 3.94, 0.64);
    for (let [x, z, s] of [
      [3.58, 6.63, 3.04],
      [1.72, 6.22, 1.87],
      [-4.31, -2, 2.12],
      [-5.72, -1.8, 1.34],
    ])
      figure(
        x,
        height(x, z),
        z,
        s,
        s > 2 ? 0x203345 : 0xd6d5b3,
        true,
        0xe9ce95,
        s > 2 ? 0x849b92 : 0,
      );
  }
  for (let i = 0; i < 32900; i++) {
    let x = j(22),
      z = r(-16, 20),
      y = height(x, z),
      l = r(0.21, 0.93),
      c,
      a;
    if (crows) {
      const road =
        abs(x - 1.48 * sin(z * 0.55)) < 0.98 + 0.047 * z ||
        abs(abs(x) - 8 + 0.42 * z) < 1.1;
      c = pick(
        road
          ? [0x964c29, 0xb56632, 0xa35b32, 0x566229, 0x663726]
          : [
              0xf2b21c, 0xe59714, 0xffd644, 0xeabb29, 0xe6a129, 0xffdf65,
              0xa86d1e,
            ],
      );
      a = road
        ? 1.42 + j(0.47)
        : 0.99 + 0.43 * cos(0.66 * x + z * 0.37) + j(0.41);
    } else {
      c = pick(
        x < 1
          ? [0x445e42, 0x657c42, 0x90954e, 0x9ca748, 0xb4aa57, 0x647242]
          : [0xa7af5c, 0xb4b968, 0x7c964a, 0xbbba75],
      );
      a = r(0.61, 1.98);
    }
    pen(x, y + l * 0.25, z, l, r(0.07, 0.22), a, c, 0.15, j(0.68));
    if (!crows && r() < (x < 0.65 + 2 * sin(z * 0.43) ? 0.25 : 0.03)) {
      let h = r(0.49, 0.78);
      line([x, y, z], [x + 0.11, y + h, z], 0.04, 0x4b602b);
      pen(
        x + 0.11,
        y + h,
        z,
        r(0.13, 0.39),
        r(0.094, 0.26),
        j(0.9),
        pick([0xfd482a, 0xef291d, 0xdf2112, 0xff5733, 0xbf231f]),
        0.15,
      );
    }
  }
  return finish();
}
export const crows = () => field(true),
  poppies = () => field(false);
