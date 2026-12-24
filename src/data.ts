import { VectorTile, classifyRings } from "@mapbox/vector-tile";
import Pbf from "pbf";
import { Frame, P, Street, dist, wrap, route } from "./geo.ts";
export function canvas(w: number, h = w) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}
export async function get(url: string) {
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 13500);
  try {
    let r = await fetch(url, { signal: controller.signal });
    if (!r.ok)
      throw Error("Data source unavailable. Check your connection and retry.");
    return r;
  } finally {
    clearTimeout(timer);
  }
}
let template: Promise<string> | undefined;
function cache<T>(
  max: number,
  load: (x: number, y: number, z: number) => Promise<T>,
) {
  const m = new Map<string, Promise<T>>();
  return (x: number, y: number, z: number) => {
    x = wrap(x, 2 ** z);
    const k = [x, y, z].join("/");
    let a = m.get(k);
    if (!a) {
      a = load(x, y, z);
      a.catch(() => m.delete(k));
    }
    m.delete(k);
    m.set(k, a);
    if (m.size > max) m.delete(m.keys().next().value!);
    return a;
  };
}
export const vector = cache(22, async (x, y, z) => {
  if (!template)
    template = get("https://tiles.openfreemap.org/planet")
      .then((r) => r.json())
      .then((j) => j.tiles[0] as string)
      .catch((e) => {
        template = undefined;
        throw e;
      });
  const url = (await template)
    .replace("{z}", String(z))
    .replace("{x}", String(x))
    .replace("{y}", String(y));
  return new VectorTile(
    new Pbf(new Uint8Array(await (await get(url)).arrayBuffer())),
  ).layers;
});
const dem = cache(12, async (x, y, z) => {
  const file = await (
    await get(
      "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" +
        z +
        "/" +
        x +
        "/" +
        y +
        ".png",
    )
  ).blob();
  const bmp = await createImageBitmap(file),
    ctx = canvas(256).getContext("2d")!;
  ctx.drawImage(bmp, 0, 0);
  bmp.close();
  const rgba = ctx.getImageData(0, 0, 256, 256).data;
  return Float32Array.from(
    { length: 65536 },
    (_, i) =>
      rgba[i * 4] * 256 + rgba[i * 4 + 1] + rgba[i * 4 + 2] / 256 - 32768,
  );
});
function tiles(frame: Frame, r: number, z: number) {
  const n = 2 ** z,
    s = frame.scale / n,
    x = frame.xy[0] * n,
    y = frame.xy[1] * n,
    parts: { x: number; y: number; s: number; dx: number; dy: number }[] = [];
  for (let i = Math.floor(x - r / s); i <= x + r / s; i++)
    for (
      let j = Math.max(0, Math.floor(y - r / s));
      j <= Math.min(n - 1, y + r / s);
      j++
    )
      parts.push({ x: i, y: j, s, dx: (i - x) * s, dy: (j - y) * s });
  return parts;
}
export async function heights(frame: Frame) {
  const z = Math.min(12, Math.floor(Math.log2(frame.scale / 3800))),
    n = 2 ** z;
  const chunks = new Map<string, Float32Array>();
  await Promise.all(
    tiles(frame, 3300, z).map(async (t) => {
      try {
        chunks.set(t.x + "," + t.y, await dem(t.x, t.y, z));
      } catch {}
    }),
  );
  const sample = (i: number, j: number) =>
    chunks.get(Math.floor(i / 256) + "," + Math.floor(j / 256))?.[
      (j & 255) * 256 + (i & 255)
    ];
  const raw = (x: number, z: number) => {
    const u = (frame.xy[0] + x / frame.scale) * n * 256 - 0.5,
      v = (frame.xy[1] + z / frame.scale) * n * 256 - 0.5;
    const i = Math.floor(u),
      j = Math.floor(v),
      a = u - i,
      b = v - j;
    const p = sample(i, j) ?? sample(i + 1, j) ?? sample(i, j + 1) ?? 0;
    return (
      (p * (1 - a) + (sample(i + 1, j) ?? p) * a) * (1 - b) +
      ((sample(i, j + 1) ?? p) * (1 - a) + (sample(i + 1, j + 1) ?? p) * a) * b
    );
  };
  return { raw, flat: !chunks.size };
}
export type Feature = {
  kind: string;
  cls: string;
  props: Record<string, any>;
  rings: P[][];
  type: number;
};
export async function features(frame: Frame, r: number, roadsOnly = false) {
  let out: Feature[] = [],
    edges: Street[] = [];
  const parts = tiles(frame, r, 14);
  if (parts.length > 24) throw Error("Try a shorter walk at this latitude.");
  let failed = 0;
  const batches = await Promise.all(
    parts.map(async ({ x, y, s, dx, dy }) => {
      try {
        return { l: await vector(x, y, 14), s, dx, dy };
      } catch {
        failed++;
        return null;
      }
    }),
  );
  if (failed === parts.length)
    throw Error("Map tiles unavailable. Check your connection and retry.");
  for (const part of batches) {
    if (!part) continue;
    const { l, s, dx, dy } = part;
    for (const kind of roadsOnly
      ? ["transportation"]
      : [
          "landuse",
          "landcover",
          "water",
          "waterway",
          "transportation",
          "building",
        ]) {
      const layer = l[kind];
      if (!layer) continue;
      for (let i = 0; i < layer.length; i++) {
        const f = layer.feature(i),
          props = f.properties,
          cls = String(props.class),
          scale = s / f.extent;
        if (
          props.hide_3d ||
          props.brunnel === "tunnel" ||
          props.indoor ||
          cls === "ferry" ||
          cls === "transit" ||
          cls === "aerialway"
        )
          continue;
        let shapes = f.loadGeometry();
        for (const shape of f.type === 3
          ? classifyRings(shapes)
          : shapes.map((a) => [a])) {
          if (!shape[0]?.length) continue;
          let left = Infinity,
            right = -Infinity,
            top = Infinity,
            bottom = -Infinity;
          for (const { x, y } of shape[0]) {
            left = Math.min(x, left);
            right = Math.max(x, right);
            top = Math.min(y, top);
            bottom = Math.max(y, bottom);
          }
          if (
            dx + left * scale > r ||
            dx + right * scale < -r ||
            dy + top * scale > r ||
            dy + bottom * scale < -r
          )
            continue;
          const rings = shape.map((ring) =>
            ring.map(({ x, y }): P => [dx + x * scale, dy + y * scale]),
          );
          if (!roadsOnly) out.push({ kind, cls, rings, props, type: f.type });
          if (
            kind !== "transportation" ||
            f.type !== 2 ||
            ![
              "path",
              "service",
              "minor",
              "tertiary",
              "secondary",
              "primary",
              "living_street",
              "pedestrian",
              "track",
              "pier",
            ].includes(cls) ||
            props.foot === "no" ||
            ["no", "private"].includes(String(props.access)) ||
            (props.subclass === "cycleway" && props.foot !== "yes")
          )
            continue;
          const line = rings[0];
          for (let j = 1; j < line.length; j++) {
            const a = line[j - 1],
              b = line[j];
            if (
              dist(a, b) > 0.1 &&
              Math.min(
                ...[a, b].map((p) => Math.max(Math.abs(p[0]), Math.abs(p[1]))),
              ) <
                r + 50
            )
              edges.push({
                a,
                b,
                path: cls === "path",
                layer:
                  Number(props.layer) || (props.brunnel === "bridge" ? 1 : 0),
              });
          }
        }
      }
    }
  }
  return { out, edges, failed };
}
export async function plan(a: P, b: P) {
  const f = new Frame(a),
    q = f.local(b),
    d = dist(q, [0, 0]);
  if (d > 2000)
    throw Error(
      "Choose a destination within 2 km, or use Explore to move there.",
    );
  const mid = new Frame(f.geo([q[0] / 2, q[1] / 2]));
  const { edges } = await features(mid, d / 2 + 230, true);
  const pts = route(edges, mid.local(a), mid.local(b)).map(mid.geo);
  if (pts.length < 2) throw Error("Choose a point farther along the path.");
  return pts;
}
