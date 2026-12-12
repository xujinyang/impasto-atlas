import { atelier, blend, cos, sin, PI, TAU } from "./paint.js";
export function bedroom() {
  const { box, line, pen, oval, leaf, r, j, pick, finish } = atelier(
    214,
    0x7ca2cd,
    0x80abcb,
    32,
    66,
    1.12,
  );
  const ink = 0x27334b,
    wall = 0x709acd,
    ochre = 0xd88a27,
    wood = 0xf3ad38,
    green = 0x408666,
    red = 0xc2331e,
    yellow = 0xffdf62;
  function board(x, y, z, w, h, d, c, stripes = 1) {
    box(x, y, z, w, h, d, c);
    let front = z + d / 2;
    if (stripes) {
      for (let i = 0; i < w * h * 32; i++) {
        let a = j(0.48 * w),
          b = j(0.48 * h),
          l = stripes === 1 ? Math.min(0.96, w * 0.5) : Math.min(0.96, h * 0.5);
        pen(
          x + a,
          y + b,
          front + j(0.027),
          l * r(0.38, 1.35),
          r(0.06, 0.18),
          stripes === 1 ? j(0.18) : PI / 2 + j(0.12),
          blend(c, r() < 0.41 ? ink : yellow, r(0.04, 0.24)),
        );
      }
    }
    for (let s of [-1, 1]) {
      line(
        [x + (s * w) / 2, y - h / 2, front],
        [x + (s * w) / 2, y + h / 2, front],
        0.074,
        ink,
        0.093,
      );
      line(
        [x - w / 2, y + (s * h) / 2, front],
        [x + w / 2, y + (s * h) / 2, front],
        0.074,
        ink,
        0.093,
      );
    }
  }
  board(0, 6.7, -2.44, 23, 14, 0.5, wall, 2);
  for (let s of [-1, 1]) {
    box(s * 11.5, 6.7, 10, 0.31, 14, 25, wall);
    for (let i = 0; i < 3250; i++) {
      let z = r(-2, 21),
        y = r(0.4, 13);
      line(
        [s * 11.29, y, z],
        [s * 11.29, y + r(0.19, 1.29), z + j(0.26)],
        0.14,
        pick([0x89b4d3, 0x73a5d5, 0x5982bf]),
        0.29,
      );
    }
  }
  for (let i = -11; i <= 11; i++) {
    box(i, -0.13, 6, 0.99, 0.26, 43, pick([0xaa6247, 0xa56343, 0x975441]));
    line([i + 0.5, 0, -3], [i + 0.5, 0, 24], 0.071, ink, 0.08, 0, true);
  }
  for (let i = 0; i < 8300; i++) {
    let x = j(12),
      z = r(-2, 22);
    leaf(
      x,
      0.026,
      z,
      r(0.26, 1.59),
      r(0.03, 0.21),
      PI / 2 + j(0.08),
      pick([0x995045, 0xb96039, 0xc17d53, 0x824439]),
    );
  }
  // Window and shutter slats
  board(-1.15, 7.65, -1.91, 4.08, 5.64, 0.31, green, 2);
  for (let s of [-1, 1]) {
    for (let k = 0; k < 12; k++)
      board(
        -1.15 + s * 0.97,
        5.25 + k * 0.422,
        -1.64,
        1.51,
        0.33,
        0.17,
        pick([0x6f9a60, 0x4b8060, 0x538943]),
        0,
      );
    for (let n of [0, 1])
      board(-1.15 + s * 1.98 * n, 7.65, -1.54, 0.176, 5.55, 0.21, 0xf0ca57);
  }
  board(-1.15, 7.61, -1.39, 4.24, 0.22, 0.19, 0xe6c147);
  board(-1.15, 4.82, -1.42, 4.43, 0.21, 0.51, wood);
  board(-8.76, 4.67, -1.91, 4.27, 9.61, 0.42, 0x5379b2, 2);
  for (let y of [2.36, 6.76])
    board(-8.76, y, -1.57, 3.42, 3.78, 0.24, 0x6288c9, 2);
  oval(-7.01, 4.14, -1.23, 0.18, 0.17, 0.15, yellow);
  board(-4.24, 7.81, -1.88, 1.77, 2.88, 0.53, ink);
  board(-4.24, 7.81, -1.51, 1.37, 2.45, 0.21, 0x577c81, 2);
  for (let k = 0; k < 3; k++) {
    let x = 3.02 + k * 3.19,
      y = 9.37 - k * 0.47;
    board(x, y, -1.74, 2.48, 2.74, 0.33, wood);
    board(x, y, -1.51, 2.16, 2.41, 0.21, k ? 0x719086 : 0x76a1bc);
    if (k) {
      oval(x, y + 0.4, -1.19, 0.56, 0.69, 0.25, 0xde9252);
      oval(x, y + 0.82, -1.16, 0.58, 0.31, 0.26, 0x613a24);
      oval(x, y - 0.81, -1.19, 0.97, 0.62, 0.25, ink);
    } else
      for (let i = 0; i < 440; i++)
        pen(
          x + j(1),
          y + r(-1.09, 0.41),
          -1.33 + j(0.12),
          0.36,
          0.11,
          j(0.58),
          pick([green, yellow, 0x637a28]),
        );
  }
  // Bed, with raised red duvet and two lemon-yellow pillows
  const cx = 3.94;
  board(cx, 2.63, 0.14, 5.76, 5.06, 0.48, ochre, 2);
  for (let s of [-1, 1]) {
    board(cx + s * 2.88, 2.87, 0.16, 0.42, 5.81, 0.57, wood, 2);
    board(cx + s * 2.88, 1.69, 8.64, 0.48, 3.48, 0.61, wood, 2);
    box(cx + s * 2.86, 1.01, 4.5, 0.39, 0.81, 8.4, ochre);
  }
  box(cx, 1.76, 4.45, 5.52, 0.86, 8.22, 0xffd858);
  box(cx, 2.31, 5.91, 5.48, 0.53, 5.25, red);
  for (let i = 0; i < 4900; i++) {
    let x = cx + j(2.71),
      z = r(0.43, 8.46),
      a = z > 3.22;
    leaf(
      x,
      (a ? 2.61 : 2.24) + 0.044 * sin(x * 5) + j(0.065),
      z,
      r(0.17, 0.88),
      r(0.043, 0.21),
      1.45 + j(0.28),
      pick(
        a ? [0xdc391e, 0xb92b1a, 0xea5025, 0xb5311a] : [yellow, wood, 0xffdb63],
      ),
    );
  }
  for (let s of [-1, 1]) {
    let x = cx + s * 1.29;
    oval(x, 2.83, 1.87, 1.39, 0.73, 1.54, 0xffe367).rotation.x = 0.31;
    for (let i = 0; i < 560; i++) {
      let u = j(1.25),
        v = j(1);
      pen(
        x + u,
        2.94 +
          0.67 * Math.sqrt(Math.max(0, 1 - u * u * 0.6 - v * v * 0.56)) -
          0.28 * v,
        1.87 + v,
        r(0.18, 0.59),
        0.126,
        j(0.34),
        pick([yellow, 0xffeb9c, 0xfacd45]),
      );
    }
  }
  board(cx, 1.87, 8.63, 5.49, 1.64, 0.32, ochre);
  board(cx, 2.81, 8.68, 5.81, 0.39, 0.43, wood);
  for (let s of [-1, 1])
    for (let k of [0, 1])
      board(
        -4.66 + s * 1.56,
        1.44,
        0.08 + k * 2.17,
        0.29,
        2.82,
        0.29,
        0xa25226,
        2,
      );
  board(-4.66, 2.97, 1.17, 3.91, 0.41, 2.77, 0xaf5d2e);
  oval(-4.37, 3.41, 1.29, 1.12, 0.42, 0.92, 0x87b8c9);
  oval(-5.29, 3.98, 0.84, 0.61, 0.88, 0.57, 0x6185b9);
  oval(-5.29, 4.73, 0.84, 0.42, 0.19, 0.41, 0xb9cfa9);
  oval(-3.42, 3.66, 1.18, 0.34, 0.5, 0.33, 0x379675);
  for (let [x, z] of [
    [-1.29, 1.76],
    [-5.67, 6.57],
  ]) {
    for (let s of [-1, 1]) {
      board(x + s * 0.87, 2.22, z - 0.87, 0.21, 4.42, 0.19, wood, 2);
      board(x + s * 0.87, 1, z + 0.88, 0.21, 2.08, 0.23, wood, 2);
    }
    for (let y of [2.88, 3.66, 4.29])
      board(x, y, z - 0.87, 1.81, 0.27, 0.19, wood);
    board(x, 1.89, z, 2.02, 0.31, 2.14, wood);
    for (let i = 0; i < 410; i++)
      leaf(
        x + j(0.91),
        2.09,
        z + j(0.96),
        0.46,
        0.106,
        0.14,
        pick([wood, 0xffcd42, 0xeaaa27]),
      );
  }
  return finish();
}
