// Sample a tube in the local frame of a closed curve, then project into a density buffer.
const tau = Math.PI * 2;
const { sin, cos, hypot } = Math;
function curve(t, mode) {
  if (mode === 1) return [2.38 * cos(t), 1.55 * sin(2 * t), 1.07 * sin(t)];
  if (mode === 2) return [2 * cos(t), 2 * sin(t), 1.01 * sin(4 * t)];
  return [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), 1.24 * sin(3 * t)];
}
export function sample(mode, rows = 540, cols = 90) {
  let seed = 731;
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const out = new Float32Array(rows * cols * 4);
  let n = 0;
  for (let i = 0; i < rows; i++) {
    const t = (tau * i) / rows,
      p = curve(t, mode),
      q = curve(t + 0.001, mode);
    let a = q[0] - p[0],
      b = q[1] - p[1],
      d = q[2] - p[2];
    const len = hypot(a, b, d),
      proj = hypot(a, b);
    const nx = -b / proj,
      ny = a / proj;
    a /= len;
    b /= len;
    d /= len;
    for (let j = 0; j < cols; j++) {
      const angle = (tau * j) / cols + t * (mode === 0 ? 2 : 3);
      const dust = random() < 0.105;
      const radius =
        (mode === 0 ? 0.81 : 1.04) +
        0.07 * sin(t * 6 + angle * 3) +
        (dust ? random() ** 2 * 1.08 : 0.013 * random());
      const u = cos(angle) * radius,
        v = sin(angle) * radius;
      out[n++] = p[0] + nx * u - ny * d * v;
      out[n++] = p[1] + ny * u + nx * d * v;
      out[n++] = p[2] + (a * ny - b * nx) * v;
      out[n++] =
        (dust ? 0.13 + random() * 0.52 : 0.54 + 0.46 * random()) *
        (1 + 0.19 * cos(angle * 12));
    }
  }
  return out;
}
function palette(dark) {
  const colors = new Uint32Array(1024);
  for (let i = 1; i < 1024; i++) {
    const f = i / 95;
    const r = dark ? Math.min(240, 25 + f * 37) : Math.max(9, 47 - 6 * f);
    const g = dark ? Math.min(250, 63 + f * 39) : Math.max(26, 106 - 14 * f);
    const b = dark ? Math.min(255, 193 + f * 62) : Math.max(120, 255 - 20 * f);
    colors[i] =
      (Math.min(255, Math.round(315 * (1 - Math.exp(-f)))) << 24) |
      (b << 16) |
      (g << 8) |
      r;
  }
  return colors;
}
export function renderer(canvas, dark) {
  const context = canvas.getContext("2d");
  const size = canvas.width;
  const image = context.createImageData(size, size);
  const pixels = new Uint32Array(image.data.buffer);
  const density = new Float32Array(pixels.length);
  const colors = palette(dark);
  return (points, ax, ay, az) => {
    density.fill(0);
    const cx = cos(ax),
      sx = sin(ax),
      cy = cos(ay),
      sy = sin(ay),
      cz = cos(az),
      sz = sin(az);
    for (let i = 0; i < points.length; i += 4) {
      const x = points[i],
        y = points[i + 1],
        z = points[i + 2];
      const u = x * cy - z * sy,
        w = x * sy + z * cy;
      const v = y * cx - w * sx,
        depth = y * sx + w * cx;
      const k = size * 0.124 * (1 + depth * 0.041);
      const px = size * 0.5 + (u * cz - v * sz) * k,
        py = size * 0.49 + (v * cz + u * sz) * k;
      if (px < 2 || py < 2 || px >= size - 2 || py >= size - 2) continue;
      const ix = px | 0,
        iy = py | 0,
        rx = px - ix,
        ry = py - iy,
        m = iy * size + ix;
      const light =
        points[i + 3] *
        Math.max(0.06, 1 + depth * 0.36 - u * 0.105 - v * 0.095) *
        size *
        0.55;
      const l = light * (1 - rx),
        r = light * rx;
      density[m] += l * (1 - ry);
      density[m + 1] += r * (1 - ry);
      density[m + size] += l * ry;
      density[m + size + 1] += r * ry;
    }
    for (let k = 0; k < pixels.length; k++)
      pixels[k] = colors[Math.min(1023, density[k] | 0)];
    context.putImageData(image, 0, 0);
  };
}

// 32-pixel buckets avoid repeated allocations during small resizes. The
// backing store and sample density scale together, including on high-DPI phones.
export function canvasQuality(width, dpr = 1, constrained = false) {
  const scale = Math.min(2, Math.max(1.35, dpr));
  const target = Math.ceil(width * scale / 32) * 32;
  const size = Math.max(320, Math.min(constrained ? 416 : 800, target));
  const rows = Math.round(size * .675);
  const cols = Math.round(size * .12);
  return { size, rows, cols };
}
