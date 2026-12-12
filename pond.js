import { atelier, curve, blend, PI, sin, cos, abs, TAU } from "./paint.js";
export function pond() {
  const p = atelier(560, 0xb7cfaa, 0xabcbaa, 18, 56, 1.03),
    { r, j, pick, pen, leaf, line, path, box, sheet, oval, finish } = p;
  const moss = [
      0x284b41, 0x557c4c, 0x9aa441, 0x627f35, 0x345334, 0x56824e, 0x769653,
    ],
    mint = [0x80ab83, 0x75a689, 0xb4d591, 0x66a386, 0x5e9370, 0xcecf82],
    deep = [0x21423b, 0x203f39, 0x274740, 0x2d5949, 0x344c4d, 0x39695f];
  box(0, -0.18, 3, 80, 0.3, 80, 0x365968);
  for (let i = 0; i < 18200; i++) {
    const x = j(18),
      z = r(-8, 25),
      q = sin(x * 1.24 + 0.8 * sin(0.7 * z)) + 0.28 * cos(z * 1.21) + j(0.62);
    let col = pick(
      q < -0.34
        ? deep
        : q < 0.55
          ? [0x536981, 0x50828a, 0x698a8f, 0x75979e, 0x7978a6, 0x465e77]
          : [0x61948c, 0x829a85, 0x93b3b5, 0xa5bfad, 0x86a6c2, 0x7b94a8],
    );
    leaf(
      x,
      r(0.003, 0.07),
      z,
      r(0.16, 0.94),
      r(0.046, 0.24),
      r() < 0.38 ? j(0.16) : 1.57 + j(0.2),
      col,
      0.034,
    );
  }
  for (let i = 0; i < 1380; i++) {
    let x = j(12),
      z = r(-5, 17);
    pen(
      x,
      0.073,
      z,
      r(0.08, 0.64),
      r(0.009, 0.056),
      j(0.047),
      pick([0xa3b2c3, 0xa4c49f, 0x527d93, 0xbaccaa]),
    );
  }
  function bush(x, y, z, size, pal, count = 148) {
    oval(x, y, z, size * 0.77, size * 0.69, size * 0.7, pick(pal));
    for (let i = 0; i < count; i++) {
      let a = r(0, TAU),
        b = r(-1, 1),
        d = size * r(0.78, 1.13) * Math.sqrt(1 - b * b),
        s = r(0.07, 0.35) * size;
      pen(
        x + d * cos(a),
        y + size * b * 0.88,
        z + d * sin(a),
        s * 1.75,
        s * 0.66,
        r(0.43, 2.38),
        pick(pal),
        s * 0.66,
        j(0.8),
      );
    }
  }
  for (let i = 0; i < 150; i++) {
    let x = j(23),
      y = r(0, 16),
      z = r(-15, -6.5);
    bush(x, y, z, r(0.92, 3.74), pick([mint, moss, moss, deep]), 103);
  }
  for (let s of [-1, 1])
    for (let i = 0; i < 47; i++) {
      let z = r(-6, 24),
        x = s * r(8.2, 15);
      bush(x, r(0.3, 3), z, r(0.7, 2.8), pick([deep, moss]), 106);
      if (i % 4 === 0) {
        let a = [x, 0, z],
          b = [x + j(2), 16, z + j(1)];
        line(a, b, 0.76, 0x354736, 0.79);
        bush(...b, 5, moss);
      }
    }
  // Drooping willow fronds, each on a separate arch in depth.
  for (let i = 0; i < 245; i++) {
    let x = j(14),
      z = r(-6, -1.5),
      l = r(1.5, 7) + abs(x) * 0.36,
      a = j(0.72),
      y = r(8.8, 13.6),
      pal = pick([moss, mint, moss, deep]);
    for (let k = 0; k < 51; k++) {
      let t = k / 51;
      pen(
        x + a * t + 0.28 * sin(4 * t) + j(0.11),
        y - t * l,
        z + 0.56 * sin(3 * t) + j(0.1),
        r(0.2, 0.72),
        r(0.044, 0.16),
        1.51 + j(0.39),
        pick(pal),
      );
    }
  }
  const arch = (x) => 1.23 + 1.8 * (1 - (x * x) / 94),
    wood = 0x24594e;
  for (let i = -49; i <= 49; i++) {
    let x = i * 0.2;
    box(x, arch(x), -0.6, 0.214, 0.29, 2.48, wood).rotation.z = -x * 0.038;
    for (let k = 0; k < 10; k++)
      pen(
        x,
        arch(x) + j(0.1),
        0.65 + j(0.035),
        r(0.18, 0.54),
        r(0.04, 0.165),
        -0.038 * x + j(0.12),
        pick([...mint, wood, 0x488876]),
      );
  }
  for (let z of [-1.8, 0.62]) {
    for (let i = -9; i <= 9; i++) {
      let x = i * 1.06,
        y = arch(x);
      box(x, y + 0.71, z, 0.137, 1.46, 0.154, wood);
      for (let k = 0; k < 12; k++)
        pen(
          x + j(0.047),
          y + r(0.04, 1.38),
          z + 0.09,
          r(0.2, 0.6),
          r(0.053, 0.127),
          1.57 + j(0.06),
          pick([wood, 0x89b385, 0x588f7b]),
        );
    }
    for (let h of [0, 0.53, 1.34]) {
      let fn = (t) => [t * 20 - 10, arch(t * 20 - 10) + h, z];
      path(fn, 86, 0.193, wood, 0.24);
      for (let k = 0; k < 362; k++) {
        let [x, y, c] = fn(r());
        pen(
          x,
          y + j(0.072) + 0.038,
          c + 0.1,
          r(0.17, 0.71),
          r(0.035, 0.112),
          -0.038 * x + j(0.088),
          pick([...mint, 0x488879, 0x2b675b]),
        );
      }
    }
  }
  for (let s of [-1, 1])
    for (let i = 0; i < 43; i++) {
      let x = r(6.6, 9.5) * s,
        z = r(-3, 6);
      bush(x, r(0.34, 1.66), z, r(0.39, 1.51), pick([mint, deep, moss]), 84);
    }
  for (let i = 0; i < 111; i++) {
    let x = j(11),
      z = r(-4, 17);
    if (abs(x) < 2.16 && r() < 0.58) continue;
    for (let k = 0; k < r(15, 42); k++) {
      let a = x + j(1.87),
        b = z + j(0.84),
        s = r(0.11, 0.41),
        c = pick([
          0x89ab68, 0x76a673, 0x96b77c, 0x609467, 0x51836b, 0xb5c473, 0x709a7f,
        ]);
      leaf(a, 0.102 + j(0.033), b, s * 2, s * 1.56, j(PI), c, 0.076);
      if (r() < 0.107)
        for (let m = 0; m < 11; m++) {
          let q = m * 2.4;
          pen(
            a + 0.091 * cos(q),
            0.182 + j(0.066),
            b + 0.083 * sin(q),
            r(0.12, 0.24),
            r(0.06, 0.14),
            1.5 + cos(q),
            pick([0xf6aec9, 0xf7eac9, 0xf4a0af, 0xffdaae, 0xe57596, 0xfaf5e5]),
            0.089,
          );
        }
    }
  }
  return finish();
}
