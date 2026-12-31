// Scroll positions and screen coordinates are CSS pixels. Free flight uses
// art-directed fractions. The middle arc is the quadratic drawn by Journey.
export const clamp = x => Math.max(0, Math.min(1, x));
export const smooth = x => x * x * (3 - 2 * x);

function spline(points, y) {
  let i = 1;
  while (i < points.length - 1 && points[i][0] < y) i++;
  const a = points[i - 2] || points[0], b = points[i - 1], c = points[i], d = points[i + 1] || c;
  const t = clamp((y - b[0]) / (c[0] - b[0]));
  return [1, 2].map(k => b[k] + .5 * t * (c[k] - a[k] + t * (
    2*a[k] - 5*b[k] + 4*c[k] - d[k] + t * (3*b[k] - a[k] - 3*c[k] + d[k])
  )));
}

function ordered(values) {
  return values.every((value, i) => Number.isFinite(value) && (!i || value > values[i - 1]));
}

export function createRoute({ sections, width, height, end, arcTop, arcHeight, travel, footerY }) {
  const { top, about, work, process, toolkit, contact } = sections;
  const arcEnd = process + travel;
  if (![width, height, arcHeight].every(v => Number.isFinite(v) && v > 0) ||
      ![arcTop, footerY, end].every(Number.isFinite) ||
      !ordered([top, about, work, process, arcEnd, toolkit, contact]) || end <= toolkit) return null;

  const phone = width <= 760;
  const stop = (scroll, x, y) => [scroll, x * width, y * height];
  const intro = (t, x, y) => stop(top + (about - top) * t, x, y);
  // Compress only the approach when the copy is short or the viewport is tall.
  const unit = Math.min(height, (work - about) / 3.6);
  const arc = x => [x * width, arcTop + arcHeight * (.95 - 3.4 * x * (1 - x))];
  const entry = [
    intro(0, phone ? .70 : .94, phone ? .14 : .44),
    ...(phone ? [intro(.095, .95, .155), intro(.165, .95, .345)] : []),
    intro(.21, .75, phone ? .38 : .7),
    intro(.48, phone ? .22 : .37, .52),
    intro(.8, phone ? .87 : .13, .29),
    intro(1, .93, .3),
    stop(about + unit * .7, .92, .62),
    stop(about + unit * 1.4, phone ? .89 : .45, .31),
    stop(about + unit * 2.15, .09, .4),
    stop((about + unit * 2.15 + work) / 2, .06, .68),
    stop(work - unit * .65, .92, .48),
    stop(work, phone ? .94 : .7, .31),
    stop(work + (process - work) * .48, phone ? .93 : .46, .68),
    [process, ...arc(.05)],
  ];
  const landing = Math.min(contact, toolkit + (end - toolkit) * .9);
  const exit = [
    [arcEnd, ...arc(.95)],
    stop(toolkit, .86, .26),
    stop((toolkit + landing) / 2, .94, .57),
    stop(landing, .08, .35),
    stop((landing + end) / 2, .12, .63),
    [end, width * .56, footerY - (phone ? 20 : 34)],
  ];
  if (!ordered([...entry, ...exit].map(point => point[0]))) return null;
  const margin = Math.min(width / 2, 22);
  return y => {
    const [x, v] = y < process ? spline(entry, y)
      : y > arcEnd ? spline(exit, y)
      : arc(.05 + .9 * (y - process) / travel);
    return [Math.min(width - margin, Math.max(margin, x)), v];
  };
}
