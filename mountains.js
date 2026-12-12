import { air } from "./plein.js";
import {
  curve,
  blend,
  sin,
  cos,
  PI,
  abs,
  TAU,
  max,
  min,
  sqrt,
  exp,
  atan2,
} from "./paint.js";
function crags(ink) {
  const { sky, tree, r, j, pick, pen, line, path, sheet, oval, box, finish } =
    air(
      ink ? 431 : 433,
      ink ? 0xe4d9bd : 0xc6d7dd,
      ink ? 0xe0d6bb : 0xc2d0cf,
      ink ? 20 : 15,
      ink ? 52 : 49,
      ink ? 0.79 : 0.69,
    );
  const paper = ink ? 0xf0e7cf : 0xece9d9,
    rock = ink ? 0x4b4938 : 0x44505b,
    black = ink ? 0x27291f : 0x27232b;
  sky(
    ink
      ? [0xcbbfa7, 0xf0e6ce, 0xede1be, 0xbab095]
      : [0xbccac7, 0xa8bcce, 0xf4e6cf, 0xe5e0d1, 0x90abbc],
  );
  function peak(cx, cy, cz, w, h, c, n, b = 1) {
    const surface = (a, v) => {
      let l = 1 - v,
        rad =
          w *
          (1 - v ** b) ** 0.56 *
          (1 +
            0.11 * sin(7 * a + v * 4) +
            0.056 * sin(16 * a + v * 2) +
            0.038 * sin(43 * a + v * 6));
      return [
        cx + rad * cos(a) + 0.08 * w * sin(v * 5),
        cy + h * v,
        cz + rad * sin(a) * 0.69,
      ];
    };
    sheet((u, v) => surface(u * TAU, v), 108, 32, c);
    for (let i = 0; i < n; i++) {
      let a = r(-0.31, 3.46),
        v = r(),
        q = surface(a, v),
        s = surface(a, min(1, v + 0.023)),
        t = 0.38 * cos(a * 17 + v * 4) + 0.17 * sin(a * 9) + j(0.24);
      let col = t < 0 ? blend(c, black, -t * 1.4) : blend(c, paper, t * 0.85);
      pen(
        q[0],
        q[1],
        q[2] + j(0.13) + 0.056,
        h * r(0.016, 0.105),
        w * r(0.012, 0.076),
        atan2(s[1] - q[1], s[0] - q[0]) + j(0.21),
        col,
        undefined,
        j(0.69),
      );
    }
    if (ink)
      for (let i = 0; i < 45; i++) {
        let [x, y, z] = surface(r(0, PI), r(0.917, 0.998));
        for (let k = 0; k < 16; k++)
          pen(
            x + j(0.24),
            y + j(0.26),
            z + j(0.22),
            r(0.08, 0.36),
            r(0.063, 0.16),
            j(PI),
            pick([black, rock, 0x343529]),
          );
      }
  }
  if (ink) {
    peak(-11, -0.4, -10, 7, 12, 0x948a70, 2300, 3);
    peak(11, -0.3, -11, 8, 14.1, 0x88826d, 2800, 3);
    peak(-0.97, -2, -7, 7.14, 16.05, 0x726d58, 9500, 5.1);
    peak(-5, -2, -4.2, 3.7, 13.6, 0x645f4e, 3600, 4.8);
    peak(3.21, -1, -4, 2.71, 13.7, 0x534f43, 3700, 3.9);
    for (let i = 0; i < 17; i++)
      path(
        (t) => [
          3.61 + 0.18 * sin(6 * t) + j(0.086),
          12.61 - t * 11.7,
          -1.24 + j(0.08) + t * 2,
        ],
        52,
        r(0.046, 0.125),
        paper,
      );
  } else {
    for (let i = 0; i < 14; i++)
      peak(j(21), -2, -17 + j(4), r(3, 10), r(7, 13), 0x84929a, 920, 0.79);
    peak(6.71, -1, -8, 3.59, 8.33, 0x68716f, 2300, 1.15);
    peak(-8.67, 0, -5, 4, 8.06, 0x5d6862, 2600, 1.12);
  }
  const mist = ink ? 2.45 : 3.35;
  box(0, mist - 1.4, 0, 79, 1, 82, ink ? 0xbab096 : 0x9cafb4);
  for (let i = 0; i < 13100; i++) {
    let x = j(24),
      z = r(-19, 29),
      y =
        mist -
        max(0, z - 1.2) * 0.47 +
        0.52 * sin(x * 0.54 + z * 0.61) +
        j(0.81) +
        0.46 * cos(x * 0.63 - z);
    pen(
      x,
      y,
      z,
      r(0.3, 2.4),
      r(0.11, 0.52),
      j(0.18),
      blend(
        ink ? 0xa9a285 : 0x7994a4,
        paper,
        r(0.18, 1) + 0.14 * sin(0.55 * x + 0.38 * z),
      ),
    );
  }
  for (let i = 0; i < 5600; i++) {
    let x = j(13),
      z = r(3, 19),
      y =
        mist -
        0.78 -
        (ink ? 0 : max(0, z - 6) * 0.136) +
        j(0.49) +
        0.26 * cos(x * 1.27 + z * 0.61);
    pen(
      x,
      y,
      z,
      r(0.25, 1.61),
      r(0.051, 0.23),
      j(0.16),
      blend(ink ? 0x8e806b : 0x77899b, paper, r(0.06, 0.88)),
    );
  }
  if (!ink) peak(-0.64, -1, 10.16, 3.91, 4.3, 0x3b3937, 2700, 2.1);
  if (ink) {
    for (let s of [-1, 1])
      for (let i = 0; i < 3; i++) {
        let x = s * (3.6 + i * 2.46),
          h = r(3.81, 6.41);
        peak(x, -1.2, 3 + i, 3.56, h, 0x514e3b, 1450, 2.5);
        tree(x, h - 1.59, 3 + i, r(1.47, 2.82), 1, [black, rock, 0x353327]);
      }
    for (let i = 0; i < 19; i++)
      tree(
        j(10),
        0.31,
        r(5, 9),
        r(1.7, 4.36),
        1,
        [0x262820, 0x37392b, 0x525335],
        175,
      );
    for (let i = 0; i < 4; i++) {
      let x = 4.8 - i * 0.76,
        y = 4.28 - i * 0.19;
      box(x, y, 5, 0.74, 0.72, 1, 0xe7d9b0);
      for (let s of [-1, 1])
        box(x + s * 0.24, y + 0.47, 5, 0.69, 0.17, 1.21, black).rotation.z =
          -s * 0.57;
      box(x, y, 5.51, 0.24, 0.46, 0.07, black);
    }
  } else {
    peak(-0.4, -3, 7.65, 4.03, 6.89, 0x3a3535, 4100, 2);
    peak(-3.41, -3, 8.43, 2.8, 5.41, 0x4e4641, 1300, 3);
    peak(2.47, -2, 8.71, 2.71, 4.68, 0x3a3533, 1400, 3);
    const coat = [0x151e25, 0x1b262a, 0x243031, 0x242e2c, 0x34403b];
    for (let s of [-1, 1]) {
      line([s * 0.26, 5.47, 7.62], [s * 0.51, 3.69, 7.67], 0.44, black, 0.52);
      oval(s * 0.49, 3.78, 7.61, 0.26, 0.16, 0.4, black);
    }
    for (let i = 0; i < 3750; i++) {
      let t = r(),
        a = r(0, TAU),
        w = 0.68 - 0.23 * sin(t * PI) + 0.055 * sin(9 * t);
      pen(
        w * cos(a),
        4.83 + 2.25 * t,
        7.62 + sin(a) * w * 0.67,
        r(0.22, 0.74),
        r(0.07, 0.21),
        1.57 + j(0.18),
        pick(coat),
      );
    }
    for (let s of [-1, 1])
      line([s * 0.61, 7, 7.61], [s * 0.85, 5.57, 7.5], 0.47, 0x202b2b, 0.52);
    line([0.83, 5.76, 7.64], [1.36, 3.13, 7.88], 0.082, 0x2f211c);
    oval(0.85, 5.62, 7.63, 0.135, 0.18, 0.14, 0xb18f71);
    oval(0, 7.58, 7.65, 0.383, 0.482, 0.367, 0x6e4430);
    for (let i = 0; i < 640; i++) {
      let a = r(0, TAU),
        t = j(1),
        w = sqrt(1 - t * t) * 0.401;
      pen(
        w * cos(a),
        7.63 + 0.477 * t,
        7.65 + w * sin(a),
        r(0.2, 0.53),
        r(0.044, 0.129),
        1.23 + j(0.51),
        pick([0xa95c28, 0x7d421c, 0x63361e, 0x433028]),
      );
    }
  }
  return finish();
}
export const wanderer = () => crags(false),
  scroll = () => crags(true);
