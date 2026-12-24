// Geographic coordinates are [latitude, longitude]. Local points are [east, south] in metres.
export type P = [number, number];
export const rad = Math.PI / 180,
  world = 40075016.686;
export const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const mix = (a: P, b: P, t: number): P => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];
export const wrap = (x: number, n: number) => ((x % n) + n) % n;
export const project = ([lat, lon]: P, n = 1): P => [
  ((lon + 180) / 360) * n,
  ((1 - Math.asinh(Math.tan(lat * rad)) / Math.PI) / 2) * n,
];
export class Frame {
  xy: P;
  scale: number;
  origin: P;
  constructor(origin: P) {
    this.origin = origin;
    this.xy = project(origin);
    this.scale = world * Math.cos(origin[0] * rad);
  }
  local = (p: P): P => {
    const [x, z] = project(p);
    return [
      (wrap(x - this.xy[0] + 0.5, 1) - 0.5) * this.scale,
      (z - this.xy[1]) * this.scale,
    ];
  };
  geo = ([x, z]: P): P => [
    Math.atan(Math.sinh(Math.PI * (1 - 2 * (z / this.scale + this.xy[1])))) /
      rad,
    wrap((x / this.scale + this.xy[0]) * 360, 360) - 180,
  ];
}
export type Street = { a: P; b: P; layer: number; path: boolean };
export function snap(p: P, a: P, b: P) {
  const x = b[0] - a[0],
    y = b[1] - a[1];
  return mix(
    a,
    b,
    Math.min(
      1,
      Math.max(
        0,
        ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y || 1),
      ),
    ),
  );
}
export function nearest(p: P, edges: Street[]) {
  let best = Infinity,
    point = p,
    edge: Street | undefined;
  for (const e of edges) {
    const q = snap(p, e.a, e.b),
      d = dist(q, p) + (e.path ? 0 : 2);
    if (d < best) {
      best = d;
      point = q;
      edge = e;
    }
  }
  return { point, edge, gap: dist(point, p) };
}
// OpenMapTiles can combine multiple ways into one line. Split crossings at grade.
export function route(edges: Street[], start: P, end: P) {
  const s = nearest(start, edges),
    e = nearest(end, edges);
  if (!s.edge || !e.edge || e.gap > 90 || s.gap > 90)
    throw Error("Pick a spot closer to a street or footpath.");
  type Node = { p: P; adj: [Node, number][]; cost: number; prev?: Node };
  const nodes = new Map<string, Node>(),
    cells = new Map<string, number[]>();
  function node(p: P) {
    const k = Math.round(p[0] * 2) + "," + Math.round(p[1] * 2);
    if (!nodes.has(k)) nodes.set(k, { p, adj: [], cost: Infinity });
    return nodes.get(k)!;
  }
  const cuts = edges.map(({ a, b }) => [a, b]);
  cuts[edges.indexOf(s.edge)].push(s.point);
  cuts[edges.indexOf(e.edge)].push(e.point);
  edges.forEach(({ a, b, layer }, i) => {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      seen = new Set<number>();
    for (
      let x = Math.floor(Math.min(a[0], b[0]) / 36);
      x <= Math.floor(Math.max(a[0], b[0]) / 36);
      x++
    )
      for (
        let y = Math.floor(Math.min(a[1], b[1]) / 36);
        y <= Math.floor(Math.max(a[1], b[1]) / 36);
        y++
      ) {
        const id = x + "," + y,
          bucket = cells.get(id) || [];
        for (const j of bucket) {
          if (seen.has(j) || layer !== edges[j].layer) continue;
          seen.add(j);
          const { a: c, b: d } = edges[j],
            u = d[0] - c[0],
            v = d[1] - c[1],
            det = dx * v - dy * u;
          if (Math.abs(det) < 1e-7) continue;
          const k = c[0] - a[0],
            l = c[1] - a[1],
            t = (k * v - l * u) / det,
            h = (k * dy - l * dx) / det;
          if (t >= 0 && t <= 1 && h >= 0 && h <= 1) {
            const p = mix(a, b, t);
            cuts[i].push(p);
            cuts[j].push(p);
          }
        }
        bucket.push(i);
        cells.set(id, bucket);
      }
  });
  cuts.forEach((ps, i) => {
    const { a, path } = edges[i];
    ps.sort((b, c) => dist(b, a) - dist(c, a));
    for (let j = 1; j < ps.length; j++) {
      const u = node(ps[j - 1]),
        v = node(ps[j]);
      if (u === v) continue;
      const d = dist(u.p, v.p) * (path ? 1 : 1.18);
      u.adj.push([v, d]);
      v.adj.push([u, d]);
    }
  });
  const first = node(s.point),
    last = node(e.point),
    open = new Set([first]);
  first.cost = 0;
  while (open.size) {
    let u = first,
      best = Infinity;
    for (const v of open) {
      const f = v.cost + dist(v.p, last.p);
      if (f < best) {
        best = f;
        u = v;
      }
    }
    if (u === last) {
      const out = [last.p];
      while (u.prev) {
        u = u.prev;
        out.push(u.p);
      }
      return out.reverse();
    }
    open.delete(u);
    for (const [v, w] of u.adj)
      if (v.cost > u.cost + w) {
        v.cost = u.cost + w;
        v.prev = u;
        open.add(v);
      }
  }
  throw Error("No connected path here. Try another nearby street.");
}
