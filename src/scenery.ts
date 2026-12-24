import * as T from "three";
import { P, dist } from "./geo.ts";
import { canvas } from "./data.ts";
import earcut from "earcut";
export type Height = (x: number, z: number) => number;
export function random(seed: number) {
  return () =>
    ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
}
export function texture(c: HTMLCanvasElement) {
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function facade(modern: boolean) {
  const c = canvas(256),
    p = c.getContext("2d")!;
  function rect(color: string, x: number, y: number, w: number, h: number) {
    p.fillStyle = color;
    p.fillRect(x, y, w, h);
  }
  rect("#fff9ed", 0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) rect("#decebe", 0, y, 256, 2);
  rect("#c5b9aa", 0, 10, 256, 10);
  rect("#fffdf6", 0, 0, 256, 10);
  const x = modern ? 8 : 56,
    w = 256 - x * 2;
  rect("#b4a899", x - 9, 44, w + 18, 178);
  rect("#ffffff", x - 6, 38, w + 12, 175);
  rect("#314257", x, 44, w, 164);
  const g = p.createLinearGradient(0, 44, 0, 206);
  g.addColorStop(0, "#425268");
  g.addColorStop(0.28, "#7796aa");
  g.addColorStop(0.9, "#414d61");
  p.fillStyle = g;
  p.fillRect(x + 6, 49, w - 12, 155);
  rect("#e8e6d9", 126, 44, 6, 160);
  rect("#ece7de", x, 95, w, 6);
  if (!modern) {
    for (let i = x - 6; i <= x + w + 6; i += 14) rect("#424652", i, 158, 3, 49);
    rect("#353f4a", x - 9, 155, w + 18, 6);
  }
  rect("#a99482", x - 13, 216, w + 26, 10);
  rect("#fffcf2", x - 13, 207, w + 26, 10);
  return texture(c);
}
// Batch surfaces with common materials into one draw per material.
class Batch {
  v: number[] = [];
  c: number[] = [];
  u: number[] = [];
  triangle(
    a: number[],
    b: number[],
    d: number[],
    col: T.Color,
    uv = [0, 0, 0, 0, 0, 0],
  ) {
    this.v.push(...a, ...b, ...d);
    this.u.push(...uv);
    for (let k = 0; k < 3; k++) this.c.push(col.r, col.g, col.b);
  }
  add(root: T.Group, map: T.Texture | null = null) {
    if (!this.v.length) return;
    const g = new T.BufferGeometry();
    for (const [key, array, size] of [
      ["position", this.v, 3],
      ["color", this.c, 3],
      ["uv", this.u, 2],
    ] as const)
      g.setAttribute(key, new T.Float32BufferAttribute(array, size));
    g.computeVertexNormals();
    root.add(
      new T.Mesh(
        g,
        new T.MeshLambertMaterial({
          side: T.DoubleSide,
          vertexColors: true,
          map,
        }),
      ),
    );
  }
}
export class City {
  old = new Batch();
  modern = new Batch();
  roof = new Batch();
  house(rings: P[][], y: number, h: number, min: number, seed: number) {
    const rnd = random(seed),
      tall = h > 32,
      batch = tall ? this.modern : this.old;
    const palette = tall
      ? [0xc7d0d1, 0xdfe2db, 0xabbdca, 0xe5d8c5]
      : [0xefdac4, 0xffebce, 0xf0dbb9, 0xfff4d9, 0xd1bba7, 0xe7c2ac];
    const col = new T.Color(palette[Math.floor(rnd() * palette.length)]),
      roof = new T.Color(tall ? 0x8c959a : 0x526179);
    const top = y + h,
      base = y + (min || -4),
      pts: P[] = [],
      holes: number[] = [];
    for (const ring of rings) {
      if (pts.length) holes.push(pts.length);
      pts.push(...ring.slice(0, -1));
      for (let i = 1; i < ring.length; i++) {
        const a = ring[i - 1],
          b = ring[i],
          w = dist(a, b);
        if (w < 0.1) continue;
        function wall(to: Batch, l: number, r: number, color: T.Color) {
          const A = [a[0], l, a[1]],
            B = [b[0], l, b[1]],
            C = [b[0], r, b[1]],
            D = [a[0], r, a[1]],
            u = Math.max(1, Math.round(w / 3.1)),
            v = Math.max(1, Math.round((r - l) / 3.45));
          to.triangle(A, B, C, color, [0, 0, u, 0, u, v]);
          to.triangle(A, C, D, color, [0, 0, u, v, 0, v]);
        }
        wall(w < 1.3 || h < 3 ? this.roof : batch, base, top, col);
        wall(this.roof, top, top + (tall ? 0.55 : 1.6), roof);
      }
    }
    const indices = earcut(pts.flat(), holes),
      point = (i: number) => [pts[i][0], top + (tall ? 0.55 : 1.6), pts[i][1]];
    for (let i = 0; i < indices.length; i += 3)
      this.roof.triangle(
        point(indices[i]),
        point(indices[i + 1]),
        point(indices[i + 2]),
        roof,
      );
  }
  add(root: T.Group) {
    this.old.add(root, facade(false));
    this.modern.add(root, facade(true));
    this.roof.add(root);
  }
}
export class Instances {
  items: [T.Matrix4, T.Color][] = [];
  put(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    rotation = 0,
  ) {
    const m = new T.Matrix4()
      .makeRotationY(rotation)
      .scale(new T.Vector3(w, h, d))
      .setPosition(x, y, z);
    this.items.push([m, new T.Color(color)]);
  }
  beam(a: number[], b: number[], r: number, c: number) {
    const start = new T.Vector3(...(a as [number, number, number])),
      end = new T.Vector3(...(b as [number, number, number])),
      diff = end.clone().sub(start);
    this.items.push([
      new T.Matrix4().compose(
        start.lerp(end, 0.5),
        new T.Quaternion().setFromUnitVectors(
          new T.Vector3(0, 1, 0),
          diff.clone().normalize(),
        ),
        new T.Vector3(r, diff.length(), r),
      ),
      new T.Color(c),
    ]);
  }
  add(root: T.Group, g: T.BufferGeometry = new T.BoxGeometry()) {
    const mesh = new T.InstancedMesh(
      g,
      new T.MeshLambertMaterial(),
      this.items.length,
    );
    this.items.forEach(([m, c], i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c);
    });
    mesh.computeBoundingSphere();
    root.add(mesh);
  }
}
export function tower(root: T.Group, x: number, y: number, z: number) {
  const steel = new Instances(),
    ink = 0x594039,
    edge = 0x785442;
  const sections = [
    [0, 61, 10],
    [24, 49, 9],
    [57, 34, 8],
    [86, 24, 7],
    [116, 17, 6],
    [160, 10, 4],
    [225, 6, 3],
    [275, 4, 2],
  ];
  const pos = (a: number, h: number, b: number) => [
    x + a * 0.7 - b * 0.714,
    y + h,
    z + a * 0.714 + b * 0.7,
  ];
  for (let i = 1; i < sections.length; i++) {
    const [a, r, w] = sections[i - 1],
      [b, s, v] = sections[i];
    for (const j of [-1, 1])
      for (const k of [-1, 1]) {
        const p = (u: number, q: number, t: number) =>
          pos(
            j * (r + (s - r) * t) + u * (w + (v - w) * t),
            a + (b - a) * t,
            k * (r + (s - r) * t) + q * (w + (v - w) * t),
          );
        for (const u of [-1, 1])
          for (const q of [-1, 1]) {
            steel.beam(p(u, q, 0), p(u, q, 1), w * 0.21, edge);
            const n = Math.ceil((b - a) / (w * 1.35));
            for (let l = 0; l < n; l++) {
              const t = l / n,
                next = (l + 1) / n;
              steel.beam(p(u, q, t), p(-u, q, next), w * 0.084, ink);
              steel.beam(p(u, q, t), p(u, -q, next), w * 0.084, ink);
              steel.beam(p(u, q, t), p(u, -q, t), w * 0.09, ink);
            }
          }
      }
  }
  for (const [h, d] of [
    [57, 87],
    [116, 50],
    [275, 19],
    [281, 15],
  ]) {
    steel.put(x, y + h, z, d, 4, d, ink, -0.795);
    steel.put(x, y + h + 3, z, d + 1, 1, d + 1, edge, -0.795);
  }
  for (let side = 0; side < 4; side++) {
    const p = (t: number) => {
      const a = Math.cos(t) * 43,
        b = 40,
        h = 7 + Math.sin(t) * 42;
      return side === 0
        ? pos(a, h, b)
        : side === 1
          ? pos(a, h, -b)
          : side === 2
            ? pos(b, h, a)
            : pos(-b, h, a);
    };
    for (let i = 0; i < 32; i++) {
      const a = p((i * Math.PI) / 32),
        b = p(((i + 1) * Math.PI) / 32);
      steel.beam(a, b, 2.2, edge);
      steel.beam(a, [a[0], 56, a[2]], 0.52, ink);
    }
  }
  steel.put(x, y + 295, z, 5, 26, 5, edge);
  steel.put(x, y + 318, z, 1.6, 24, 1.6, ink);
  steel.add(root);
}
