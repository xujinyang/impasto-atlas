import { air } from "./plein.js";
import { blend, cos, sin, PI, TAU, abs } from "./paint.js";
export function sunday() {
  const {
    sky,
    tree,
    figure,
    box,
    sheet,
    oval,
    r,
    j,
    pick,
    pen,
    leaf,
    line,
    finish,
  } = air(723, 0xa3cdde, 0xabcac4, 24, 59, 0.84);
  sky([0x7db1da, 0xdddfc8, 0x9ac6df, 0xadcedd], 1);
  const shore = (z) => -7.1 - 0.53 * z + 0.64 * cos(0.6 * z);
  const land = (x, z) =>
    0.83 + 0.096 * (x - shore(z)) + 0.11 * sin(x * 0.7 + z * 0.46);
  box(0, 0.48, 0, 90, 0.55, 78, 0x618eaf);
  sheet(
    (u, v) => {
      let z = v * 44 - 11,
        x = shore(z) + u * 44;
      return [x, land(x, z), z];
    },
    86,
    95,
    0x8aab41,
  );
  const green = [0x8bb243, 0xcada69, 0x57833a, 0xc8be51, 0xb2cb57],
    shade = [0x304f45, 0x415d53, 0x375960, 0x446e4c, 0x69804e];
  for (let i = 0; i < 37600; i++) {
    let x = j(19),
      z = r(-16, 17),
      water = x < shore(z) || z < -11,
      y = water ? 0.81 : land(x, z) + 0.08;
    let c = pick(
      water
        ? [0x739eb5, 0xb3d2ce, 0x89bbe1, 0x4278b3, 0xbaced1, 0xa4bad3]
        : z > 5 - 0.31 * x + 1.28 * sin(0.89 * x)
          ? shade
          : green,
    );
    pen(
      x,
      y + j(0.066),
      z,
      water ? r(0.12, 0.67) : r(0.08, 0.27),
      r(0.068, 0.178),
      water ? j(0.07) : j(1.4),
      c,
      0.19,
    );
  }
  for (let i = 0; i < 39; i++)
    tree(j(25), 1, r(-16, -12), r(3.8, 7.61), 1, green, 120);
  for (let [x, z, h] of [
    [0.72, -7, 10],
    [4.58, -4, 12],
    [7, 1, 11],
    [8, 7, 14],
    [-1.77, -3, 9.3],
    [11, -5, 9],
  ])
    tree(x, land(x, z), z, h, 1.09, [...green, ...shade], 1498);
  for (let [x, z] of [
    [-13, -6],
    [-7, -8],
    [-16, -11],
  ]) {
    let y = 1.01;
    pen(x, y, z, 3.3, 0.41, 0, 0x483f34, 0.56);
    line([x, y, z], [x, y + 4, z], 0.071, 0x3e3930);
    sheet(
      (u, v) => [
        x + 1.7 * u * v,
        y + 0.47 + 3.46 * (1 - v),
        z + 0.19 * sin(u * PI),
      ],
      8,
      4,
      0xfff1d3,
    );
  }
  for (let [x, z, s, c, h, d, p] of [
    [4.62, 7, 5.1, 0x412d43, 0xb5392a, true, 0x262936],
    [6, 6.48, 5.51, 0x27334a, 0x232331, false, 0],
    [-3.98, 3.7, 3.16, 0x263743, 0xdacc87, true, 0],
    [0.9, 2.91, 3.57, 0x91413e, 0xce7651, true, 0xd46846],
    [-0.24, 3, 2.02, 0xeee4db, 0xffeab8, true, 0],
    [3.2, -1.7, 3.2, 0x465887, 0x482d31, true, 0x764947],
    [-2.31, -2.2, 2.74, 0xc29d62, 0x302124, false, 0],
    [1.45, -5, 2.67, 0x273653, 0xebce9f, true, 0],
  ])
    figure(x, land(x, z), z, s, c, d, h, p);
  oval(-3.39, 2.32, 8.34, 1.29, 0.59, 0.68, 0x34415a);
  pen(-2.63, 2.93, 8.44, 1.72, 0.96, -0.84, 0x364273, 0.79);
  oval(-2.82, 3.8, 8.39, 0.47, 0.51, 0.43, 0xb27a54);
  oval(-2.87, 4.23, 8.42, 0.79, 0.17, 0.63, 0xebbe72);
  for (let i = 0; i < 620; i++) {
    let a = r(0, TAU),
      t = j(1),
      w = Math.sqrt(1 - t * t);
    pen(
      -3.39 + 1.28 * w * cos(a),
      2.32 + 0.58 * t,
      8.34 + 0.71 * w * sin(a),
      r(0.14, 0.34),
      r(0.089, 0.17),
      j(1.5),
      pick([0x34415a, 0x1c2a45, 0x3e4a68]),
    );
  }
  line([-2.45, 3.09, 8.91], [-1.83, 2.15, 9.1], 0.32, 0x9f6442, 0.33);
  oval(-2.81, 4.28, 8.42, 0.52, 0.31, 0.49, 0xddad5c);
  oval(2.27, 2.11, 7.91, 0.61, 0.297, 0.31, 0x482c23);
  oval(1.7, 2.43, 7.87, 0.23, 0.27, 0.24, 0x362826);
  return finish();
}
